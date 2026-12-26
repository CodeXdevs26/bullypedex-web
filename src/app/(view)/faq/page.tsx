import { CircleHelpIcon } from "lucide-react";
import type { Metadata } from "next";
import { EyebrowPill } from "@/components/site/eyebrow";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { GridBackdrop } from "@/components/site/grid-backdrop";
import { FAQS } from "@/lib/mock/site";

export const metadata: Metadata = { title: "FAQ" };

// V2 design (PDF 1, p.11): six questions. Left column: Mating Simulator, both dogs,
// how it works. Right column: full pedigree, which package, what do I receive.
// The accordion fills columns alternately (left, right, left, …).
const ORDER = [
  "mating-simulator",
  "open-full-pedigree",
  "both-registered",
  "which-package",
  "how-does-it-work",
  "what-do-i-receive",
];
const ORDERED_FAQS = ORDER.flatMap((id) => FAQS.filter((f) => f.id === id));

/** FAQ (Figma 43667:22865 public / 43667:25086 signed-in — identical apart from the header). */
export default function FaqPage() {
  return (
    <main className="relative isolate overflow-x-clip">
      <GridBackdrop className="top-[110px] h-[700px]" />
      <section className="container-site pt-28 pb-20 md:pt-[146px] md:pb-[90px]">
        <div className="flex flex-col gap-4">
          <EyebrowPill
            icon={<CircleHelpIcon className="size-3.5 text-[#8f43e2]" />}
          >
            FAQ
          </EyebrowPill>
          <h1 className="text-[32px] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
            Frequently Asked Question
          </h1>
          <p className="text-base text-[#414141]">
            Got questions? We've got answers. Here's everything you need to know
            about our website.
          </p>
        </div>

        <FaqAccordion
          faqs={ORDERED_FAQS}
          defaultOpenId="mating-simulator"
          className="mt-10 md:mt-12"
        />
      </section>
    </main>
  );
}
