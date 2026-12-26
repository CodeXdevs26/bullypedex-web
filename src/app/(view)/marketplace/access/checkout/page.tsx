import type { Metadata } from "next";
import { MarketplaceAccessCheckout } from "@/components/marketplace/access-flow";

export const metadata: Metadata = { title: "Payment" };

/** /marketplace/access/checkout — Full Access payment (website PDF p.245). */
export default function Page() {
  return <MarketplaceAccessCheckout />;
}
