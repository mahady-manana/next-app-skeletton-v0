import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { env } from "@/utils/env";
import { connectToDatabase } from "@/lib/db";
import Subscription from "@/models/subscription";
import Payment from "@/models/payment";
import User from "@/models/user";
import { jsonError, jsonSuccess } from "@/utils/response";

export const runtime = "nodejs";

async function upsertSubscription({
  userId,
  stripeSubscriptionId,
  stripeCustomerId,
  status,
  currentPeriodEnd,
  canceledAt,
}: {
  userId: string;
  stripeSubscriptionId: string;
  stripeCustomerId: string;
  status: string;
  currentPeriodEnd?: Date | null;
  canceledAt?: Date | null;
}) {
  const subscription = await Subscription.findOneAndUpdate(
    { userId, stripeSubscriptionId },
    {
      stripeCustomerId,
      status,
      currentPeriodEnd,
      canceledAt: canceledAt || null,
    },
    { new: true, upsert: true },
  );

  await User.findByIdAndUpdate(userId, {
    stripeCustomerId,
    subscriptionId: stripeSubscriptionId,
    subscriptionStatus: status,
  });

  return subscription;
}

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return jsonError("Missing Stripe signature", 400);
  }

  const payload = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      payload,
      signature,
      env.STRIPE_WEBHOOK_SECRET,
    );
  } catch {
    return jsonError("Invalid signature", 400);
  }

  await connectToDatabase();

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;
      if (session.mode === "subscription" && userId && session.subscription) {
        const subscription = await stripe.subscriptions.retrieve(
          session.subscription as string,
        );
        await upsertSubscription({
          userId,
          stripeSubscriptionId: subscription.id,
          stripeCustomerId: subscription.customer as string,
          status: subscription.status,
          currentPeriodEnd: subscription.current_period_end
            ? new Date(subscription.current_period_end * 1000)
            : null,
        });
      }

      if (session.mode === "payment" && userId && session.payment_intent) {
        await Payment.findOneAndUpdate(
          { stripePaymentIntentId: session.payment_intent as string },
          {
            userId,
            stripePaymentIntentId: session.payment_intent as string,
            amount: session.amount_total || 0,
            currency: session.currency || "usd",
            status: "succeeded",
          },
          { upsert: true, new: true },
        );
      }
      break;
    }
    case "invoice.payment_succeeded": {
      const invoice = event.data.object as Stripe.Invoice;
      if (invoice.subscription && invoice.customer) {
        const user =
          invoice.metadata?.userId
            ? await User.findById(invoice.metadata.userId)
            : await User.findOne({
                stripeCustomerId: invoice.customer as string,
              });
        if (!user) {
          break;
        }
        await upsertSubscription({
          userId: user._id.toString(),
          stripeSubscriptionId: invoice.subscription as string,
          stripeCustomerId: invoice.customer as string,
          status: "active",
          currentPeriodEnd: invoice.lines?.data?.[0]?.period?.end
            ? new Date(invoice.lines.data[0].period.end * 1000)
            : null,
        });
      }
      break;
    }
    case "customer.subscription.updated": {
      const subscription = event.data.object as Stripe.Subscription;
      const user = await User.findOne({
        stripeCustomerId: subscription.customer as string,
      });
      if (user) {
        await upsertSubscription({
          userId: user._id.toString(),
          stripeSubscriptionId: subscription.id,
          stripeCustomerId: subscription.customer as string,
          status: subscription.status,
          currentPeriodEnd: subscription.current_period_end
            ? new Date(subscription.current_period_end * 1000)
            : null,
        });
      }
      break;
    }
    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      const user = await User.findOne({
        stripeCustomerId: subscription.customer as string,
      });
      if (user) {
        await upsertSubscription({
          userId: user._id.toString(),
          stripeSubscriptionId: subscription.id,
          stripeCustomerId: subscription.customer as string,
          status: "canceled",
          currentPeriodEnd: subscription.current_period_end
            ? new Date(subscription.current_period_end * 1000)
            : null,
          canceledAt: subscription.canceled_at
            ? new Date(subscription.canceled_at * 1000)
            : new Date(),
        });
      }
      break;
    }
    case "payment_intent.succeeded": {
      const intent = event.data.object as Stripe.PaymentIntent;
      if (intent.metadata?.userId) {
        await Payment.findOneAndUpdate(
          { stripePaymentIntentId: intent.id },
          {
            userId: intent.metadata.userId,
            stripePaymentIntentId: intent.id,
            amount: intent.amount_received || intent.amount,
            currency: intent.currency,
            status: intent.status,
          },
          { upsert: true, new: true },
        );
      }
      break;
    }
    default:
      break;
  }

  return jsonSuccess({ received: true });
}
