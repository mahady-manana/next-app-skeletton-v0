import { z } from "zod";
import { stripe, DEFAULT_SUBSCRIPTION_PRICE_ID } from "@/lib/stripe";
import { connectToDatabase } from "@/lib/db";
import { getUserSession } from "@/lib/session";
import User from "@/models/user";
import { env } from "@/utils/env";
import { jsonError, jsonSuccess } from "@/utils/response";
import { isSameOrigin } from "@/utils/security";

const checkoutSchema = z.object({
  priceId: z.string().optional(),
});

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return jsonError("Invalid origin", 403);
  }

  const session = await getUserSession({ required: true });
  if (session.response) {
    return session.response;
  }
  const sessionUser = session.user;

  const body = await request.json();
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Invalid request payload", 400);
  }

  const priceId = parsed.data.priceId || DEFAULT_SUBSCRIPTION_PRICE_ID;
  if (!priceId) {
    return jsonError("Missing priceId", 400);
  }

  await connectToDatabase();
  const user = await User.findById(sessionUser.id);
  if (!user) {
    return jsonError("User not found", 404);
  }

  let customerId = user.stripeCustomerId;
  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      name: user.name,
    });
    customerId = customer.id;
    user.stripeCustomerId = customer.id;
    await user.save();
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: priceId, quantity: 1 }],
    subscription_data: {
      metadata: {
        userId: user._id.toString(),
      },
    },
    success_url: `${env.NEXT_PUBLIC_APP_URL}/dashboard/subscription?status=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${env.NEXT_PUBLIC_APP_URL}/dashboard/subscription?status=cancelled`,
    metadata: {
      userId: user._id.toString(),
    },
  });

  return jsonSuccess({ data: { url: checkoutSession.url } });
}
