import { Suspense } from "react";
import { FlowSkeleton } from "@/components/registry/require-auth";
import ApplyStep from "./apply-step";

/** /registry/apply — dog / paperwork / litter form, depending on ?type= */
export default function Page() {
  return (
    <Suspense fallback={<FlowSkeleton />}>
      <ApplyStep />
    </Suspense>
  );
}
