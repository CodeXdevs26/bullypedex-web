"use client";

/**
 * "Choose the Right Registration." pricing cards (Figma "select package", 44089:14270 / 44403:17045).
 * Used on the homepage and on /registry. Signed-in users go to the "how it works"
 * modal for the chosen type; signed-out users get the sign-in prompt.
 */
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { SignInGate } from "@/components/registry/sign-in-gate";
import { Button } from "@/components/ui/button";
import { REGISTRATION_PACKAGES } from "@/lib/mock/core";
import { typeToSlug } from "@/lib/mock/registry";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";

export default function Package({
  className,
  headingAs: Heading = "h2",
}: {
  className?: string;
  headingAs?: "h1" | "h2";
}) {
  const { user } = useSession();
  const [gateOpen, setGateOpen] = useState(false);

  return (
    <section
      className={cn(
        "container-site flex w-full flex-col items-center gap-10 py-16 lg:py-24",
        className,
      )}
    >
      <Heading className="text-center text-[28px] leading-10 font-extrabold tracking-[-0.9px] text-ink md:text-4xl">
        Choose the Right Registration.
      </Heading>

      <div className="grid w-full max-w-[1152px] grid-cols-1 gap-6 md:grid-cols-3 md:gap-4 lg:gap-8">
        {REGISTRATION_PACKAGES.map((pkg) => {
          const slug = typeToSlug(pkg.type);
          const cta = (
            <>
              Register Now <ArrowRightIcon className="size-3.5" />
            </>
          );
          return (
            <article
              key={pkg.type}
              className="card-lift flex flex-col justify-between gap-5 rounded-2xl border border-slate-100 bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
            >
              <div className="flex flex-col gap-[11px]">
                <h3 className="text-lg leading-7 font-bold text-ink">
                  {pkg.title}
                </h3>
                <p className="flex items-baseline gap-2">
                  <span className="text-4xl leading-10 font-extrabold tracking-[-0.9px] text-ink">
                    ${pkg.price}
                  </span>
                  <span className="text-sm leading-5 font-medium text-ink-muted italic">
                    + shipping
                  </span>
                </p>
                <p className="text-[13px] leading-[21px] text-ink-muted">
                  {pkg.description}
                </p>
                <ul className="flex flex-col gap-3.5 py-3">
                  {pkg.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-[13px] leading-[19.5px] font-medium text-slate-700"
                    >
                      <CheckIcon
                        className="mt-0.5 size-[18px] shrink-0 text-brand"
                        strokeWidth={2.25}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              {user ? (
                <Button
                  asChild
                  className="h-11 w-full rounded-xl text-sm font-semibold shadow-xs"
                >
                  <Link href={`/registry/how-it-works/${slug}`}>{cta}</Link>
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={() => setGateOpen(true)}
                  className="h-11 w-full rounded-xl text-sm font-semibold shadow-xs"
                >
                  {cta}
                </Button>
              )}
            </article>
          );
        })}
      </div>

      <SignInGate
        open={gateOpen}
        onOpenChange={setGateOpen}
        message="You need a free account to register a dog"
        backLabel="Back to pricing"
        downloadApp
      />
    </section>
  );
}
