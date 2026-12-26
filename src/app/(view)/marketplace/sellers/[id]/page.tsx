import type { Metadata } from "next";
import { Suspense } from "react";
import { SellerProfile } from "@/components/marketplace/seller-profile";

export const metadata: Metadata = { title: "Seller Profile" };

export default function SellerProfilePage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <SellerProfile />
    </Suspense>
  );
}
