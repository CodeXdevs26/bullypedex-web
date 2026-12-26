import type { Metadata } from "next";
import { Suspense } from "react";
import { MarketplaceHome } from "@/components/marketplace/marketplace-home";

export const metadata: Metadata = {
  title: "Marketplace",
  description:
    "Buy, sell & showcase your dogs. Browse puppies, adult dogs and stud services from breeders.",
};

export default function MarketplacePage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <MarketplaceHome />
    </Suspense>
  );
}
