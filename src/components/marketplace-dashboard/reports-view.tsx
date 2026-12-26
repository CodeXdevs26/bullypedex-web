"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import type {
  ListingReport,
  ReportStatus,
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

export const REPORT_STYLE: Record<ReportStatus, { box: string; dot: string }> =
  {
    "Action Required": {
      box: "border-rose-200 bg-rose-50 text-rose-700",
      dot: "bg-rose-500",
    },
    "Under Investigation": {
      box: "border-[#cfb4eb] bg-[#f3ecfb] text-brand",
      dot: "bg-brand",
    },
    Resolved: {
      box: "border-emerald-200 bg-emerald-50 text-emerald-600",
      dot: "bg-emerald-500",
    },
    Deleted: {
      box: "border-rose-200 bg-rose-50 text-rose-700",
      dot: "bg-rose-500",
    },
  };

export function ReportStatusChip({ status }: { status: ReportStatus }) {
  const s = REPORT_STYLE[status];
  return (
    <span
      className={cn(
        "inline-flex h-[23px] items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-semibold whitespace-nowrap",
        s.box,
      )}
    >
      <span className={cn("size-1.5 rounded-full", s.dot)} />
      {status}
    </span>
  );
}

function ReportCard({ r }: { r: ListingReport }) {
  return (
    <DCard className="space-y-4 p-6">
      <div className="flex min-w-0 items-center gap-4">
        <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-slate-100">
          <Image
            src={r.photo}
            alt={r.listingName}
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base leading-6 font-semibold text-ink">
              {r.listingName}
            </h3>
            <Tag>{r.listingTag}</Tag>
            <ReportStatusChip status={r.status} />
          </div>
          <p className="mt-1 text-xs text-ink-muted">
            From {r.reporter} • {r.reporterLocation}
          </p>
        </div>
      </div>
      <p className="rounded-lg bg-[#f7f9fb] px-4 py-2 text-xs leading-4 text-ink-muted">
        <span className="font-semibold text-ink">{r.reason}:</span>{" "}
        {r.buyerNote.replace(/[“”]/g, "")}
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">{r.received}</p>
        <Link
          href={`${DASH}/reports/${r.id}`}
          className="inline-flex h-[34px] items-center self-start rounded-lg bg-brand px-4 text-[13px] font-semibold text-white hover:bg-brand-hover sm:self-auto"
        >
          {r.status === "Action Required" ? "Review" : "View Details"}
        </Link>
      </div>
    </DCard>
  );
}

const FILTERS: (ReportStatus | "All")[] = [
  "All",
  "Action Required",
  "Under Investigation",
  "Resolved",
  "Deleted",
];
const PAGE = 4;

export function ReportsView() {
  const { reports } = useDashboard();
  const [filter, setFilter] = React.useState<ReportStatus | "All">("All");
  const [query, setQuery] = React.useState("");
  const [shown, setShown] = React.useState(PAGE);
  const count = (s: ReportStatus) =>
    reports.filter((r) => r.status === s).length;

  const q = query.trim().toLowerCase();
  const list = reports
    .filter((r) => filter === "All" || r.status === filter)
    .filter(
      (r) =>
        !q ||
        [r.listingName, r.reason, r.reporter, r.buyerNote].some((v) =>
          v.toLowerCase().includes(q),
        ),
    );

  const stats = [
    { label: "Total Reports", value: reports.length },
    { label: "Action Required", value: count("Action Required") },
    { label: "Resolved", value: count("Resolved") },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        size="md"
        title="Report Management"
        subtitle="Manage all reports"
      />
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <DCard key={s.label} className="p-6">
            <p className="text-[13px] font-medium text-ink-muted">{s.label}</p>
            <p className="mt-3 text-[30px] leading-9 font-bold text-ink">
              {s.value}
            </p>
          </DCard>
        ))}
      </div>
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder="Search...."
          className="xl:max-w-[448px]"
        />
        <div className="flex gap-2 overflow-x-auto">
          {FILTERS.map((f) => (
            <FilterPill
              key={f}
              active={filter === f}
              tone={f === "Action Required" ? "danger" : "default"}
              onClick={() => {
                setFilter(f);
                setShown(PAGE);
              }}
            >
              {f === "All" ? "All" : `${f} (${count(f)})`}
            </FilterPill>
          ))}
        </div>
      </div>
      {list.length === 0 ? (
        <EmptyState
          title="No reports found"
          body="Great news — nothing needs your attention here."
        />
      ) : (
        <div className="space-y-4">
          {list.slice(0, shown).map((r) => (
            <ReportCard key={r.id} r={r} />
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
