"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { DogInfoForm } from "@/components/registry/dog-info-form";
import { LitterForm } from "@/components/registry/litter-form";
import { PaperworkForm } from "@/components/registry/paperwork-form";
import {
  useFlowSlug,
  useRegistration,
} from "@/components/registry/registration-store";
import { RequireAuth } from "@/components/registry/require-auth";

export default function ApplyStep() {
  const slug = useFlowSlug();
  const step = useSearchParams().get("step") === "2" ? 2 : 1;
  const { state, ready, reset } = useRegistration();
  const paid = ready && !!state.paidAt;

  // Coming back to the first step after a paid application starts a fresh draft.
  useEffect(() => {
    if (paid) reset();
  }, [paid, reset]);

  return (
    <RequireAuth>
      {slug === "single" && <DogInfoForm />}
      {slug === "permanent" && <PaperworkForm />}
      {slug === "litter" && <LitterForm key={step} step={step} />}
    </RequireAuth>
  );
}
