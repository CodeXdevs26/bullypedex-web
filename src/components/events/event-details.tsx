"use client";

import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type React from "react";
import { toast } from "sonner";
import { compactCopy, type EventItem } from "@/lib/mock/events";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { useSavedEvents } from "./events-store";

function Card({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border-[1.1px] border-[#e1e2ea] bg-white p-5",
        className,
      )}
    >
      <h2 className="text-[19px] font-bold text-[#101828]">{title}</h2>
      {children}
    </section>
  );
}

export function BackLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-[#f3f4f6] p-6 px-0 sm:px-6">
      <Link
        href={href}
        className="flex w-fit items-center gap-2 text-sm leading-5 font-medium text-brand hover:underline"
      >
        <ArrowLeftIcon className="size-3.5" />
        {children}
      </Link>
    </div>
  );
}

function useSaveEvent(event: EventItem) {
  const router = useRouter();
  const { user } = useSession();
  const { isSaved, toggle } = useSavedEvents();
  const saved = !!user && isSaved(event.id);

  const onSave = () => {
    if (!user) {
      toast("Sign in to save events", {
        action: {
          label: "Sign in",
          onClick: () =>
            router.push(
              `/auth/signin?next=${encodeURIComponent(window.location.pathname)}`,
            ),
        },
      });
      return;
    }
    const now = toggle(event.id);
    toast.success(
      now
        ? "Event saved — find it under Saved Events"
        : "Removed from saved events",
    );
  };
  return { saved, onSave };
}

/**
 * Marketing event detail page (Figma 44403:22680 public · 43664:5749 / 44402:6363 signed-in)
 * with the compact 1024/768 responsive layout below 1280px.
 */
export function EventDetails({ event }: { event: EventItem }) {
  const { saved, onSave } = useSaveEvent(event);
  return (
    <>
      <div className="hidden xl:block">
        <DesktopDetails event={event} saved={saved} onSave={onSave} />
      </div>
      <div className="xl:hidden">
        <CompactDetails event={event} saved={saved} onSave={onSave} />
      </div>
    </>
  );
}

type VariantProps = { event: EventItem; saved: boolean; onSave: () => void };

function DesktopDetails({ event, saved, onSave }: VariantProps) {
  return (
    <main className="container-site pt-[142px] pb-[62px] font-jakarta">
      <BackLink href="/events">Back to Event List</BackLink>

      {/* Hero */}
      <div className="relative mt-[15px] h-[350px] overflow-hidden rounded-[18px]">
        <Image
          src={event.image}
          alt={event.title}
          fill
          priority
          sizes="1264px"
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 flex min-h-[145px] flex-col justify-end gap-2 bg-[#0d0a1a]/66 px-[23px] py-4">
          <p className="text-[15px] font-bold text-[#e5deff] uppercase">
            {event.badge} · ORGANIZER DETAILS PENDING
          </p>
          <h1 className="text-[33px] leading-[49px] font-bold text-white">
            {event.title}
          </h1>
          <p className="text-[13.5px] font-medium text-white">
            Third-party event · Promoted on Bully Pedex
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 flex flex-wrap items-center gap-3.5">
        <button
          type="button"
          onClick={onSave}
          aria-pressed={saved}
          className={cn(
            "flex h-[42px] w-[110px] items-center justify-center rounded-[10px] border-[1.5px] border-[#6a4cf6] text-sm font-bold transition-colors",
            saved
              ? "bg-brand text-white"
              : "bg-white text-brand hover:bg-lavender-soft",
          )}
        >
          {saved ? "Saved" : "Save"}
        </button>
        <Link
          href={`/events/${event.id}/share`}
          scroll={false}
          className="flex h-[42px] w-[160px] items-center justify-center rounded-[10px] border-[1.5px] border-[#6a4cf6] bg-white text-sm font-bold text-brand transition-colors hover:bg-lavender-soft"
        >
          Share Event
        </Link>
        <p className="ml-auto pr-1 text-[13.3px] font-medium text-[#6e7382]">
          {event.statusNote}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-[minmax(0,812fr)_minmax(0,428fr)] gap-6">
        <div className="space-y-[18px]">
          <Card title="About This Event">
            <p className="mt-4 text-[15.4px] leading-[25px] text-[#6e7382]">
              {event.about}
            </p>
          </Card>

          <Card title="Why Attend? · Advantages">
            <div className="mt-4 grid grid-cols-3 gap-[15px]">
              {event.advantages.map((a) => (
                <div
                  key={a.title}
                  className="min-h-[121px] rounded-xl bg-[#f8f7fc] p-[15px] pt-[11px]"
                >
                  <p className="flex items-start gap-2 text-[14.2px] leading-5 font-bold text-[#101828]">
                    <span className="mt-[5px] size-[9px] shrink-0 rounded-full bg-brand" />
                    {a.title}
                  </p>
                  <p className="mt-5 text-[12.8px] leading-[15px] text-[#6e7382]">
                    {a.description}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Activities & Highlights" className="pb-4">
            <ul className="mt-3 -mx-0.5 space-y-1.5">
              {event.activities.map((a, i) => (
                <li
                  key={a.title}
                  className={cn(
                    "flex items-center rounded-[10px] px-3 py-3",
                    i % 2 === 0 && "bg-[#f8f7fc]",
                  )}
                >
                  <span className="flex w-[208px] items-center gap-2 text-[14.2px] font-bold text-[#101828]">
                    <span className="size-2 shrink-0 rounded-full bg-brand" />
                    {a.title}
                  </span>
                  <span className="text-[13.2px] text-[#6e7382]">
                    {a.detail}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[11.7px] text-[#6e7382]">
              Illustrative activities · Final offerings depend on the organizer.
            </p>
          </Card>

          <Card title="Example Program & Schedule" className="pb-4">
            <ol className="mt-3 space-y-1.5">
              {event.program.map((p, i) => (
                <li
                  key={p.activity}
                  className={cn(
                    "flex items-center gap-3 rounded-[9px] px-3.5 py-2.5",
                    i % 2 === 0 && "bg-[#f8f7fc]",
                  )}
                >
                  <span className="w-6 text-sm font-bold text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-[13.5px] font-semibold text-[#101828]">
                    {p.activity}
                  </span>
                  <span className="text-right text-[13px] font-medium text-[#6e7382]">
                    {p.status}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-2 text-[11.7px] text-[#6e7382]">
              Exact session times and the full schedule are pending organizer
              confirmation.
            </p>
          </Card>
        </div>

        <div className="flex flex-col gap-[18px]">
          <Card title="Event Information">
            <div className="mt-2.5 border-t border-[#e1e2ea] pt-4">
              <dl className="space-y-4">
                <InfoRow
                  label="DATE"
                  value={event.date ? event.dateLabel : "To be announced"}
                  strong
                />
                <InfoRow label="TIME" value={event.timeLabel} />
                <InfoRow label="VENUE" value={event.location} />
                <InfoRow label="EVENT TYPE" value={event.eventType} small />
              </dl>
            </div>
          </Card>

          <Card title="Organizer Information">
            <p className="mt-3 text-base font-semibold text-[#101828]">
              {event.organizer.name}
            </p>
            <p className="mt-5 text-[14.2px] leading-[23px] text-[#6e7382]">
              {event.organizer.description}
            </p>
            <p className="mt-5 rounded-[9px] bg-[#f4effe] px-[13px] py-[7px] text-[12.8px] font-semibold text-brand">
              {event.organizer.websiteStatus}
            </p>
          </Card>

          <Card title="Venue & Directions" className="flex-1">
            <p className="mt-4 text-[17px] font-bold text-[#101828]">
              {event.venueInfo.headline}
            </p>
            <p className="mt-4 text-[14.1px] leading-[22px] text-[#6e7382]">
              {event.venueInfo.description}
            </p>
            <p className="mt-6 text-[13px] font-medium text-brand">
              {event.venueInfo.mapStatus}
            </p>
          </Card>
        </div>
      </div>

      <Card
        title="Event Gallery · Sample Photos"
        className="mt-[21px] pt-[13px] pb-3"
      >
        <div className="mt-2 grid grid-cols-3 gap-[23px]">
          {event.gallery.map((src, i) => (
            <div
              key={src}
              className="relative h-[150px] overflow-hidden rounded-xl"
            >
              <Image
                src={src}
                alt={`${event.title} sample photo ${i + 1}`}
                fill
                sizes="391px"
                className="object-cover"
              />
            </div>
          ))}
          <div className="flex h-[150px] flex-col justify-center rounded-xl border-[1.2px] border-[#e1e2ea] bg-[#f8f7fc] px-[42px]">
            <p className="text-[17px] font-bold text-[#6e7382]">
              More photos coming soon
            </p>
            <p className="mt-2 text-[13px] font-medium text-[#6e7382]">
              Organizer-uploaded gallery pending
            </p>
          </div>
        </div>
        <p className="mt-3 text-[11.5px] text-[#6e7382]">
          Example visuals; actual photos should be supplied and approved by the
          event organizer.
        </p>
      </Card>
      <p className="mt-2 text-center text-[12.8px] font-medium text-[#6e7382]">
        Bully Pedex is an event discovery and promotional platform.
        Registration, ticketing, and event management are handled directly by
        the external organizer.
      </p>
    </main>
  );
}

function CompactCard({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "rounded-[10px] border border-[#d6d8e1] bg-white px-3 pt-4 pb-3 sm:px-[11px]",
        className,
      )}
    >
      <h2 className="text-lg font-bold text-ink">{title}</h2>
      {children}
    </section>
  );
}

/** 1024 / 768 layout (Figma responsive "Event details"). */
function CompactDetails({ event, saved, onSave }: VariantProps) {
  const c = compactCopy(event);

  const about = (
    <CompactCard
      title="About This Event"
      className="min-h-[146px] lg:min-h-[175px]"
    >
      <p className="mt-4 text-[13.5px] leading-[22px] text-[#646474]">
        {c.about}
      </p>
    </CompactCard>
  );
  const advantages = (
    <CompactCard title="Why Attend? · Advantages" className="pb-[18px]">
      <div className="mt-4 grid gap-1.5 lg:grid-cols-3 lg:gap-[13px]">
        {c.advantages.map((a) => (
          <div
            key={a.title}
            className="flex items-center rounded-lg bg-lavender px-2.5 py-2.5 lg:block lg:min-h-[107px] lg:pt-3"
          >
            <p className="w-[220px] shrink-0 text-[13px] font-semibold text-ink lg:w-auto">
              {a.title}
            </p>
            <p className="text-xs leading-[19px] text-[#646474] lg:mt-[18px]">
              {a.description}
            </p>
          </div>
        ))}
      </div>
    </CompactCard>
  );
  const activities = (
    <CompactCard title="Activities & Highlights" className="pb-1.5">
      <ul className="mt-4 space-y-1.5">
        {c.activities.map((a, i) => (
          <li
            key={a}
            className={cn(
              "rounded-lg px-2.5 py-2 text-[13px] text-ink",
              i % 2 === 0 && "bg-lavender",
            )}
          >
            {a}
          </li>
        ))}
      </ul>
      <p className="mt-1 text-[11px] text-[#646474]">{c.activitiesNote}</p>
    </CompactCard>
  );
  const program = (
    <CompactCard title="Example Program & Schedule" className="pb-[18px]">
      <ol className="mt-4 space-y-1.5">
        {c.program.map((p, i) => (
          <li
            key={p.activity}
            className={cn(
              "flex items-center gap-4 rounded-lg px-2.5 py-2 text-xs",
              i % 2 === 0 && "bg-lavender",
            )}
          >
            <span className="font-bold text-brand">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex-1 text-ink">{p.activity}</span>
            <span className="text-[11px] text-[#646474]">{p.status}</span>
          </li>
        ))}
      </ol>
    </CompactCard>
  );
  const info = (
    <CompactCard title="Event Information" className="pb-5">
      <dl className="mt-3 space-y-0.5 lg:space-y-4">
        {[
          ["DATE", event.date ? event.dateLabel : "To be announced"],
          ["TIME", event.timeLabel],
          ["VENUE", event.location],
          ["EVENT TYPE", c.eventType],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-[10px] font-bold text-[#646474]">{label}</dt>
            <dd className="mt-0.5 text-[13px] font-semibold text-ink lg:mt-1">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </CompactCard>
  );
  const organizer = (
    <CompactCard title="Organizer Information" className="pb-5">
      <p className="mt-4 text-[13px] font-semibold text-ink">
        {c.organizerName}
      </p>
      <p className="mt-9 text-[12.5px] leading-5 text-[#646474] lg:mt-10">
        {c.organizerDescription}
      </p>
      <p className="mt-9 text-[11px] font-semibold text-brand lg:mt-[39px]">
        {c.websiteStatus}
      </p>
    </CompactCard>
  );
  const venue = (
    <CompactCard title="Venue & Directions" className="pb-10 lg:flex-1">
      <p className="mt-4 text-[13px] font-semibold text-ink">
        {event.venueInfo.headline}
      </p>
      <p className="mt-6 text-[12.5px] leading-5 text-[#646474]">
        {c.venueDescription}
      </p>
    </CompactCard>
  );

  return (
    <main className="container-site pt-24 pb-16 md:pt-[110px] lg:px-9 lg:pb-[70px]">
      <Link
        href="/events"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
      >
        <ArrowLeftIcon className="size-3.5" />
        Back to Events
      </Link>

      <div className="relative mt-[13px] h-[290px] overflow-hidden rounded-[10px] border border-[#d6d8e1] lg:mt-3 lg:h-[354px]">
        <Image
          src={event.image}
          alt={event.title}
          fill
          priority
          sizes="(min-width: 1024px) 952px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 flex min-h-[100px] flex-col justify-center rounded-[10px] border-t border-white/10 bg-[#1e1433]/88 px-[14px] py-2.5">
          <p className="text-[11px] font-bold text-white uppercase">
            {event.badge} · ORGANIZER DETAILS PENDING
          </p>
          <h1 className="mt-1.5 text-[26px] leading-tight font-bold text-white">
            {event.title}
          </h1>
          <p className="mt-1 text-[11px] text-white">{c.heroSubtitle}</p>
        </div>
      </div>

      <div className="mt-[17px] flex gap-4 lg:mt-[22px]">
        <button
          type="button"
          onClick={onSave}
          aria-pressed={saved}
          className={cn(
            "flex h-11 w-[160px] items-center justify-center rounded-[10px] border text-sm font-semibold transition-colors lg:w-[180px]",
            saved
              ? "border-brand bg-brand text-white"
              : "border-[#d6d8e1] bg-white text-brand hover:bg-lavender-soft",
          )}
        >
          {saved ? "Saved" : "Save Event"}
        </button>
        <Link
          href={`/events/${event.id}/share`}
          scroll={false}
          className="flex h-11 w-[173px] items-center justify-center rounded-[10px] border border-[#d6d8e1] bg-white text-sm font-semibold text-brand transition-colors hover:bg-lavender-soft lg:w-[195px]"
        >
          Share Event
        </Link>
      </div>

      {/* 1024: two columns · 768: single column */}
      <div className="mt-[17px] hidden grid-cols-[minmax(0,600fr)_minmax(0,327fr)] gap-6 lg:mt-6 lg:grid">
        <div className="space-y-[15px]">
          {about}
          {advantages}
          {activities}
          {program}
        </div>
        <div className="flex flex-col gap-[15px]">
          {info}
          {organizer}
          {venue}
        </div>
      </div>
      <div className="mt-[17px] space-y-[15px] lg:hidden">
        {about}
        {advantages}
        {activities}
        {program}
        {info}
        {organizer}
        {venue}
      </div>

      <CompactCard
        title={c.galleryTitle}
        className="mt-[15px] pb-2.5 lg:mt-[22px]"
      >
        <div className="mt-3.5 grid grid-cols-2 gap-[50px] lg:w-[615px] lg:gap-[60px]">
          {event.gallery.map((src, i) => (
            <div
              key={src}
              className="relative h-[90px] overflow-hidden rounded-lg sm:h-[122px]"
            >
              <Image
                src={src}
                alt={`${event.title} illustrative photo ${i + 1}`}
                fill
                sizes="300px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-[#646474]">{c.galleryNote}</p>
      </CompactCard>
      <p className="mt-[15px] min-h-[69px] rounded-[10px] bg-lavender px-[11px] py-3.5 text-[13px] leading-[19px] text-brand">
        {c.disclaimer}
      </p>
    </main>
  );
}

function InfoRow({
  label,
  value,
  strong,
  small,
}: {
  label: string;
  value: string;
  strong?: boolean;
  small?: boolean;
}) {
  return (
    <div>
      <dt className="text-[11.5px] font-bold text-[#6e7382]">{label}</dt>
      <dd
        className={cn(
          "mt-1 text-[#101828]",
          small
            ? "text-sm font-medium"
            : strong
              ? "text-base font-semibold"
              : "text-[15.5px] font-semibold",
        )}
      >
        {value}
      </dd>
    </div>
  );
}
