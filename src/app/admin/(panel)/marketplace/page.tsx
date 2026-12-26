import type { Metadata } from "next";

import { MarketplaceOverview } from "@/components/admin/marketplace/overview";

export const metadata: Metadata = { title: "Marketplace Dashboard" };

export default function Page() {
  return <MarketplaceOverview />;
}
