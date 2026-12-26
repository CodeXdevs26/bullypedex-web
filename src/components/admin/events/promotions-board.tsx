"use client";

import { PlusIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

import {
  EmptyRow,
  SearchField,
  TablePager,
  usePaged,
} from "@/components/admin/marketplace/kit";
import {
  type Promotion,
  QUEUE_STATUSES,
  STATUS_TABLE_LABEL,
} from "@/lib/mock/admin-events";
import { cn } from "@/lib/utils";

import { usePromotions } from "./store";

type Mode = "listings" | "queue";

const COPY: Record<Mode, { subtitle: string; section: string }> = {
  listings: {
    subtitle: "Manage externally organized events promoted by Bully Pedex.",
    section: "Promoted Event Listings",
  },
  queue: {
    subtitle:
      "Review organizer submissions before any promotional listing is published.",
    section: "Promotion Requests",
  },
};

export function PromotionsBoard({ mode }: { mode: Mode }) {
  const promotions = usePromotions();
  const [query, setQuery] = React.useState("");

  const base =
    mode === "queue"
      ? promotions.filter((p) => QUEUE_STATUSES.includes(p.status))
      : promotions;
  const q = query.trim().toLowerCase();
  const filtered = q
    ? base.filter((p) =>
        `${p.title} ${p.organizer} ${p.category}`.toLowerCase().includes(q),
      )
    : base;
  const paged = usePaged(filtered, 6);

  const count = (s: Promotion["status"]) =>
    promotions.filter((p) => p.status === s).length;

  return (
    <div className="@container mx-auto max-w-[1121px]">
      <h1 className="text-2xl font-bold text-ink">
        Event Promotion Management
      </h1>
      <p className="mt-1.5 text-sm text-ink-muted">{COPY[mode].subtitle}</p>

      {/* Labels shorten in the 1024 / 768 designs; the layout follows the content width (container queries). */}
      <div className="mt-6 grid gap-3.5 @xl:grid-cols-3 @5xl:gap-[34px]">
        <Metric
          label="Promoted listings"
          value={count("Published")}
          detail="Live on the public events page"
        />
        <Metric
          label="Pending requests"
          short="Pending review"
          value={count("Pending Review")}
          detail="Awaiting a review decision"
        />
        <Metric
          label="Scheduled promotions"
          short="Scheduled"
          value={count("Scheduled")}
          detail="Publishing requires approval"
        />
      </div>

      <h2 className="mt-8 hidden text-xl font-semibold text-ink @5xl:block">
        {COPY[mode].section}
      </h2>
      <div className="mt-9 flex flex-wrap items-center gap-3 @5xl:mt-4 @5xl:flex-nowrap @5xl:justify-between">
        <div className="flex w-full gap-3 @xl:w-auto @5xl:gap-3.5">
          <TabLink
            href="/admin/events"
            active={mode === "listings"}
            className="@xl:w-[157px] @5xl:w-[178px]"
          >
            Event Listings
          </TabLink>
          <TabLink
            href="/admin/events/queue"
            active={mode === "queue"}
            className="@xl:w-[152px] @5xl:w-[156px]"
          >
            Review Queue
          </TabLink>
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-3 @5xl:flex-none @5xl:gap-5">
          <SearchField
            value={query}
            onChange={(v) => {
              setQuery(v);
              paged.setPage(1);
            }}
            placeholder="Search event or organizer…"
            className="h-[43px] w-full @3xl:flex-1 @5xl:h-[39px] @5xl:w-[285px] @5xl:flex-none"
          />
          <Link
            href="/admin/events/new"
            className={cn(
              addCls,
              "hidden w-[192px] shrink-0 @3xl:inline-flex @5xl:w-[203px]",
            )}
          >
            <PlusIcon className="size-4" /> Add Promotion
          </Link>
        </div>
      </div>

      <section className="mt-12 flex flex-col rounded-xl border border-[#e8e6f0] bg-white p-3.5 @5xl:mt-7 @5xl:min-h-[562px] @5xl:p-5">
        <p className="text-xs font-semibold tracking-wide text-brand uppercase">
          Illustrative records · not live event inventory
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-separate border-spacing-0 text-left">
            <thead>
              <tr className="text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
                {["Event", "Organizer", "Type", "Date", "Status", "Action"].map(
                  (h, i, arr) => (
                    <th
                      key={h}
                      className={cn(
                        "bg-[#f6f1ff] px-2.5 py-3 font-semibold @5xl:px-3.5 @5xl:py-2.5",
                        i === 0 && "rounded-l-lg",
                        i === arr.length - 1 && "rounded-r-lg",
                        WIDE_ONLY.has(h) && "hidden @5xl:table-cell",
                      )}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {paged.rows.length === 0 ? (
                <EmptyRow colSpan={6}>No promotions match “{query}”.</EmptyRow>
              ) : (
                paged.rows.map((p) => <PromotionRow key={p.id} p={p} />)
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-auto border-b border-[#eef0f4] pt-4 pb-3 text-xs text-ink-muted">
          Bully Pedex reviews promotional materials only. The external organizer
          is responsible for the event, registrations, tickets and fees.
        </p>
        {paged.pages > 1 ? <TablePager {...paged} sizes={[6, 12, 24]} /> : null}
      </section>

      <p className="mt-4 rounded-lg bg-[#f6f1ff] px-3.5 py-2 text-xs text-ink-muted">
        Prototype records only • approval and publication actions require
        backend authorization and audit logging.
      </p>
      <Link
        href="/admin/events/new"
        className={cn(addCls, "mt-5 flex h-11 w-full text-sm @3xl:hidden")}
      >
        <PlusIcon className="size-4" /> Add Promotion
      </Link>
    </div>
  );
}

const WIDE_ONLY = new Set(["Type", "Date"]);
const TD = "border-b border-[#eef0f4] px-2.5 py-6 align-top @5xl:px-3.5";

const addCls =
  "items-center justify-center gap-1 rounded-lg bg-brand px-6 text-[13px] font-semibold text-white hover:bg-brand-hover h-[43px] @5xl:h-[39px]";

function Metric({
  label,
  short,
  value,
  detail,
}: {
  label: string;
  short?: string;
  value: number;
  detail: string;
}) {
  return (
    <div className="flex min-h-[98px] flex-col justify-between rounded-xl border border-[#e4e2ec] bg-white px-3 py-5 @5xl:min-h-[116px] @5xl:px-[18px]">
      <p className="text-[11px] font-medium tracking-wide text-ink-muted uppercase">
        <span className={cn(short && "hidden @5xl:inline")}>{label}</span>
        {short ? <span className="@5xl:hidden">{short}</span> : null}
      </p>
      <div className="flex items-center gap-5">
        <span className="text-[34px] leading-none font-semibold text-ink">
          {value}
        </span>
        <span className="text-xs text-ink-muted">{detail}</span>
      </div>
    </div>
  );
}

function TabLink({
  href,
  active,
  children,
  className,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex h-[43px] flex-1 items-center justify-center rounded-lg border px-3 text-[13px] font-semibold transition-colors @xl:flex-none @5xl:h-9 @5xl:justify-start @5xl:rounded-md @5xl:font-medium",
        active
          ? "border-brand bg-brand text-white"
          : "border-[#e4e2ec] bg-white text-brand hover:bg-lavender-soft @5xl:text-ink-muted @5xl:hover:bg-white @5xl:hover:text-ink",
        className,
      )}
    >
      {children}
    </Link>
  );
}

function PromotionRow({ p }: { p: Promotion }) {
  const review =
    p.status === "Pending Review" || p.status === "Changes Requested";
  const href = `/admin/events/${p.id}`;
  return (
    <tr className="group text-[13px] hover:bg-[#fcfbff]">
      <td className={TD}>
        <Link
          href={href}
          className="text-sm font-semibold text-ink group-hover:text-brand"
        >
          {p.title}
        </Link>
      </td>
      <td className={cn(TD, "text-ink-muted")}>{p.organizer}</td>
      <td className={cn(TD, "hidden text-ink @5xl:table-cell")}>
        {p.category}
      </td>
      <td className={cn(TD, "hidden text-ink-muted @5xl:table-cell")}>
        {p.date ? p.date.split(" · ")[0] : "Date TBA"}
      </td>
      <td
        className={cn(
          TD,
          "font-medium",
          p.status === "Rejected" ? "text-danger" : "text-brand",
        )}
      >
        {STATUS_TABLE_LABEL[p.status]}
      </td>
      <td className={TD}>
        <Link href={href} className="font-semibold text-brand hover:underline">
          {review ? "Review ›" : "View ›"}
        </Link>
      </td>
    </tr>
  );
}
