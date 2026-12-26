import { Suspense } from "react";
import { ReportDetail } from "@/components/marketplace-dashboard/report-detail";

export const metadata = { title: "Report Details · Bully Pedex Marketplace" };

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="h-[480px] animate-pulse rounded-xl bg-slate-100" />
      }
    >
      <ReportDetail />
    </Suspense>
  );
}

/** The client-gated dashboard shell renders this segment only after hydration. */
export const instant = false;
