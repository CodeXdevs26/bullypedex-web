import { Suspense } from "react";
import { FlowSkeleton } from "@/components/registry/require-auth";
import Step from "./step";

/** /registry/apply/summary — order summary (Figma 44089:16226, 44090:22778, 44327:6596). */
export default function Page() {
  return (
    <Suspense fallback={<FlowSkeleton />}>
      <Step />
    </Suspense>
  );
}
