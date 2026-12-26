import { Suspense } from "react";
import { FlowSkeleton } from "@/components/registry/require-auth";
import Step from "./step";

/** /registry/apply/success — payment successful (Figma 44089:16474, 44090:23026, 44327:6840). */
export default function Page() {
  return (
    <Suspense fallback={<FlowSkeleton />}>
      <Step />
    </Suspense>
  );
}
