import type { Metadata } from "next";
import { Suspense } from "react";
import { ListingDetail } from "@/components/marketplace/listing-detail";

export const metadata: Metadata = { title: "Send Inquiry" };

export default function ListingInquiryPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <ListingDetail modal="inquiry" />
    </Suspense>
  );
}
