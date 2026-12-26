"use client";

import { useFlowSlug } from "@/components/registry/registration-store";
import { RequireAuth } from "@/components/registry/require-auth";
import { ReviewApplication } from "@/components/registry/review-application";
import { StepGuard } from "@/components/registry/step-guard";

export default function Step() {
  const slug = useFlowSlug();
  return (
    <RequireAuth>
      <StepGuard slug={slug} step="review">
        <ReviewApplication slug={slug} />
      </StepGuard>
    </RequireAuth>
  );
}
