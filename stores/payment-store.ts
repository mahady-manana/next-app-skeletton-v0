import { create } from "zustand";
import type { PaymentRecord } from "@/types/payment";

interface PaymentState {
  payments: PaymentRecord[];
  isLoading: boolean;
  fetchPayments: () => Promise<void>;
}

export const usePaymentStore = create<PaymentState>((set) => ({
  payments: [],
  isLoading: false,
  fetchPayments: async () => {
    set({ isLoading: true });
    try {
      const response = await fetch("/api/payments");
      const result: { success: boolean; data?: { payments: PaymentRecord[] } } =
        await response.json();
      if (response.ok && result.success && result.data?.payments) {
        set({ payments: result.data.payments, isLoading: false });
      } else {
        set({ payments: [], isLoading: false });
      }
    } catch {
      set({ payments: [], isLoading: false });
    }
  },
}));
