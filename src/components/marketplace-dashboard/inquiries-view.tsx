"use client";

import { History, Inbox, MessageSquare, Send } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";
import { formatMoney } from "@/lib/mock/core";
import type {
  Inquiry,
  InquiryDirection,
  InquiryStatus,
} from "@/lib/mock/marketplace-dashboard";
import { cn } from "@/lib/utils";
import { DASH } from "./shell";
import { useDashboard } from "./store";
import {
  DCard,
  EmptyState,
  FilterPill,
  LoadMoreButton,
  PageHeader,
  SearchField,
  Tag,
} from "./ui";

export const INQUIRY_STATUS_STYLE: Record<
  InquiryStatus,
  { label: string; cls: string }
> = {
  Pending: { label: "Pending Review", cls: "bg-amber-50 text-amber-800" },
  Accepted: { label: "Accepted", cls: "bg-emerald-50 text-emerald-800" },
  Rejected: { label: "Rejected", cls: "bg-red-50 text-red-800" },
  "Counter Offered": {
    label: "Counter Offered",
    cls: "bg-lavender text-indigo-700",
  },
};

export function InquiryStatusChip({ status }: { status: InquiryStatus }) {
  const s = INQUIRY_STATUS_STYLE[status];
  return (
    <span
      className={cn(
        "inline-flex h-[18px] items-center rounded px-2 text-[11px] leading-[14px] font-semibold",
        s.cls,
      )}
    >
      {s.label}
    </span>
  );
}

function offerFor(q: Inquiry): { label: string; amount: number; cls: string } {
  if (q.status === "Accepted")
    return {
      label: q.direction === "received" ? "Buyer Offer" : "Accepted Offer",
      amount: q.agreedPrice ?? q.offer,
      cls: q.direction === "received" ? "text-[#005338]" : "text-brand",
    };
  if (q.status === "Rejected")
    return {
      label: q.direction === "received" ? "Buyer Offer" : "My Offer",
      amount: q.offer,
      cls: "text-red-800",
    };
  if (q.status === "Counter Offered" && q.counter)
    return {
      label: q.counterBy === "me" ? "Your Counter" : "Counter Offer",
      amount: q.counter,
      cls: "text-brand",
    };
  return {
    label: q.direction === "received" ? "Buyer Offer" : "Your Offer",
    amount: q.offer,
    cls: "text-brand",
  };
}

function SecondaryBtn({
  href,
  onClick,
  icon,
  children,
}: {
  href?: string;
  onClick?: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  const cls =
    "inline-flex h-[34px] items-center gap-2 rounded-lg border border-slate-200 bg-[#f7f9fb] px-3.5 text-[13px] font-medium text-ink-muted hover:text-ink";
  if (href)
    return (
      <Link href={href} className={cls}>
        {icon}
        {children}
      </Link>
    );
  return (
    <button type="button" onClick={onClick} className={cls}>
      {icon}
      {children}
    </button>
  );
}

function PrimaryBtn({
  href,
  onClick,
  tone = "brand",
  children,
}: {
  href?: string;
  onClick?: () => void;
  tone?: "brand" | "green" | "muted";
  children: React.ReactNode;
}) {
  const cls = cn(
    "inline-flex h-[34px] items-center rounded-lg px-4 text-[13px] font-semibold",
    tone === "brand" && "bg-brand text-white hover:bg-brand-hover",
    tone === "green" && "bg-[#005338] text-white hover:bg-[#00402b]",
    tone === "muted" && "bg-[#eceef0] text-ink hover:bg-slate-200",
  );
  if (href)
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

function InquiryCard({ q }: { q: Inquiry }) {
  const { reopenInquiry } = useDashboard();
  const offer = offerFor(q);
  const detail = `${DASH}/inquiries/${q.id}`;
  const msgs = `${DASH}/messages?inquiry=${q.id}`;
  const chatIcon = <MessageSquare className="size-[15px]" />;

  let actions: React.ReactNode;
  if (q.status === "Pending")
    actions = (
      <>
        <SecondaryBtn href={msgs} icon={chatIcon}>
          Quick Chat
        </SecondaryBtn>
        <PrimaryBtn href={detail}>Review Offer</PrimaryBtn>
      </>
    );
  else if (q.status === "Accepted")
    actions = (
      <>
        <SecondaryBtn href={msgs} icon={chatIcon}>
          Message
        </SecondaryBtn>
        <PrimaryBtn
          href={detail}
          tone={q.direction === "received" ? "green" : "brand"}
        >
          View Agreement
        </PrimaryBtn>
      </>
    );
  else if (q.status === "Counter Offered")
    actions = (
      <>
        <SecondaryBtn href={msgs} icon={chatIcon}>
          Message
        </SecondaryBtn>
        <PrimaryBtn href={detail}>Review Counter</PrimaryBtn>
      </>
    );
  else if (q.direction === "received")
    actions = (
      <>
        <SecondaryBtn href={detail} icon={<History className="size-[15px]" />}>
          History
        </SecondaryBtn>
        <PrimaryBtn
          tone="muted"
          onClick={() => {
            reopenInquiry(q.id);
            toast.success(`Inquiry for ${q.listingName} re-opened`);
          }}
        >
          Re-open
        </PrimaryBtn>
      </>
    );
  else actions = <PrimaryBtn href={detail}>Send Revised Inquiry</PrimaryBtn>;

  return (
    <DCard className="space-y-4 p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:size-16">
            <Image
              src={q.photo}
              alt={q.listingName}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base leading-6 font-semibold text-ink">
                {q.listingName}
              </h3>
              <Tag
                tone={
                  q.tag === "PUPPY" && q.status === "Accepted"
                    ? "green"
                    : q.tag.includes("XL")
                      ? "slate"
                      : "brand"
                }
              >
                {q.tag}
              </Tag>
              <InquiryStatusChip status={q.status} />
            </div>
            <p className="mt-1 text-xs leading-4 text-ink-muted">
              {q.direction === "sent" ? "To" : "From"} {q.counterparty} •{" "}
              {q.counterpartyLocation}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-4 self-start rounded-lg bg-[#f7f9fb] px-4 py-2.5">
          <div>
            <p className="text-[11px] leading-[14px] font-semibold text-ink-muted uppercase">
              {offer.label}
            </p>
            <p className={cn("text-base leading-6 font-bold", offer.cls)}>
              {formatMoney(offer.amount)}
            </p>
          </div>
          <div className="border-l border-slate-200 pl-4">
            <p className="text-[11px] leading-[14px] font-semibold text-ink-muted uppercase">
              Listed Price
            </p>
            <p className="text-sm leading-5 font-medium text-ink-muted">
              {formatMoney(q.listedPrice)}
            </p>
          </div>
        </div>
      </div>
      <p
        className={cn(
          "rounded-lg px-4 py-2 text-sm leading-5",
          q.status === "Rejected"
            ? "bg-[#fff5f5] text-red-900"
            : "bg-[#f7f9fb] text-ink-muted",
        )}
      >
        {q.status === "Rejected" && q.statusNote ? q.statusNote : q.note}
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">{q.time}</p>
        <div className="flex flex-wrap gap-2">{actions}</div>
      </div>
    </DCard>
  );
}

type Filter = "All" | "Pending" | "Accepted" | "Rejected";
const PAGE = 4;

export function InquiriesView() {
  const { inquiries } = useDashboard();
  const [tab, setTab] = React.useState<InquiryDirection>("received");
  const [filter, setFilter] = React.useState<Filter>("All");
  const [query, setQuery] = React.useState("");
  const [shown, setShown] = React.useState(PAGE);

  const received = inquiries.filter((q) => q.direction === "received");
  const sent = inquiries.filter((q) => q.direction === "sent");
  const inTab = tab === "received" ? received : sent;
  const isPending = (q: Inquiry) =>
    q.status === "Pending" || q.status === "Counter Offered";
  const count = (f: Filter) =>
    f === "All"
      ? inTab.length
      : inTab.filter((q) => (f === "Pending" ? isPending(q) : q.status === f))
          .length;

  const qq = query.trim().toLowerCase();
  const list = inTab
    .filter(
      (q) =>
        filter === "All" ||
        (filter === "Pending" ? isPending(q) : q.status === filter),
    )
    .filter(
      (q) =>
        !qq ||
        [q.listingName, q.counterparty, q.dogMeta, q.note].some((v) =>
          v.toLowerCase().includes(qq),
        ),
    );

  const switchTab = (t: InquiryDirection) => {
    setTab(t);
    setFilter("All");
    setShown(PAGE);
  };

  const stats = [
    {
      label: "Total Inquiries",
      value: inquiries.length,
      note: "All time",
      noteCls: "text-ink-muted",
    },
    {
      label: "Received Offers",
      value: received.length,
      note: `${received.filter(isPending).length} pending review`,
      noteCls: "text-brand",
    },
    {
      label: "Sent Inquiries",
      value: sent.length,
      note: `${sent.filter(isPending).length} awaiting reply`,
      noteCls: "text-ink-muted",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        size="md"
        title="Inquiries Management"
        subtitle="Manage received buyer inquiries, breeding offers"
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <DCard key={s.label} className="p-6">
            <p className="text-[13px] leading-[18px] font-medium text-ink-muted">
              {s.label}
            </p>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="text-[30px] leading-9 font-bold text-ink">
                {s.value}
              </span>
              <span className={cn("text-xs", s.noteCls)}>{s.note}</span>
            </p>
          </DCard>
        ))}
      </div>

      <div
        role="tablist"
        aria-label="Inquiry direction"
        className="flex flex-wrap gap-2"
      >
        {(
          [
            {
              key: "received",
              label: "Buyer Inquiries / Received",
              icon: Inbox,
              n: received.length,
            },
            {
              key: "sent",
              label: "My Inquiries / Sent",
              icon: Send,
              n: sent.length,
            },
          ] as const
        ).map((t) => {
          const active = tab === t.key;
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => switchTab(t.key)}
              className={cn(
                "inline-flex h-[34px] items-center gap-2 rounded-lg px-3.5 text-[13px] font-medium",
                active
                  ? "bg-lavender text-brand"
                  : "text-ink-muted hover:bg-slate-50",
              )}
            >
              <Icon className="size-4" />
              {t.label}
              <span
                className={cn(
                  "rounded-full px-2 text-[11px] leading-[18px] font-semibold",
                  active
                    ? "bg-brand text-white"
                    : "bg-[#e6e8ea] text-ink-muted",
                )}
              >
                {t.n}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder="Search inquiries, dogs, or breeders..."
          className="md:max-w-[448px]"
        />
        <div className="flex gap-2 overflow-x-auto">
          {(["All", "Pending", "Accepted", "Rejected"] as const).map((f) => (
            <FilterPill
              key={f}
              size="sm"
              active={filter === f}
              onClick={() => setFilter(f)}
            >
              {f} ({count(f)})
            </FilterPill>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <EmptyState
          title="No inquiries found"
          body="Try another status filter or search term."
        />
      ) : (
        <div className="space-y-4">
          {list.slice(0, shown).map((q) => (
            <InquiryCard key={q.id} q={q} />
          ))}
        </div>
      )}
      <LoadMoreButton
        hidden={shown >= list.length}
        onClick={() => setShown((n) => n + PAGE)}
      />
    </div>
  );
}
