import { Suspense } from "react";
import Package from "@/components/moon/package";
import { GridBackdrop } from "@/components/site/grid-backdrop";
import HowItWorks from "./how-it-works";

/** /registry/how-it-works/[type] — package page with the "How it works" modal open. */
export default function Page() {
  return (
    <main className="relative isolate pt-24 md:pt-[142px]">
      <GridBackdrop />
      <Package headingAs="h1" className="pt-12 pb-10 lg:pt-12 lg:pb-10" />
      <Suspense fallback={null}>
        <HowItWorks />
      </Suspense>
    </main>
  );
}
