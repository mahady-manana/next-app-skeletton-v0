import { usePaymentStore } from "@/stores/payment-store";

export function usePayments() {
  const payments = usePaymentStore((state) => state.payments);
  const isLoading = usePaymentStore((state) => state.isLoading);
  const fetchPayments = usePaymentStore((state) => state.fetchPayments);
  return { payments, isLoading, fetchPayments };
}
