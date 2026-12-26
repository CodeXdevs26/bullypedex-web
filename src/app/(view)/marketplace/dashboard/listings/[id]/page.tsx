import { Suspense } from "react";
import { ListingDetail } from "@/components/marketplace-dashboard/listing-detail";

export const metadata = {
  title: "Listing Analytics · Bully Pedex Marketplace",
};

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="h-[600px] animate-pulse rounded-xl bg-slate-100" />
      }
    >
      <ListingDetail />
    </Suspense>
  );
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
