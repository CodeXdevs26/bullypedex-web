import { FavoritesView } from "@/components/marketplace-dashboard/favorites-view";

export const metadata = { title: "Favorites · Bully Pedex Marketplace" };

export default function Page() {
  return <FavoritesView />;
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
