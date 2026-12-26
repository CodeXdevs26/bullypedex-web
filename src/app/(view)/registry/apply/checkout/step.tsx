"use client";

import { RegistrationCheckout } from "@/components/registry/flow-steps";
import { useFlowSlug } from "@/components/registry/registration-store";
import { RequireAuth } from "@/components/registry/require-auth";
import { StepGuard } from "@/components/registry/step-guard";

export default function Step() {
  const slug = useFlowSlug();
  return (
    <RequireAuth>
      <StepGuard slug={slug} step="checkout">
        <RegistrationCheckout slug={slug} />
      </StepGuard>
    </RequireAuth>
  );
}
