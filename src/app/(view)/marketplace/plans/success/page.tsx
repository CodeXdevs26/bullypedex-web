import type { Metadata } from "next";
import { Suspense } from "react";
import { PlanSuccess } from "@/components/marketplace/plan-success";

export const metadata: Metadata = { title: "Payment Successful" };

export default function PlanSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <PlanSuccess />
    </Suspense>
  );
}
