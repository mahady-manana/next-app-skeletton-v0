import { connectToDatabase } from "@/lib/db";
import { getUserSession } from "@/lib/session";
import Payment from "@/models/payment";
import { jsonError, jsonSuccess } from "@/utils/response";

interface RouteParams {
  params: { id: string };
}

export async function GET(request: Request, { params }: RouteParams) {
  const session = await getUserSession({ required: true });
  if (session.response) {
    return session.response;
  }
  const user = session.user;

  await connectToDatabase();

  const payment = await Payment.findOne({
    _id: params.id,
    userId: user.id,
  });

  if (!payment) {
    return jsonError("Payment not found", 404);
  }

  return jsonSuccess({
    data: {
      payment: {
        id: payment._id.toString(),
        userId: payment.userId.toString(),
        stripePaymentIntentId: payment.stripePaymentIntentId,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
        createdAt: payment.createdAt.toISOString(),
      },
    },
  });
}
