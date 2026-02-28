import { connectToDatabase } from "@/lib/db";
import { getUserSession } from "@/lib/session";
import Payment from "@/models/payment";
import { jsonSuccess } from "@/utils/response";

export async function GET() {
  const session = await getUserSession({ required: true });
  if (session.response) {
    return session.response;
  }
  const user = session.user;

  await connectToDatabase();

  const payments = await Payment.find({ userId: user.id }).sort({
    createdAt: -1,
  });

  return jsonSuccess({
    data: {
      payments: payments.map((payment) => ({
        id: payment._id.toString(),
        userId: payment.userId.toString(),
        stripePaymentIntentId: payment.stripePaymentIntentId,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
        createdAt: payment.createdAt.toISOString(),
      })),
    },
  });
}
