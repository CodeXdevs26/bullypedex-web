import type { Metadata } from "next";
import { Suspense } from "react";
import { PlanCheckout } from "@/components/marketplace/plan-checkout";

export const metadata: Metadata = { title: "Payment" };

export default function PlanCheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <PlanCheckout />
    </Suspense>
  );
}
