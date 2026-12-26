import { FileTextIcon, ShieldCheckIcon } from "lucide-react";
import Link from "next/link";
import { formatSiteDate, type LegalDocument } from "@/lib/mock/site";
import { cn } from "@/lib/utils";
import { EyebrowPill } from "./eyebrow";

const DOCS = [
  { href: "/terms", label: "Terms and Conditions", icon: FileTextIcon },
  { href: "/privacy", label: "Privacy Policy", icon: ShieldCheckIcon },
] as const;

/** Shared layout for /terms and /privacy (site style; sidebar modelled on Figma 44403:6724). */
export function LegalPage({
  doc,
  current,
}: {
  doc: LegalDocument;
  current: "/terms" | "/privacy";
}) {
  return (
    <main className="relative isolate overflow-x-clip">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(50%_45%_at_90%_10%,#eeeaff_0%,transparent_70%)]" />
      <section className="container-site pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="flex flex-col gap-4">
          <EyebrowPill>Legal</EyebrowPill>
          <h1 className="text-[32px] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
            {doc.title}
          </h1>
          <p className="text-sm text-ink-muted">
            Last updated {formatSiteDate(doc.updatedAt)}
          </p>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[276px_1fr]">
          <aside className="flex flex-col gap-6 lg:sticky lg:top-32">
            <nav
              aria-label="Legal documents"
              className="flex flex-col gap-1 rounded-2xl border border-[#eceaf6] bg-white p-3"
            >
              {DOCS.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={current === href ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    current === href
                      ? "bg-lavender text-brand"
                      : "text-ink hover:bg-lavender-soft",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 items-center justify-center rounded-lg",
                      current === href
                        ? "bg-white text-brand"
                        : "bg-lavender-soft text-ink-muted",
                    )}
                  >
                    <Icon className="size-[18px]" />
                  </span>
                  {label}
                </Link>
              ))}
            </nav>
            <nav
              aria-label="On this page"
              className="hidden rounded-2xl bg-[#f9f9ff] p-5 lg:block"
            >
              <p className="text-sm font-bold tracking-[0.04em] text-ink uppercase">
                On this page
              </p>
              <ul className="mt-3 space-y-2">
                {doc.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-sm text-ink-muted transition-colors hover:text-brand"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="rounded-2xl border border-[#eceaf6] bg-white p-6 shadow-[0_10px_40px_-24px_rgba(16,13,37,0.25)] md:p-10">
            <p className="font-jakarta text-base leading-[1.75] text-ink-muted">
              {doc.intro}
            </p>
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} className="mt-8 scroll-mt-32">
                <h2 className="font-jakarta text-xl font-bold text-ink">
                  {s.heading}
                </h2>
                {s.paragraphs.map((p) => (
                  <p
                    key={p.slice(0, 40)}
                    className="mt-3 font-jakarta text-base leading-[1.75] text-ink-muted"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
            <p className="mt-10 border-t border-[#eceaf6] pt-6 text-sm text-ink-muted">
              Questions about this document?{" "}
              <Link
                href="/contact"
                className="font-semibold text-brand hover:underline"
              >
                Contact us
              </Link>
              .
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
