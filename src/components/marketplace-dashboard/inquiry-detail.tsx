"use client";

import {
  ArrowLeftRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  MessageSquare,
  XCircle,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/mock/core";
import type { Inquiry, InquiryEvent } from "@/lib/mock/marketplace-dashboard";
import { cn } from "@/lib/utils";
import { DASH } from "./shell";
import { useDashboard } from "./store";
import { Avatar, DCard, EmptyState } from "./ui";

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function StatusBadge({ q }: { q: Inquiry }) {
  if (q.status === "Accepted")
    return (
      <span className="inline-flex h-[22px] items-center gap-2 rounded-full bg-[#478217] px-3 text-[11px] font-bold tracking-wide text-white shadow-sm">
        <span className="size-2 rounded-full bg-white" />
        ACCEPTED
      </span>
    );
  if (q.status === "Rejected")
    return (
      <span className="inline-flex h-[18px] items-center gap-1.5 rounded px-2 text-[11px] font-bold bg-[#ffdad6] text-[#93000a]">
        <XCircle className="size-[11px]" />
        OFFER DECLINED / REJECTED
      </span>
    );
  if (q.status === "Counter Offered")
    return (
      <span className="inline-flex h-[18px] items-center rounded bg-lavender px-2 text-[11px] font-semibold text-indigo-700">
        Counter Offered
      </span>
    );
  return (
    <span className="inline-flex h-6 items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 text-[11px] font-bold tracking-wide text-amber-800">
      <span className="size-2 rounded-full bg-amber-500" />
      PENDING REVIEW
    </span>
  );
}

function SummaryCard({ q }: { q: Inquiry }) {
  return (
    <DCard className="p-6">
      <div className="flex items-start gap-4">
        <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-slate-100">
          <Image
            src={q.photo}
            alt={q.listingName}
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base leading-6 font-semibold text-[#191c1e]">
              {q.listingName}
            </h2>
            <span className="inline-flex h-[18px] items-center rounded bg-[#e2dfff] px-2 text-[11px] font-semibold text-brand">
              {q.tag.includes("STUD") ? "Verified Stud" : q.tag}
            </span>
          </div>
          <p className="text-xs leading-4 text-ink-muted">{q.dogMeta}</p>
          <StatusBadge q={q} />
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-3">
          <Avatar initials={initialsOf(q.counterparty)} size={36} />
          <div>
            <p className="flex items-center gap-1.5 text-[13px] leading-[18px] font-semibold text-[#191c1e]">
              {q.counterparty}
              <BadgeCheck className="size-3.5 text-[#006e4b]" />
            </p>
            <p className="text-xs leading-4 text-ink-muted">
              {q.counterpartyLocation} • {q.counterpartyRating}
            </p>
          </div>
        </div>
        <Link
          href={`${DASH}/messages?inquiry=${q.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
        >
          <MessageSquare className="size-3.5" />
          Message
        </Link>
      </div>
    </DCard>
  );
}

function Amount({
  label,
  value,
  tone = "muted",
  accent,
  className,
}: {
  label: string;
  value: React.ReactNode;
  tone?: "muted" | "brand" | "amber";
  accent?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl p-4",
        accent
          ? "bg-white shadow-[0_4px_14px_rgba(67,37,245,0.12)] ring-1 ring-brand/15"
          : "bg-[#f2f4f6]",
        className,
      )}
    >
      <p
        className={cn(
          "flex items-center justify-between text-[11px] leading-[14px] font-semibold uppercase",
          accent ? "text-brand" : "text-ink-muted",
        )}
      >
        {label}
        {accent ? <span className="size-2 rounded-full bg-brand" /> : null}
      </p>
      <p className="mt-3 flex items-baseline gap-1.5">
        <span
          className={cn(
            "text-[30px] leading-9 font-bold",
            tone === "brand" && "text-brand",
            tone === "muted" && "text-ink-muted",
            tone === "amber" && "text-amber-700",
          )}
        >
          {value}
        </span>
        {tone !== "amber" ? (
          <span
            className={cn(
              "text-xs",
              accent ? "text-[#191c1e]" : "text-ink-muted",
            )}
          >
            USD
          </span>
        ) : null}
      </p>
    </div>
  );
}

function NoteCard({ q }: { q: Inquiry }) {
  return (
    <DCard className="space-y-4 p-6">
      <h3 className="text-base font-semibold text-[#191c1e]">
        {q.direction === "received" ? "Buyer's Note" : "Your Note"}
      </h3>
      <blockquote className="rounded-xl bg-[#f2f4f6] p-4 text-sm leading-5 text-ink-muted">
        “{q.note.replace(/^[“"]|[”"]$/g, "")}”
      </blockquote>
    </DCard>
  );
}

const DOT: Record<InquiryEvent["tone"], string> = {
  neutral: "bg-[#dae2fd] text-[#131b2e]",
  brand: "bg-brand text-white",
  danger: "bg-[#ba1a1a] text-white",
  success: "bg-[#478217] text-white",
};

function HistoryCard({ q }: { q: Inquiry }) {
  return (
    <DCard className="space-y-5 p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-[#191c1e]">
          Negotiation History
        </h2>
        <span className="rounded-full bg-[#eceef0] px-2.5 py-1 text-[11px] font-semibold text-ink-muted">
          {q.history.length} Event{q.history.length === 1 ? "" : "s"} Logged
        </span>
      </div>
      <ol className="relative space-y-4 pl-8">
        <span
          aria-hidden
          className="absolute top-2 bottom-2 left-[9px] w-0.5 bg-[#e0e3e5]"
        />
        {q.history.map((e, i) => (
          <li key={`${e.title}-${i}`} className="relative">
            <span
              className={cn(
                "absolute top-4 -left-8 flex size-5 items-center justify-center rounded-full shadow",
                DOT[e.tone],
              )}
            >
              <span className="size-2 rounded-full bg-current" />
            </span>
            <div
              className={cn(
                "rounded-xl p-4",
                e.tone === "danger" ? "bg-[#ffdad6]" : "bg-[#f2f4f6]",
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p
                  className={cn(
                    "text-[13px] font-semibold",
                    e.tone === "danger"
                      ? "text-[#ba1a1a]"
                      : e.tone === "brand"
                        ? "text-brand"
                        : "text-[#191c1e]",
                  )}
                >
                  {e.title}
                </p>
                <p className="text-xs text-ink-muted">{e.date}</p>
              </div>
              <p className="mt-2 text-sm leading-5 text-[#565e74]">{e.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </DCard>
  );
}

function CounterForm({
  q,
  defaultAmount,
}: {
  q: Inquiry;
  defaultAmount: number;
}) {
  const { respondToInquiry } = useDashboard();
  const [amount, setAmount] = React.useState(String(defaultAmount));
  const [note, setNote] = React.useState("");
  const [error, setError] = React.useState("");
  const inputId = `counter-${q.id}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = Number(amount);
    if (!amount || Number.isNaN(value) || value <= 0) {
      setError("Enter a valid amount");
      return;
    }
    setError("");
    respondToInquiry(q.id, "counter", value, note.trim() || undefined);
    setNote("");
    toast.success(
      `Counter offer of ${formatMoney(value)} sent to ${q.counterparty}`,
    );
  };

  return (
    <form onSubmit={submit} className="space-y-3 rounded-xl bg-[#f2f4f6] p-3">
      <label
        htmlFor={inputId}
        className="block text-[13px] font-semibold text-[#191c1e]"
      >
        Propose Counter Amount ($)
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-ink-muted">
          $
        </span>
        <input
          id={inputId}
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))}
          aria-invalid={!!error || undefined}
          className="h-[42px] w-full rounded-lg border border-slate-200 bg-white pr-3 pl-7 text-base text-[#191c1e] outline-none focus:border-brand focus:ring-2 focus:ring-brand/15 aria-invalid:border-danger"
        />
      </div>
      {error ? <p className="text-xs text-danger">{error}</p> : null}
      <input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Add optional note (e.g. includes shipping box)..."
        aria-label="Counter offer note"
        className="h-[34px] w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-ink outline-none placeholder:text-ink-muted focus:border-brand"
      />
      <Button
        type="submit"
        className="h-[34px] w-full rounded-lg bg-brand text-[13px] font-semibold hover:bg-brand-hover"
      >
        Send Counter Offer
      </Button>
    </form>
  );
}

function DecisionCard({
  q,
  amount,
  withActions,
}: {
  q: Inquiry;
  amount: number;
  withActions: boolean;
}) {
  const { respondToInquiry } = useDashboard();
  const formRef = React.useRef<HTMLDivElement>(null);
  return (
    <DCard className="space-y-5 p-6">
      {withActions ? (
        <>
          <h3 className="text-base font-semibold text-[#191c1e]">
            {q.direction === "received" ? "Breeder Decision" : "Your Decision"}
          </h3>
          <div className="space-y-2">
            <Button
              className="h-12 w-full rounded-lg bg-brand text-base font-semibold hover:bg-brand-hover"
              onClick={() => {
                respondToInquiry(q.id, "accept");
                toast.success(`Offer accepted at ${formatMoney(amount)}`);
              }}
            >
              <CheckCircle2 className="size-[17px]" />
              Accept Offer ({formatMoney(amount)})
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => formRef.current?.querySelector("input")?.focus()}
                className="inline-flex h-[34px] items-center justify-center gap-2 rounded-lg bg-[#eceef0] text-[13px] font-semibold text-[#191c1e] hover:bg-slate-200"
              >
                <ArrowLeftRight className="size-3.5" />
                Counter
              </button>
              <button
                type="button"
                onClick={() => {
                  respondToInquiry(q.id, "reject");
                  toast.error(`Offer from ${q.counterparty} declined`);
                }}
                className="inline-flex h-[34px] items-center justify-center gap-2 rounded-lg bg-[#ffdad6] text-[13px] font-semibold text-[#ba1a1a] hover:bg-[#ffc9c3]"
              >
                <XCircle className="size-3.5" />
                Decline
              </button>
            </div>
          </div>
        </>
      ) : (
        <div>
          <h3 className="text-base font-semibold text-[#191c1e]">
            Send a Revised Offer
          </h3>
          <p className="mt-1 text-xs text-ink-muted">
            Propose new terms to re-open this negotiation.
          </p>
        </div>
      )}
      <div ref={formRef}>
        <CounterForm q={q} defaultAmount={amount} />
      </div>
    </DCard>
  );
}

export function InquiryDetail() {
  const { id } = useParams<{ id: string }>();
  const { inquiries } = useDashboard();
  const q = inquiries.find((x) => x.id === id);

  if (!q)
    return (
      <EmptyState
        title="Inquiry not found"
        action={
          <Button asChild className="bg-brand hover:bg-brand-hover">
            <Link href={`${DASH}/inquiries`}>Back to Inquiries</Link>
          </Button>
        }
      />
    );

  const theirCounter = q.status === "Counter Offered" && q.counterBy === "them";
  const myCounter = q.status === "Counter Offered" && q.counterBy === "me";
  const needsDecision =
    (q.direction === "received" && q.status === "Pending") || theirCounter;
  const rejected = q.status === "Rejected";
  const twoCol = needsDecision || rejected;
  const decisionAmount = theirCounter && q.counter ? q.counter : q.offer;

  let main: React.ReactNode;
  if (q.status === "Accepted") {
    const agreed = q.agreedPrice ?? q.offer;
    const save = q.listedPrice - agreed;
    main = (
      <div className="rounded-xl border border-brand/20 bg-[#e2dfff] p-4">
        <p className="text-[11px] font-semibold text-brand uppercase">
          {q.direction === "received" ? "Buyer's Offer" : "Accepted Offer"}
        </p>
        <p className="mt-2 flex items-baseline gap-1.5">
          <span className="text-[30px] leading-9 font-bold text-brand">
            {formatMoney(agreed)}
          </span>
          <span className="text-xs text-ink-muted">USD</span>
        </p>
        <p className="mt-1 text-xs text-ink-muted">
          Listed rate: {formatMoney(q.listedPrice)}
          {save > 0 ? ` (Save ${formatMoney(save)})` : ""}
        </p>
      </div>
    );
  } else if (q.status === "Counter Offered" && q.counter) {
    const original = q.offer;
    const diff = q.counter - original;
    main = (
      <DCard className="overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-brand to-[#8f43e2]" />
        <div className="space-y-6 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-2xl leading-8 font-semibold text-[#191c1e]">
                {theirCounter
                  ? "Breeder Sent a Counter Offer"
                  : "You Sent a Counter Offer"}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                {theirCounter
                  ? `Review adjusted pricing and terms submitted by ${q.counterparty}.`
                  : `Waiting for ${q.counterparty} to accept or decline your adjusted pricing.`}
              </p>
            </div>
            <span className="inline-flex h-7 shrink-0 items-center gap-1.5 self-start rounded-full bg-[#eceef0] px-3 text-xs font-medium text-[#565e74]">
              <Clock className="size-3.5" />
              Expires in 48 hrs
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Amount
              label={theirCounter ? "Your Original Offer" : "Buyer Offer"}
              value={formatMoney(original)}
            />
            <Amount
              label={theirCounter ? "Breeder Counter" : "Your Counter"}
              value={formatMoney(q.counter)}
              tone="brand"
              accent
            />
            <Amount
              label="Difference"
              value={`${diff >= 0 ? "+" : "-"}${formatMoney(Math.abs(diff))}`}
              tone="amber"
            />
          </div>
        </div>
      </DCard>
    );
  } else if (!rejected) {
    main = (
      <div className="grid gap-3 sm:grid-cols-2">
        <Amount
          label={q.direction === "received" ? "Buyer’s Offer" : "Your Offer"}
          value={formatMoney(q.offer)}
        />
        <Amount
          label="Listed Price"
          value={formatMoney(q.listedPrice)}
          tone="brand"
          accent
        />
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-6", twoCol && "lg:flex-row")}>
      <div className="min-w-0 flex-1 space-y-6">
        <SummaryCard q={q} />
        {main}
        {rejected || q.history.length > 1 ? <HistoryCard q={q} /> : null}
        <NoteCard q={q} />
        {myCounter ? (
          <p className="text-center text-xs text-ink-muted">{q.time}</p>
        ) : null}
      </div>
      {twoCol ? (
        <aside className="w-full lg:w-[309px] lg:shrink-0">
          <div className="lg:sticky lg:top-6">
            <DecisionCard
              q={q}
              amount={decisionAmount}
              withActions={needsDecision}
            />
          </div>
        </aside>
      ) : null}
    </div>
  );
}
