import { create } from "zustand";
import type { SubscriptionRecord } from "@/types/subscription";

interface SubscriptionState {
  subscription: SubscriptionRecord | null;
  isLoading: boolean;
  fetchSubscription: () => Promise<void>;
}

export const useSubscriptionStore = create<SubscriptionState>((set) => ({
  subscription: null,
  isLoading: false,
  fetchSubscription: async () => {
    set({ isLoading: true });
    try {
      const response = await fetch("/api/subscriptions");
      const result: { success: boolean; data?: { subscription: SubscriptionRecord } } =
        await response.json();
      if (response.ok && result.success && result.data?.subscription) {
        set({ subscription: result.data.subscription, isLoading: false });
      } else {
        set({ subscription: null, isLoading: false });
      }
    } catch {
      set({ subscription: null, isLoading: false });
    }
  },
}));
