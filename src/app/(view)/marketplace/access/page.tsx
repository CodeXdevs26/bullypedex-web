import type { Metadata } from "next";
import { MarketplaceAccessPackages } from "@/components/marketplace/access-flow";

export const metadata: Metadata = { title: "Choose a Registration" };

/** /marketplace/access — free members choose a registration (website PDF p.244). */
export default function Page() {
  return <MarketplaceAccessPackages />;
}
