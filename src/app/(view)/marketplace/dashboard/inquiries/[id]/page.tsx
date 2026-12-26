import { Suspense } from "react";
import { InquiryDetail } from "@/components/marketplace-dashboard/inquiry-detail";

export const metadata = { title: "Inquiry Details · Bully Pedex Marketplace" };

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="h-[480px] animate-pulse rounded-xl bg-slate-100" />
      }
    >
      <InquiryDetail />
    </Suspense>
  );
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
