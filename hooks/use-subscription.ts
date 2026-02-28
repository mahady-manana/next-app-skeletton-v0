import { useSubscriptionStore } from "@/stores/subscription-store";

export function useSubscription() {
  const subscription = useSubscriptionStore((state) => state.subscription);
  const isLoading = useSubscriptionStore((state) => state.isLoading);
  const fetchSubscription = useSubscriptionStore((state) => state.fetchSubscription);
  return { subscription, isLoading, fetchSubscription };
}
