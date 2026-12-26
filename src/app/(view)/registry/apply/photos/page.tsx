"use client";

import { PhotoUpload } from "@/components/registry/photo-upload";
import { RequireAuth } from "@/components/registry/require-auth";
import { StepGuard } from "@/components/registry/step-guard";

/** /registry/apply/photos — single registration photos (Figma 44089:15565, 44089:15722, 44089:15892). */
export default function Page() {
  return (
    <RequireAuth>
      <StepGuard slug="single" step="photos">
        <PhotoUpload />
      </StepGuard>
    </RequireAuth>
  );
}
