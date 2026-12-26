import type { Metadata } from "next";
import { MarketplaceAccessSuccess } from "@/components/marketplace/access-flow";

export const metadata: Metadata = { title: "Full Access" };

/** /marketplace/access/success — Full Access active (website PDF p.246). */
export default function Page() {
  return <MarketplaceAccessSuccess />;
}
