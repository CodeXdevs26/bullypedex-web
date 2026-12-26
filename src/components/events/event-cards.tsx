"use client";

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BookmarkIcon,
  MapPinIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { compactCopy, type EventItem } from "@/lib/mock/events";
import { cn } from "@/lib/utils";

type SaveProps = { saved?: boolean; onToggleSave?: () => void };

function SaveButton({
  saved,
  onToggleSave,
  className,
}: SaveProps & { className?: string }) {
  if (!onToggleSave) return null;
  return (
    <button
      type="button"
      onClick={onToggleSave}
      aria-pressed={saved}
      aria-label={saved ? "Remove from saved events" : "Save event"}
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-xl bg-[#f2f3ff] text-brand transition-colors hover:bg-lavender",
        className,
      )}
    >
      <BookmarkIcon className={cn("size-4", saved && "fill-brand")} />
    </button>
  );
}

/** Large horizontal marketing card used in the "Upcoming Events" list (Figma: Featured Event Marketing Card). */
export function FeaturedEventCard({ event }: { event: EventItem }) {
  return (
    <>
      <div className="hidden xl:block">
        <DesktopFeaturedCard event={event} />
      </div>
      <div className="xl:hidden">
        <CompactFeaturedCard event={event} />
      </div>
    </>
  );
}

function DesktopFeaturedCard({ event }: { event: EventItem }) {
  return (
    <article className="card-lift grid grid-cols-[minmax(0,376px)_minmax(0,1fr)] gap-6 rounded-2xl border border-[#d9dee8] bg-white p-[15px]">
      <div className="flex flex-col gap-[15px]">
        <div className="relative aspect-[376/333] overflow-hidden rounded-xl">
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="376px"
            className="object-cover"
          />
          <span className="absolute top-[13px] left-[14px] w-[190px] rounded-[9px] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#178252]">
            ● &nbsp;{event.badge}
          </span>
        </div>
        <p className="rounded-xl bg-lavender px-[13px] py-[11px] text-[12.1px] leading-[19px] font-medium text-brand">
          Featured marketing preview only. Verify organizer details and official
          event link before publication.
        </p>
      </div>

      <div className="flex min-w-0 flex-col pt-[3px] pr-4">
        <span className="w-fit min-w-[118px] rounded-[9px] bg-lavender px-[11px] py-[5px] text-[11.1px] font-bold text-brand uppercase">
          {event.category}
        </span>
        <h3 className="mt-2.5 text-[27px] font-bold text-ink">{event.title}</h3>
        <p className="mt-3 text-[13.8px] font-medium text-ink-muted">
          {event.organizerLine}
        </p>
        <p className="mt-4 text-[14.1px] leading-[23px] text-ink">
          {event.overview}
        </p>

        <div className="mt-auto grid grid-cols-2 gap-[14px] pt-5">
          <InfoField label="DATE & TIME" value={event.dateLabel} />
          <InfoField label="VENUE / LOCATION" value={event.venue} />
        </div>

        <p className="mt-4 text-[11.7px] font-bold text-brand">
          WHAT TO EXPECT
        </p>
        <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[12.5px] font-medium text-ink">
          {event.expectations.map((x, i) => (
            <span key={x} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden>•</span>}
              {x}
            </span>
          ))}
        </p>

        <div className="mt-5 flex items-center gap-[21px]">
          <Link
            href={`/events/${event.id}`}
            className="flex h-[49px] w-[245px] shrink-0 items-center justify-center gap-2 rounded-[9px] bg-brand px-6 text-sm font-bold text-white transition-colors hover:bg-brand-hover"
          >
            View Event Details <ArrowRightIcon className="size-4" />
          </Link>
          <p className="text-[11.3px] leading-[19px] text-ink-muted">
            Registration and tickets managed by organizer.
            <br />
            Demo listing · Not a published event.
          </p>
        </div>
      </div>
    </article>
  );
}

/** 1024 / 768 event card (Figma responsive "Events discovery"). */
function CompactFeaturedCard({ event }: { event: EventItem }) {
  const c = compactCopy(event);
  return (
    <article className="card-lift grid gap-5 rounded-xl border border-[#d6d8e1] bg-white p-[11px] sm:grid-cols-[281px_minmax(0,1fr)]">
      <div className="flex flex-col gap-[17px]">
        <div className="relative h-[289px] overflow-hidden rounded-lg">
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="281px"
            className="object-cover"
          />
          <span className="absolute top-3 left-3 w-[155px] rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#178252]">
            ● {c.badge}
          </span>
        </div>
        <p className="min-h-[82px] rounded-lg bg-lavender px-3 py-3 text-[13px] leading-[19px] text-brand">
          {c.cardNote}
        </p>
      </div>
      <div className="flex min-w-0 flex-col pt-[11px] pr-[2px]">
        <p className="text-[11px] font-bold text-brand">{c.categoryLine}</p>
        <h3 className="mt-3.5 text-[22px] font-bold text-ink">{event.title}</h3>
        <p className="mt-4 text-[13.5px] text-[#646474]">{c.organizerLine}</p>
        <p className="mt-3 text-sm leading-[21px] text-ink">{c.overview}</p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-auto sm:pt-6">
          <InfoField label="DATE & TIME" value={event.dateLabel} />
          <InfoField label="VENUE / LOCATION" value={event.venue} />
        </div>
        <p className="mt-3.5 text-[12.5px] text-ink">
          {c.expectations.join("  •  ")}
        </p>
        <Link
          href={`/events/${event.id}`}
          className="mt-9 flex h-12 items-center justify-center gap-1.5 rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          View Event Details <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </article>
  );
}

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-lavender px-[13px] py-2">
      <p className="text-[10.6px] font-bold text-ink-muted">{label}</p>
      <p className="mt-1 text-[13px] font-semibold text-ink">{value}</p>
    </div>
  );
}

type CompactProps = {
  href: string;
  image: string;
  title: string;
  subtitle: string;
  chip: string;
  chipTone?: "success" | "warning" | "brand";
  location: string;
  actionLabel: string;
  /** "arrow" → (View Event), "external" ↗ (View Request Status) */
  actionIcon?: "arrow" | "external";
} & SaveProps;

const CHIP_DOT = {
  success: "bg-[#006c49]",
  warning: "bg-warning",
  brand: "bg-brand",
};

/** Vertical card used in "My Promotions" and "Saved Events" (Figma: Background+Shadow card). */
export function CompactEventCard({
  href,
  image,
  title,
  subtitle,
  chip,
  chipTone = "success",
  location,
  actionLabel,
  actionIcon = "external",
  saved,
  onToggleSave,
}: CompactProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[#dddddd]/50 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
      <div className="relative h-48 bg-[#eaedff]">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 943px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/10 to-black/50" />
        <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] leading-4 font-bold tracking-[0.3px] text-ink shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur">
          <span className={cn("size-2 rounded-full", CHIP_DOT[chipTone])} />
          {chip}
        </span>
        <span className="absolute bottom-3 left-3 flex items-center gap-1 text-xs text-white/95">
          <MapPinIcon className="size-3" />
          {location}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-xl leading-[25px] font-bold text-ink">{title}</h3>
        <p className="mt-1 text-xs leading-[18px] font-semibold text-ink">
          {subtitle}
        </p>
        <div className="mt-3 flex items-center gap-2.5 py-1">
          <Link
            href={href}
            className="flex h-[42px] flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-4 text-[13px] font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-brand-hover"
          >
            {actionLabel}
            {actionIcon === "arrow" ? (
              <ArrowRightIcon className="size-3.5" />
            ) : (
              <ArrowUpRightIcon className="size-3.5" />
            )}
          </Link>
          <SaveButton saved={saved} onToggleSave={onToggleSave} />
        </div>
      </div>
    </article>
  );
}
