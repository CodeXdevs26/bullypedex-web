"use client";

import {
  CheckIcon,
  ClockIcon,
  EyeIcon,
  FileTextIcon,
  MessageSquareTextIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  findListing,
  type ReportStatus,
  type ViolationReport,
} from "@/lib/mock/admin-marketplace";
import { formatMoney } from "@/lib/mock/core";
import { cn } from "@/lib/utils";

import { SearchField } from "./kit";
import { updateReport, useMpReports } from "./store";

type Filter = "all" | "action" | "resolved";

const STATUS_STYLE: Record<ReportStatus, { chip: string; dot: string }> = {
  "Action Required": {
    chip: "bg-[#ffdad6] text-[#93000a]",
    dot: "bg-[#ba1a1a]",
  },
  "Under Review": { chip: "bg-[#eceef0] text-ink-muted", dot: "bg-[#4648d4]" },
  Resolved: { chip: "bg-[#eceef0] text-ink-muted", dot: "bg-[#777587]" },
  Dismissed: { chip: "bg-[#eceef0] text-ink-muted", dot: "bg-[#c7c5d0]" },
};

/** Reports & Violations — "Report Management" (44556:74788). Two panes on desktop, a drawer on smaller screens. */
export function ReportsBoard() {
  const reports = useMpReports();
  const [filter, setFilter] = React.useState<Filter>("all");
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState(reports[0]?.id);
  const [drawer, setDrawer] = React.useState(false);

  const q = query.trim().toLowerCase();
  const visible = reports.filter((r) => {
    if (filter === "action" && r.status !== "Action Required") return false;
    if (
      filter === "resolved" &&
      r.status !== "Resolved" &&
      r.status !== "Dismissed"
    )
      return false;
    return (
      !q ||
      `${r.dogName} ${r.sellerLine} ${r.summary} ${r.code}`
        .toLowerCase()
        .includes(q)
    );
  });
  const active = reports.find((r) => r.id === selected);
  const actionCount = reports.filter(
    (r) => r.status === "Action Required",
  ).length;

  return (
    <div className="mx-auto max-w-[1121px]">
      <h1 className="text-2xl font-bold text-ink">Report Management</h1>
      <div className="mt-4 grid gap-4 lg:grid-cols-[384px_minmax(0,1fr)]">
        <aside className="self-start rounded-xl bg-white p-4 shadow-xs">
          <SearchField
            tone="muted"
            value={query}
            onChange={setQuery}
            placeholder="Search by user, dog, keyword, or link..."
            className="h-[34px]"
          />
          <div className="mt-4 flex flex-wrap gap-2">
            {(
              [
                ["all", "All Reports"],
                ["action", `Action Required (${actionCount})`],
                ["resolved", "Resolved"],
              ] as [Filter, string][]
            ).map(([v, label]) => (
              <button
                key={v}
                type="button"
                aria-pressed={filter === v}
                onClick={() => setFilter(v)}
                className={cn(
                  "h-6 rounded-md px-2.5 text-[11px] font-semibold",
                  v === "action"
                    ? "bg-[#ffdad6] text-[#93000a]"
                    : "bg-[#f2f4f6] text-ink-muted",
                  filter === v &&
                    (v === "action"
                      ? "ring-1 ring-[#93000a]/50"
                      : "text-ink ring-1 ring-[#c7c4d8]"),
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <ul className="mt-4 space-y-3">
            {visible.length === 0 ? (
              <li className="py-10 text-center text-sm text-ink-muted">
                No reports found.
              </li>
            ) : null}
            {visible.map((r) => (
              <li key={r.id}>
                <ReportCard
                  r={r}
                  selected={r.id === selected}
                  onClick={() => {
                    setSelected(r.id);
                    if (!window.matchMedia("(min-width: 1024px)").matches)
                      setDrawer(true);
                  }}
                />
              </li>
            ))}
          </ul>
        </aside>

        <div className="hidden lg:block">
          {active ? <ReportPane key={active.id} r={active} /> : null}
        </div>
      </div>

      <Sheet open={drawer} onOpenChange={setDrawer}>
        <SheetContent
          side="right"
          className="w-full overflow-y-auto bg-admin-bg p-3 pt-12 sm:max-w-[640px]"
        >
          <SheetTitle className="sr-only">Report details</SheetTitle>
          <SheetDescription className="sr-only">
            Review the report and record a resolution.
          </SheetDescription>
          {active ? (
            <ReportPane
              key={active.id}
              r={active}
              onDone={() => setDrawer(false)}
            />
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function ReportCard({
  r,
  selected,
  onClick,
}: {
  r: ViolationReport;
  selected: boolean;
  onClick: () => void;
}) {
  const listing = findListing(r.listingId);
  const style = STATUS_STYLE[r.status];
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "relative block w-full overflow-hidden rounded-lg border bg-white p-4 text-left transition-colors",
        selected
          ? "border-[#d9d2ff] shadow-sm lg:shadow-md"
          : "border-[#eef0f4] hover:bg-[#fafafa]",
      )}
    >
      {selected ? (
        <span className="absolute inset-y-3 left-0 hidden w-1 rounded-r bg-brand lg:block" />
      ) : null}
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 gap-3">
          {listing ? (
            <Image
              src={listing.photo}
              alt={r.dogName}
              width={48}
              height={48}
              className="size-12 shrink-0 rounded-lg object-cover"
            />
          ) : null}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-semibold text-ink">
                {r.dogName}
              </span>
              <span className="rounded bg-lavender px-1.5 py-0.5 text-[11px] font-medium text-brand">
                {r.kind}
              </span>
            </div>
            <p className="text-xs text-ink-muted">{r.sellerLine}</p>
          </div>
        </div>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium",
            style.chip,
          )}
        >
          <span className={cn("size-1.5 rounded-full", style.dot)} />
          {r.status}
        </span>
      </div>
      <p
        className={cn(
          "mt-3 line-clamp-2 text-xs leading-4",
          r.status === "Action Required"
            ? "rounded-md bg-[#f2f4f6] p-2 text-[11px] text-ink"
            : "text-ink-muted",
        )}
      >
        {r.summary}
      </p>
      <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-ink-muted">
        <ClockIcon className="size-3" /> {r.time}
      </p>
    </button>
  );
}

function ReportPane({
  r,
  onDone,
}: {
  r: ViolationReport;
  onDone?: () => void;
}) {
  const listing = findListing(r.listingId);
  const [note, setNote] = React.useState(r.note ?? "");
  const [error, setError] = React.useState("");
  const closed = r.status === "Resolved" || r.status === "Dismissed";

  const finish = (status: ReportStatus) => {
    if (note.trim().length < 5) {
      setError("Add a resolution note before closing the report.");
      return;
    }
    updateReport(r.id, { status, note: note.trim() });
    toast.success(
      status === "Resolved"
        ? `${r.code} resolved and closed.`
        : `${r.code} dismissed as a false report.`,
    );
    onDone?.();
  };

  return (
    <section className="space-y-5 rounded-xl bg-white p-4 shadow-xs">
      <div className="flex flex-wrap items-center gap-2 rounded-lg bg-[#f2f4f6] px-4 py-3">
        <h2 className="text-base font-semibold text-ink">Report {r.code}</h2>
        <span
          className={cn(
            "rounded-sm px-2 py-0.5 text-[11px] font-semibold uppercase",
            STATUS_STYLE[r.status].chip,
          )}
        >
          {r.status}
        </span>
      </div>

      <div className="flex flex-col gap-4 rounded-lg bg-[#f2f4f6] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-4">
          {listing ? (
            <Image
              src={listing.photo}
              alt={r.dogName}
              width={64}
              height={64}
              className="size-16 shrink-0 rounded-lg object-cover"
            />
          ) : null}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-semibold text-ink">{r.dogName}</h3>
              <span className="rounded bg-lavender px-2 py-0.5 text-[11px] font-medium text-brand">
                {r.kindLabel}
              </span>
            </div>
            <p className="text-sm text-ink-muted">{r.profileLine}</p>
            <p className="mt-1 text-xs text-[#777587]">
              Seller: {r.sellerLine.replace(" • ", " (")})
            </p>
          </div>
        </div>
        <div className="rounded-lg bg-white px-4 py-3 sm:text-right">
          <p className="text-[11px] font-medium text-ink-muted uppercase">
            Listing price
          </p>
          <p className="text-xl font-bold text-brand">{formatMoney(r.price)}</p>
        </div>
      </div>

      <div>
        <p className="mb-2 text-[11px] font-semibold tracking-wide text-ink-muted">
          DISPUTE CLASSIFICATION & BUYER CLAIM
        </p>
        <p className="rounded-lg bg-[#f2f4f6] p-4 text-sm leading-6 text-ink">
          {r.claim}
        </p>
      </div>

      <div>
        <p className="mb-2 text-[11px] font-semibold tracking-wide text-ink-muted">
          ATTACHED REGISTRATION EVIDENCE
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {r.evidence.map((e) => (
            <li
              key={e.name}
              className="flex items-center gap-3 rounded-lg bg-[#f2f4f6] p-3"
            >
              <span
                className={cn(
                  "grid size-10 shrink-0 place-items-center rounded-lg",
                  e.kind === "pdf"
                    ? "bg-lavender text-brand"
                    : "bg-[#eceef0] text-ink-muted",
                )}
              >
                {e.kind === "pdf" ? (
                  <FileTextIcon className="size-4" />
                ) : (
                  <MessageSquareTextIcon className="size-4" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-ink">
                  {e.name}
                </p>
                <p className="text-xs text-ink-muted">{e.meta}</p>
              </div>
              <button
                type="button"
                aria-label={`View ${e.name}`}
                onClick={() => toast.success(`Opening ${e.name}`)}
                className="grid size-[34px] place-items-center rounded-md text-brand hover:bg-white"
              >
                <EyeIcon className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor={`note-${r.id}`}
            className="text-[13px] font-semibold text-ink"
          >
            Admin Resolution Note & Seller Instruction
          </label>
          <span className="text-xs text-ink-muted">Internal Logged Action</span>
        </div>
        <textarea
          id={`note-${r.id}`}
          value={note}
          disabled={closed}
          onChange={(e) => {
            setNote(e.target.value);
            setError("");
          }}
          rows={3}
          aria-invalid={!!error}
          placeholder="Listing unlisted pending microchip verification and proof of ownership. Escrow reminder issued to seller."
          className={cn(
            "w-full rounded-lg bg-[#f2f4f6] p-3 text-sm text-ink outline-none placeholder:text-ink-muted focus:ring-2 focus:ring-brand/30 disabled:opacity-70",
            error && "ring-2 ring-danger/50",
          )}
        />
        {error ? <p className="mt-1 text-xs text-danger">{error}</p> : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {closed ? (
          <p className="text-sm text-ink-muted">This report is closed.</p>
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => finish("Dismissed")}
              className="h-[38px] rounded-sm bg-[#eceef0] px-4 text-[13px] font-semibold text-ink-muted hover:bg-[#e2e4e7]"
            >
              Dismiss as False Report
            </button>
            <button
              type="button"
              onClick={() => finish("Resolved")}
              className="inline-flex h-[38px] items-center justify-center gap-1.5 rounded-sm bg-brand px-4 text-[13px] font-semibold text-white hover:bg-brand-hover"
            >
              <CheckIcon className="size-4" /> Resolve & Close Report
            </button>
          </div>
        )}
        <Link
          href={`/admin/marketplace/listings/${r.listingId}`}
          className="text-sm font-medium text-brand hover:underline"
        >
          Open listing review →
        </Link>
      </div>
    </section>
  );
}
