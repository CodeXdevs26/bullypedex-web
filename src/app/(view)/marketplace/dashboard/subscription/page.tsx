import { SubscriptionView } from "@/components/marketplace-dashboard/subscription-view";

export const metadata = { title: "Subscription · Bully Pedex Marketplace" };

export default function Page() {
  return <SubscriptionView />;
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
