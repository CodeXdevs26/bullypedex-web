import Package from "@/components/moon/package";
import { GridBackdrop } from "@/components/site/grid-backdrop";

/** /registry — choose a registration package (Figma 44403:17045 public, 44089:14270 signed in). */
export default function Page() {
  return (
    <main className="relative isolate pt-24 md:pt-[142px]">
      <GridBackdrop />
      <Package headingAs="h1" className="pt-12 pb-10 lg:pt-12 lg:pb-10" />
    </main>
  );
}
