"use client";

import { OrderSummary } from "@/components/registry/flow-steps";
import { useFlowSlug } from "@/components/registry/registration-store";
import { RequireAuth } from "@/components/registry/require-auth";
import { StepGuard } from "@/components/registry/step-guard";

export default function Step() {
  const slug = useFlowSlug();
  return (
    <RequireAuth>
      <StepGuard slug={slug} step="summary">
        <OrderSummary slug={slug} />
      </StepGuard>
    </RequireAuth>
  );
}
