import { Suspense } from "react";
import { FlowSkeleton } from "@/components/registry/require-auth";
import Step from "./step";

/** /registry/apply/checkout — payment (Figma 44089:16321, 44090:22873, 44327:6687). */
export default function Page() {
  return (
    <Suspense fallback={<FlowSkeleton />}>
      <Step />
    </Suspense>
  );
}
