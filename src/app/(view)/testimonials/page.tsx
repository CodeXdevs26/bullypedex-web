import { ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { TestimonialCarousel } from "@/components/phone-carousel";
import { EyebrowPill } from "@/components/site/eyebrow";
import { TestimonialCard } from "@/components/site/testimonial-card";
import { TESTIMONIALS } from "@/lib/mock/site";

export const metadata: Metadata = { title: "Testimonials" };

const APPROVED = TESTIMONIALS.filter((t) => t.approved);

/** Empty state (design: "S06 — Testimonials empty state"). */
function NoTestimonials() {
  return (
    <main className="relative isolate overflow-x-clip">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[800px] bg-[radial-gradient(50%_45%_at_50%_0%,#eeeaff_0%,transparent_70%)]" />
      <section className="container-site flex justify-center pt-28 pb-20 md:pt-40 md:pb-28">
        <div className="flex w-full max-w-[696px] flex-col gap-4 rounded-2xl border border-[#eceaf6] bg-white p-6 md:p-8">
          <EyebrowPill>Testimonials</EyebrowPill>
          <h1 className="text-[28px] font-bold tracking-[-0.02em] text-ink md:text-[32px]">
            Community stories
          </h1>
          <p className="text-base leading-relaxed text-ink-muted">
            No approved customer testimonials have been provided. This area is
            reserved for verified, consented customer feedback.
          </p>
          <Link
            href="/"
            className="mt-2 inline-flex h-12 items-center justify-center rounded-lg bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            Back to Homepage
          </Link>
        </div>
      </section>
    </main>
  );
}

/** Testimonials: approved entries in the site style, otherwise the design's empty state. */
export default function TestimonialsPage() {
  if (APPROVED.length === 0) return <NoTestimonials />;
  return (
    <main className="relative isolate overflow-x-clip">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[800px] bg-[radial-gradient(50%_45%_at_50%_0%,#eeeaff_0%,transparent_70%)]" />
      <section className="container-site flex flex-col items-center pt-28 text-center md:pt-36">
        <EyebrowPill>Testimonials</EyebrowPill>
        <h1 className="mt-4 text-[32px] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
          Loved by Breeders and Owners
        </h1>
        <p className="mt-4 max-w-[600px] text-base text-ink-muted md:text-lg">
          Hear from the people who trust Bully Pedex with their dogs' pedigrees
          and official registration paperwork.
        </p>
      </section>

      <TestimonialCarousel testimonials={APPROVED} />

      <section className="container-site pb-20 md:pb-28">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {APPROVED.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <Link
            href="/registry"
            className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            Register Your Dog
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
