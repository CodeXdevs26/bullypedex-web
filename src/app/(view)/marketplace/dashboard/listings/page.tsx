import { ListingsView } from "@/components/marketplace-dashboard/listings-view";

export const metadata = { title: "My Listings · Bully Pedex Marketplace" };

export default function Page() {
  return <ListingsView />;
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
