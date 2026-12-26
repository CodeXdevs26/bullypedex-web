import Link from "next/link";
import { FAQS } from "@/lib/mock/site";
import { FaqAccordion } from "../faq-accordion";

// V2 design (PDF 1, p.5): the teaser uses shortened question labels.
const TEASER: { id: string; question: string }[] = [
  { id: "how-does-it-work", question: "How does it work?" },
  { id: "which-package", question: "Which package fits?" },
  { id: "what-do-i-receive", question: "What do I receive?" },
];
const TEASER_FAQS = TEASER.flatMap(({ id, question }) =>
  FAQS.filter((f) => f.id === id).map((f) => ({ ...f, question })),
);

/** FAQ preview on the homepage (Figma 44929:5314). */
export function HomeFaq() {
  return (
    <section className="container-site py-16 md:py-20">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          <h2 className="text-[30px] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
            Frequently Asked Question
          </h2>
          <p className="text-base text-[#414141]">
            Got questions? We've got answers. Here's everything you need to know
            about our website.
          </p>
        </div>
        <Link
          href="/faq"
          className="shrink-0 text-base font-semibold text-[#6d5ac7] hover:underline"
        >
          View All FAQ
        </Link>
      </div>
      <FaqAccordion
        faqs={TEASER_FAQS}
        columns={3}
        size="md"
        className="mt-10"
      />
    </section>
  );
}
