import type { Metadata } from "next";
import { Suspense } from "react";
import { SellerProfile } from "@/components/marketplace/seller-profile";

export const metadata: Metadata = { title: "Rate Seller" };

export default function RateSellerPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <SellerProfile rate />
    </Suspense>
  );
}
