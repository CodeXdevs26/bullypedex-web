import { Suspense } from "react";
import { FlowSkeleton } from "@/components/registry/require-auth";
import Details from "./details";

/** /registry/applications/[id] — registration details tracker (Figma 44089:16582, 44090:23134, 44327:6948). */
export default function Page() {
  return (
    <Suspense fallback={<FlowSkeleton />}>
      <Details />
    </Suspense>
  );
}
