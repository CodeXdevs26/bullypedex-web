import { ReviewsView } from "@/components/marketplace-dashboard/reviews-view";

export const metadata = { title: "My Reviews · Bully Pedex Marketplace" };

export default function Page() {
  return <ReviewsView />;
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
