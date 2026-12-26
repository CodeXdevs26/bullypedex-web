import { Suspense } from "react";
import { CreateListingForm } from "@/components/marketplace-dashboard/create-listing-form";

export const metadata = { title: "Create Listing · Bully Pedex Marketplace" };

export default function Page() {
  // The form reads ?edit=<id> with useSearchParams, so it must render inside Suspense.
  return (
    <Suspense
      fallback={
        <div className="h-[600px] animate-pulse rounded-xl bg-slate-100" />
      }
    >
      <CreateListingForm />
    </Suspense>
  );
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
