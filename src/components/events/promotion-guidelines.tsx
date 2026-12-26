"use client";

import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import type React from "react";
import {
  PROMOTION_GUIDELINES,
  PROMOTION_GUIDELINES_COMPACT,
} from "@/lib/mock/events";
import { RequestPromotionButton } from "./promotion-gate-dialog";

export function PageBackLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-block text-[15px] font-semibold text-brand hover:underline"
    >
      ←&nbsp;&nbsp;{children}
    </Link>
  );
}

export function PageEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-bold tracking-[2.5px] text-[#4d2e6b] sm:text-base">
      {children}
    </p>
  );
}

/** Event Promotion Guidelines (Figma 46609:125 public · 46653:1627 signed-in · responsive 1024/768). */
export function PromotionGuidelines() {
  return (
    <>
      <div className="hidden xl:block">
        <DesktopGuidelines />
      </div>
      <div className="xl:hidden">
        <CompactGuidelines />
      </div>
    </>
  );
}

function DesktopGuidelines() {
  return (
    <main className="container-site pt-[135px] pb-[88px]">
      <PageBackLink href="/events">Back to Events</PageBackLink>
      <div className="mt-[30px]">
        <PageEyebrow>BULLY PEDEX EVENT PROMOTION</PageEyebrow>
      </div>
      <h1 className="mt-5 text-[53px] leading-tight font-extrabold text-[#11121a]">
        Event Promotion Guidelines
      </h1>
      <p className="mt-3 text-[19px] font-medium text-[#636675]">
        Promote independent bully shows and meetups. The organizer hosts and
        manages every event.
      </p>

      <div className="mt-[26px] flex min-h-[98px] gap-8 rounded-[17px] bg-[#f5efff] px-[26px] py-5">
        <p className="w-[162px] shrink-0 pt-[5px] text-[19px] font-bold text-brand">
          Promotion Policy
        </p>
        <p className="text-base leading-6 font-medium text-[#11121a]">
          Bully Pedex markets approved independent events; it does not organize
          shows, register attendees or collect event fees. Events hosted or
          sponsored by other dog registries remain ineligible.
        </p>
      </div>

      <div className="mt-[42px] grid grid-cols-2 gap-x-[54px] gap-y-[30px]">
        {PROMOTION_GUIDELINES.map((g) => (
          <article
            key={g.title}
            className="min-h-[152px] rounded-2xl border-[1.15px] border-[#dedee8] bg-white px-6 pt-5 pb-7"
          >
            <h2 className="flex items-center gap-3 text-[21px] font-bold text-[#11121a]">
              <span className="size-3 shrink-0 rounded-full bg-brand" />
              {g.title}
            </h2>
            <p className="mt-4 pl-6 text-base leading-6 text-[#666978]">
              {g.detail}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-[59px] flex gap-[23px]">
        <Link
          href="/events"
          className="flex h-[54px] w-[207px] items-center rounded-xl bg-brand px-[27px] text-base font-bold text-white transition-colors hover:bg-brand-hover"
        >
          Back to Events
        </Link>
        <RequestPromotionButton className="flex h-[54px] w-[283px] items-center justify-center rounded-xl bg-brand px-[22px] text-base font-bold text-white transition-colors hover:bg-brand-hover" />
      </div>
    </main>
  );
}

/** 1024 / 768 layout (Figma responsive "Event Promotion Guidelines"). */
function CompactGuidelines() {
  return (
    <main className="container-site pt-24 pb-8 md:pt-[110px] lg:px-9">
      <Link
        href="/events"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
      >
        <ArrowLeftIcon className="size-3.5" />
        Back to Events
      </Link>
      <h1 className="mt-[35px] text-[28px] leading-tight font-bold text-[#11121a] lg:text-[32px]">
        Event Promotion Guidelines
      </h1>
      <p className="mt-[22px] text-[15px] text-[#646474]">
        Learn which independent events qualify for promotional placement on
        Bully Pedex.
      </p>

      <section className="mt-[37px] min-h-[143px] rounded-[10px] bg-lavender px-[17px] pt-3.5 pb-5">
        <h2 className="text-xl font-bold text-brand">Promoted, Not Hosted</h2>
        <p className="mt-[19px] text-sm leading-[22px] text-ink">
          Bully Pedex promotes approved independently organized events.
          Organizers handle ticketing, attendance, fees, venue and safety.
          Promotional listing does not mean Bully Pedex hosts or sponsors the
          event.
        </p>
      </section>

      <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-9 lg:gap-x-[22px] lg:gap-y-5">
        {PROMOTION_GUIDELINES_COMPACT.map((g) => (
          <article
            key={g.title}
            className="min-h-[147px] rounded-[10px] border border-[#d6d8e1] bg-white px-4 pt-[17px] pb-5"
          >
            <h2 className="text-lg font-bold text-[#11121a]">{g.title}</h2>
            <p className="mt-6 text-sm leading-[21px] text-[#646474]">
              {g.detail}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-[41px] flex gap-[17px] lg:mt-9">
        <RequestPromotionButton className="flex h-12 w-[296px] items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover lg:w-[291px]" />
        <Link
          href="/events"
          className="flex h-12 w-[238px] items-center justify-center rounded-lg border border-[#d6d8e1] bg-white text-sm font-semibold text-brand transition-colors hover:bg-lavender-soft lg:w-[231px]"
        >
          Back to Events
        </Link>
      </div>

      <p className="mt-[26px] rounded-[10px] bg-lavender px-3.5 py-3.5 text-[13px] leading-[22px] text-[#646474] lg:min-h-[51px]">
        Submitting information is a request for review, not automatic approval
        or event publication.
      </p>
    </main>
  );
}
