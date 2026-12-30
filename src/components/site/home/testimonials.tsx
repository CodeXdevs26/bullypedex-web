import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { TESTIMONIALS } from "@/lib/mock/site";
import { TestimonialCard } from "../testimonial-card";

const APPROVED = TESTIMONIALS.filter((t) => t.approved).slice(0, 3);

/**
 * Customer testimonials on the homepage. Only approved (verified, consented) entries are shown,
 * so the section stays hidden until the first one is approved in the testimonial data.
 */
export function HomeTestimonials() {
  if (APPROVED.length === 0) return null;
  return (
    <section className="container-site py-12 md:py-20">
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="text-sm font-bold tracking-[0.06em] text-brand uppercase">
          Customer Testimonials
        </p>
        <h2 className="text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-ink md:text-4xl">
          Loved by Breeders and Owners
        </h2>
      </div>
      <ul className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {APPROVED.map((t) => (
          <TestimonialCard key={t.name} t={t} />
        ))}
      </ul>
      <div className="mt-8 flex justify-center">
        <Link
          href="/testimonials"
          className="inline-flex items-center gap-2 text-base font-semibold text-brand hover:underline"
        >
          Read all testimonials
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </section>
  );
}
