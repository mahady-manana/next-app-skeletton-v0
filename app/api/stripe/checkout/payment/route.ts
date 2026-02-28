import { z } from "zod";
import { stripe } from "@/lib/stripe";
import { connectToDatabase } from "@/lib/db";
import { getUserSession } from "@/lib/session";
import User from "@/models/user";
import { env } from "@/utils/env";
import { jsonError, jsonSuccess } from "@/utils/response";
import { isSameOrigin } from "@/utils/security";

const checkoutSchema = z.object({
  amount: z.number().int().positive(),
  currency: z.string().min(3).max(5),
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
    mode: "payment",
    customer: customerId,
    payment_intent_data: {
      metadata: {
        userId: user._id.toString(),
      },
    },
    line_items: [
      {
        price_data: {
          currency: parsed.data.currency.toLowerCase(),
          product_data: {
            name: "One-time purchase",
          },
          unit_amount: parsed.data.amount,
        },
        quantity: 1,
      },
    ],
    success_url: `${env.NEXT_PUBLIC_APP_URL}/dashboard/payments?status=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${env.NEXT_PUBLIC_APP_URL}/dashboard/payments?status=cancelled`,
    metadata: {
      userId: user._id.toString(),
    },
  });

  return jsonSuccess({ data: { url: checkoutSession.url } });
}
