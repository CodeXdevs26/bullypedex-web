import {
  ArrowRightIcon,
  ClipboardCheckIcon,
  SearchIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type React from "react";
import { AppBadges } from "../app-badges";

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

/** Homepage hero + feature highlights bar (Figma 44929:4836). */
export function HomeHero() {
  return (
    <section className="container-site pt-24 md:pt-32">
      <div className="grid items-center gap-10 lg:grid-cols-[570fr_620fr] lg:gap-14">
        <div className="flex flex-col gap-8 md:gap-10">
          <div className="flex flex-col gap-5">
            <h1 className="rise font-jakarta text-[34px] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#030712] sm:text-[44px] xl:text-[54px]">
              Register Your Dog.
              <br />
              <span className="text-brand">Preserve Their Legacy.</span>
            </h1>
            <p
              style={{ "--d": "90ms" } as React.CSSProperties}
              className="rise max-w-[512px] font-jakarta text-base leading-[1.6] text-ink-muted md:text-lg"
            >
              Document your dog's pedigree and receive professionally prepared
              registration paperwork from Bully Pedex.
            </p>
            <div
              style={{ "--d": "180ms" } as React.CSSProperties}
              className="rise flex flex-wrap items-center gap-3 pt-1 md:gap-4"
            >
              <Link
                href="/registry"
                className="inline-flex h-[50px] items-center gap-2.5 rounded-[10px] bg-brand px-6 text-[17px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(67,37,245,0.7)] transition-colors hover:bg-brand-hover"
              >
                Register a Dog
                <ArrowRightIcon className="size-4" />
              </Link>
              <Link
                href="/database"
                className="inline-flex h-[54px] items-center gap-2.5 rounded-[10px] border border-[#e5e2f3] bg-white px-6 text-[17px] font-semibold text-brand transition-colors hover:border-brand/40 hover:bg-lavender-soft"
              >
                <SearchIcon className="size-5" />
                Search Database
              </Link>
            </div>
          </div>
          <div
            id="download-app"
            style={{ "--d": "270ms" } as React.CSSProperties}
            className="rise flex scroll-mt-28 flex-col gap-3.5"
          >
            <p className="text-base text-ink-muted">Join Our New App</p>
            <AppBadges />
          </div>
        </div>

        <div
          style={{ "--d": "150ms" } as React.CSSProperties}
          className="rise relative"
        >
          <div className="absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(closest-side,#eeeaff,transparent)]" />
          <Image
            src="/cert-deebo.png"
            alt="Official three generation Bully Pedex pedigree certificate"
            width={620}
            height={439}
            unoptimized
            priority
            sizes="(min-width: 1024px) 620px, 100vw"
            className="float-soft h-auto w-full"
          />
        </div>
      </div>

      {/* Feature highlights bar */}
      <div
        style={{ "--d": "360ms" } as React.CSSProperties}
        className="rise mt-10 border-t border-[#efedf7] pt-8 pb-4 md:mt-4"
      >
        <div className="grid gap-6 px-0 sm:grid-cols-3 md:px-6">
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
