import { ClipboardCheckIcon, ShieldCheckIcon, TruckIcon } from "lucide-react";
import Link from "next/link";
import type React from "react";
import { AppBadges } from "../app-badges";
import { CertificatePreview } from "./certificate-preview";

const highlights = [
  {
    icon: ShieldCheckIcon,
    title: "Official Registry",
    text: "Three generation pedigrees",
  },
  {
    icon: ClipboardCheckIcon,
    title: "Professionally Prepared",
    text: "Registration Papers",
  },
  {
    icon: TruckIcon,
    title: "Fast, Trackable Shipping",
    text: "After approval",
  },
];

/**
 * Homepage hero + feature highlights bar (Figma 44929:4836, revised after client feedback, Dec 2026):
 * headline, description, two equal buttons, app badges, then the sample certificate —
 * kept compact on phones so the buttons and badges show without much scrolling.
 */
export function HomeHero() {
  return (
    <section className="container-site pt-20 md:pt-32">
      <div className="grid items-center gap-8 lg:grid-cols-[570fr_620fr] lg:gap-14">
        <div className="flex flex-col gap-6 md:gap-9">
          <div className="flex flex-col gap-4 md:gap-5">
            <h1 className="rise font-jakarta text-[clamp(26px,7.4vw,44px)] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#030712] xl:text-[48px]">
              Register Your Dog
              <br />
              <span className="text-brand">Preserve Their Legacy</span>
            </h1>
            <p
              style={{ "--d": "90ms" } as React.CSSProperties}
              className="rise max-w-[512px] font-jakarta text-[15px] leading-[1.55] text-ink-muted md:text-lg md:leading-[1.6]"
            >
              Register your dog and receive official registration paperwork and
              a professionally prepared digital pedigree at no additional cost.
            </p>
            <div
              style={{ "--d": "180ms" } as React.CSSProperties}
              className="rise grid gap-2.5 pt-1 sm:max-w-[500px] sm:grid-cols-2 sm:gap-4"
            >
              <Link
                href="/registry"
                className="flex h-12 items-center justify-center rounded-[10px] bg-brand px-5 text-base font-semibold text-white shadow-[0_10px_24px_-10px_rgba(67,37,245,0.7)] transition-colors hover:bg-brand-hover md:h-[52px] md:text-[17px]"
              >
                Register a Dog
              </Link>
              <Link
                href="/database"
                className="flex h-12 items-center justify-center rounded-[10px] border-[1.5px] border-brand bg-white px-5 text-base font-semibold text-brand transition-colors hover:bg-lavender-soft md:h-[52px] md:text-[17px]"
              >
                Explore Dog Database
              </Link>
            </div>
          </div>
          <div
            id="download-app"
            style={{ "--d": "270ms" } as React.CSSProperties}
            className="rise flex scroll-mt-28 flex-col items-center gap-2.5 lg:items-start"
          >
            <p className="text-center text-[15px] font-semibold text-ink md:text-base">
              Download the Bully Pedex App
            </p>
            <AppBadges fill className="w-full max-w-[340px]" />
          </div>
        </div>

        <div
          style={{ "--d": "150ms" } as React.CSSProperties}
          className="rise relative flex flex-col gap-4"
        >
          <div className="absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(closest-side,#eeeaff,transparent)]" />
          <div className="text-center">
            <h2 className="font-jakarta text-[clamp(15px,4.6vw,20px)] leading-tight font-extrabold tracking-[-0.02em] text-ink md:text-[26px]">
              Your Dog. Your Bloodline. Your Legacy.
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted italic md:text-base">
              Free digital pedigree with every approved registration.
            </p>
          </div>
          <CertificatePreview />
        </div>
      </div>

      {/* Feature highlights bar */}
      <div
        style={{ "--d": "360ms" } as React.CSSProperties}
        className="rise mt-8 border-t border-[#efedf7] pt-6 pb-4 md:mt-10 md:pt-8"
      >
        <div className="grid gap-5 px-0 sm:grid-cols-3 sm:gap-6 md:px-6">
          {highlights.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[#e3ddff] bg-lavender text-brand">
                <Icon className="size-6" />
              </span>
              <div>
                <h4 className="text-sm font-semibold text-ink">{title}</h4>
                <p className="text-xs text-ink-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
