import Link from "next/link";
import { SUPPORT_CONTACT } from "@/lib/mock/site";

/** Customer support: last block of the homepage (client feedback, Dec 2026). */
export function HomeSupport() {
  return (
    <section className="container-site pb-16 md:pb-24">
      <div className="flex flex-col items-center gap-5 rounded-3xl bg-lavender-soft px-5 py-10 text-center md:gap-6 md:px-10 md:py-14">
        <div className="flex flex-col items-center gap-3">
          <p className="text-sm font-bold tracking-[0.06em] text-brand uppercase">
            Customer Support
          </p>
          <h2 className="text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-ink md:text-4xl">
            We&apos;re Here to Help
          </h2>
          <p className="max-w-[520px] text-base leading-[1.6] text-ink-muted">
            Questions about registration, paperwork or an application? Our team
            is ready to help. {SUPPORT_CONTACT.responseTime}
          </p>
        </div>
        <div className="grid w-full max-w-[440px] gap-2.5 sm:grid-cols-2 sm:gap-4">
          <Link
            href="/contact"
            className="flex h-12 items-center justify-center rounded-[10px] bg-brand px-6 text-base font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            Contact Support
          </Link>
          <Link
            href="/faq"
            className="flex h-12 items-center justify-center rounded-[10px] border-[1.5px] border-brand bg-white px-6 text-base font-semibold text-brand transition-colors hover:bg-lavender"
          >
            Read the FAQ
          </Link>
        </div>
      </div>
    </section>
  );
}
