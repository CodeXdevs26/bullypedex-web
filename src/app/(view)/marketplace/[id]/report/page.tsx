import type { Metadata } from "next";
import { Suspense } from "react";
import { ListingDetail } from "@/components/marketplace/listing-detail";

export const metadata: Metadata = { title: "Report Listing" };

export default function ListingReportPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <ListingDetail modal="report" />
    </Suspense>
  );
}
