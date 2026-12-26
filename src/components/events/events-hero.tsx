"use client";

import {
  CalendarDaysIcon,
  InfoIcon,
  MegaphoneIcon,
  SearchIcon,
  UsersRoundIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EVENT_SCOPE_OPTIONS, EVENTS_HERO_IMAGE } from "@/lib/mock/events";

const BENEFITS = [
  {
    icon: CalendarDaysIcon,
    title: "Independent Events",
    description: "Shows, meetups & community gatherings",
  },
  {
    icon: UsersRoundIcon,
    title: "Grow Your Network",
    description: "Meet breeders, owners & exhibitors",
  },
  {
    icon: MegaphoneIcon,
    title: "Promoted, Not Hosted",
    description: "Organizers manage registrations",
  },
];

export function EventsEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 sm:gap-5">
      <span className="h-0.5 w-10 bg-brand sm:w-[70px]" />
      <p className="text-sm font-bold tracking-[0.35em] text-[#3d215e] sm:text-[17.5px]">
        {children}
      </p>
      <span className="h-0.5 w-10 bg-brand sm:w-[75px]" />
    </div>
  );
}

type Props = {
  query: string;
  onQueryChange: (q: string) => void;
  scope: string;
  onScopeChange: (s: string) => void;
};

/** "Community Events" hero + benefits + search bar + promotion policy (Figma: Community Hero + Policy). */
export function EventsHero(props: Props) {
  return (
    <>
      <div className="hidden xl:block">
        <DesktopHero {...props} />
      </div>
      <div className="xl:hidden">
        <CompactHero {...props} />
      </div>
    </>
  );
}

function ScopeSelect({
  scope,
  onScopeChange,
  className,
}: Pick<Props, "scope" | "onScopeChange"> & { className: string }) {
  return (
    <Select value={scope} onValueChange={onScopeChange}>
      <SelectTrigger aria-label="Event type" className={className}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper" align="end">
        {EVENT_SCOPE_OPTIONS.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/** 1440 layout (Figma 44403:22356). */
function DesktopHero({ query, onQueryChange, scope, onScopeChange }: Props) {
  return (
    <section className="relative">
      {/* Event photo (fade to white is part of the artwork) */}
      <div className="absolute top-[-12px] right-0 h-[400px] w-[53.4%] overflow-hidden">
        <Image
          src={EVENTS_HERO_IMAGE}
          alt="Bully Pedex community event"
          fill
          priority
          sizes="675px"
          className="object-cover object-right"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white to-transparent" />
      </div>

      <div className="relative pt-[13px]">
        <EventsEyebrow>BULLY PEDEX EVENTS</EventsEyebrow>
        <h1 className="mt-6 text-6xl leading-[77px] font-extrabold text-[#0b0c11]">
          Community <em className="ml-2 font-extrabold text-brand">Events</em>
        </h1>
        <p className="mt-3 min-h-[78px] max-w-[665px] text-[22px] leading-8 font-medium text-[#0b0c11]">
          Explore independent bully shows, meetups and events.
          <br /> Hosted by organizers, featured on Bully Pedex.
        </p>

        <div className="mt-5 flex gap-[19px]">
          <a
            href="#event-listings"
            className="flex h-16 w-[291px] items-center gap-3 rounded-[13px] bg-brand px-6 text-[21px] font-bold text-white shadow-[0_6px_14px_rgba(67,37,245,0.28)] transition-colors hover:bg-brand-hover"
          >
            <SearchIcon className="size-7" strokeWidth={2.5} />
            Explore Events
          </a>
          <Link
            href="/events/guidelines"
            className="flex h-16 w-[287px] items-center gap-3 rounded-[13px] border-[1.8px] border-[#6a4cf6] bg-white px-5 text-[20.5px] font-bold text-brand transition-colors hover:bg-lavender-soft"
          >
            <InfoIcon className="size-8 text-[#6500b8]" strokeWidth={2.2} />
            Event Guidelines
          </Link>
        </div>
      </div>

      {/* Benefits */}
      <div className="relative mt-[49px] grid grid-cols-3">
        {BENEFITS.map((b, i) => (
          <div
            key={b.title}
            className={
              i > 0
                ? "flex items-center gap-4 border-l border-[#c7bfd4] pl-[13px]"
                : "flex items-center gap-4 pr-3"
            }
          >
            <b.icon
              className="mx-2 size-[60px] shrink-0 text-[#6500b8]"
              strokeWidth={1.6}
            />
            <div className="min-w-0">
              <p className="text-[21.5px] font-bold text-[#0b0c11]">
                {b.title}
              </p>
              <p className="mt-1.5 text-[14.5px] font-medium text-[#595969]">
                {b.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Search + scope */}
      <div className="relative mt-8 flex gap-[23px]">
        <label className="flex h-[62px] min-w-0 flex-1 items-center gap-4 rounded-[15px] border-[1.3px] border-[#d4d6e0] bg-white px-[18px] focus-within:border-brand">
          <SearchIcon
            className="size-6 shrink-0 text-[#292b33]"
            strokeWidth={2.2}
          />
          <span className="sr-only">Search events</span>
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search events by name, location, or date..."
            className="h-full min-w-0 flex-1 bg-transparent text-base font-medium text-ink outline-none placeholder:text-[#595969]"
          />
        </label>
        <ScopeSelect
          scope={scope}
          onScopeChange={onScopeChange}
          className="h-[62px]! w-[299px] rounded-[14px] border-[1.3px] border-[#d4d6e0] bg-white px-[19px] text-lg font-semibold text-[#0b0c11] shadow-none [&_svg]:size-5 [&_svg]:text-[#20212a] [&_svg]:opacity-100"
        />
      </div>

      {/* Promotion policy */}
      <div className="relative mt-[33px] flex min-h-[116px] gap-6 rounded-[18px] bg-[#f6efff] px-[34px] py-6">
        <InfoIcon
          className="mt-1 size-[41px] shrink-0 text-[#6500b8]"
          strokeWidth={2}
        />
        <p className="text-[16.5px] leading-[27px] font-medium text-[#0b0c11]">
          Promotion Policy: Bully Pedex promotes independently organized bully
          shows, meetups and events.
          <br /> Organizers manage registrations and fees.
          Other-registry-sponsored events are ineligible; listings require
          approval.
        </p>
      </div>
    </section>
  );
}

const COMPACT_BENEFITS = [
  { title: "Independent Events", description: "Third-party community shows" },
  { title: "Grow Your Network", description: "Meet breeders and owners" },
  { title: "Promoted, Not Hosted", description: "Organizers run the event" },
];

/** 1024 / 768 layout (Figma responsive frames: Events discovery 1024 · 768). */
function CompactHero({ query, onQueryChange, scope, onScopeChange }: Props) {
  return (
    <section>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_458px] lg:gap-6">
        <div className="pt-0.5">
          <p className="text-sm font-bold text-brand">BULLY PEDEX EVENTS</p>
          <h1 className="mt-3 text-[34px] leading-tight font-bold text-[#11121a] sm:text-[42px]">
            Community Events
          </h1>
          <p className="mt-6 max-w-[690px] text-base leading-[25px] text-[#646474] lg:max-w-[390px]">
            <span className="hidden lg:inline">
              Discover independent bully shows and community meetups. Organizers
              host, Bully Pedex promotes.
            </span>
            <span className="lg:hidden">
              Find independent bully shows and community gatherings promoted by
              Bully Pedex. Organizers manage attendance and tickets.
            </span>
          </p>
          <div className="mt-[35px] flex flex-wrap gap-[15px] lg:mt-[42px]">
            <a
              href="#event-listings"
              className="flex h-12 w-[188px] items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:w-[203px] lg:w-[188px]"
            >
              Explore Events
            </a>
            <Link
              href="/events/guidelines"
              className="flex h-12 w-[217px] items-center justify-center rounded-lg border border-[#d6d8e1] bg-white text-sm font-semibold text-brand transition-colors hover:bg-lavender-soft sm:w-[238px] lg:w-[217px]"
            >
              Promotion Guidelines
            </Link>
          </div>
        </div>
        <div className="relative h-[223px] overflow-hidden rounded-[10px] lg:mt-[-12px] lg:h-[255px] lg:rounded-none lg:rounded-tr-[10px]">
          <Image
            src={EVENTS_HERO_IMAGE}
            alt="Bully Pedex community event"
            fill
            priority
            sizes="(min-width: 1024px) 458px, 100vw"
            className="object-cover object-right"
          />
          <div className="absolute inset-x-0 bottom-0 hidden h-10 bg-linear-to-t from-white to-transparent lg:block" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-1.5 lg:mt-8">
        {COMPACT_BENEFITS.map((b) => (
          <div
            key={b.title}
            className="min-h-[89px] rounded-lg border border-[#d6d8e1] bg-white px-2.5 py-[18px]"
          >
            <p className="text-[15px] font-semibold text-[#11121a]">
              {b.title}
            </p>
            <p className="mt-2.5 text-[13px] text-[#646474]">{b.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex h-[50px] items-center gap-3 rounded-[10px] border border-[#d6d8e1] bg-white pr-2 pl-4 focus-within:border-brand lg:mt-6">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Search events</span>
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search by event name, location or date…"
            className="h-full w-full bg-transparent text-sm text-ink outline-none placeholder:text-[#646474]"
          />
        </label>
        <ScopeSelect
          scope={scope}
          onScopeChange={onScopeChange}
          className="h-9! w-auto gap-3 border-0 bg-transparent px-3 text-sm font-semibold text-brand shadow-none [&_svg]:size-3 [&_svg]:text-brand [&_svg]:opacity-100"
        />
      </div>

      <div className="mt-5 rounded-[10px] bg-lavender px-3.5 py-3 lg:mt-[19px]">
        <p className="text-sm font-bold text-brand">Event Promotion Policy</p>
        <p className="mt-2 text-[12.5px] leading-[18px] text-ink">
          Bully Pedex promotes approved independently organized events.
          Organizers manage tickets and fees; other-registry-sponsored events
          are ineligible.
        </p>
      </div>
    </section>
  );
}
