import { FeaturedView } from "@/components/marketplace-dashboard/featured-view";

export const metadata = {
  title: "Featured Opportunities · Bully Pedex Marketplace",
};

export default function Page() {
  return <FeaturedView />;
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
