import { Suspense } from "react";
import { FlowSkeleton } from "@/components/registry/require-auth";
import Step from "./step";

/** /registry/apply/review — review application + owner address (Figma 44089:16056, 44090:22618, 44327:6436). */
export default function Page() {
  return (
    <Suspense fallback={<FlowSkeleton />}>
      <Step />
    </Suspense>
  );
}
