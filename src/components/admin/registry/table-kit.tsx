"use client";

/**
 * Controlled table helpers for the registry admin lists (search, filter tabs,
 * status select, client-side pagination). The shared `SearchInput` /
 * `Pagination` in `components/admin/ui.tsx` are presentational only.
 */
import {
  ArrowLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function SearchField({
  value,
  onChange,
  placeholder = "Search...",
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label
      className={cn(
        "flex h-9 min-w-0 items-center gap-2 rounded-lg border border-[#e2e8f0] bg-white px-3 text-sm focus-within:border-brand sm:w-72",
        className,
      )}
    >
      <SearchIcon className="size-4 shrink-0 text-[#94a3b8]" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-w-0 bg-transparent text-ink outline-none placeholder:text-[#94a3b8]"
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </label>
  );
}

export function FilterTabs<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: { value: T; label: React.ReactNode }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1" role="tablist">
      {tabs.map((t) => (
        <button
          key={t.value}
          type="button"
          role="tab"
          aria-selected={t.value === value}
          onClick={() => onChange(t.value)}
          className={cn(
            "h-7 rounded-full px-3 text-xs font-medium transition-colors",
            t.value === value
              ? "bg-brand text-white"
              : "text-[#4b5563] hover:bg-white hover:text-ink",
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function FilterSelect({
  value,
  onChange,
  options,
  allLabel = "All Status",
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  allLabel?: string;
  className?: string;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        className={cn(
          "min-w-32 rounded-lg border-[#e2e8f0] bg-white text-xs font-medium text-ink data-[size=default]:h-9",
          className,
        )}
      >
        <SelectValue placeholder={allLabel} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">{allLabel}</SelectItem>
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function usePaged<T>(items: T[], initialPerPage = 10) {
  const [page, setPage] = React.useState(1);
  const [perPage, setPerPage] = React.useState(initialPerPage);
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(page, pages);
  const pageItems = items.slice((current - 1) * perPage, current * perPage);
  return {
    page: current,
    pages,
    perPage,
    total: items.length,
    pageItems,
    setPage,
    setPerPage: (n: number) => {
      setPerPage(n);
      setPage(1);
    },
  };
}

function pageList(page: number, pages: number): (number | "…")[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const start = Math.max(1, Math.min(page - 2, pages - 6));
  const first = Array.from({ length: 5 }, (_, i) => start + i);
  return first[first.length - 1] >= pages - 1
    ? [...first, pages].filter((p, i, a) => a.indexOf(p) === i)
    : [...first, "…", pages];
}

/** Figma "Table Footer / Pagination": page buttons on the left, "10 per page" on the right. */
export function TablePager({
  page,
  pages,
  perPage,
  total,
  setPage,
  setPerPage,
}: {
  page: number;
  pages: number;
  perPage: number;
  total: number;
  setPage: (n: number) => void;
  setPerPage: (n: number) => void;
}) {
  const from = total === 0 ? 0 : (page - 1) * perPage + 1;
  const to = Math.min(total, page * perPage);
  return (
    <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-3 border-t border-[#eef0f4] px-5 py-4">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setPage(Math.max(1, page - 1))}
          disabled={page === 1}
          className="grid size-6 place-items-center rounded-md text-ink-muted hover:bg-lavender-soft disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeftIcon className="size-4" />
        </button>
        {pageList(page, pages).map((p, i) =>
          p === "…" ? (
            // biome-ignore lint/suspicious/noArrayIndexKey: separator has no identity
            <span key={`gap-${i}`} className="px-1 text-xs text-[#94a3b8]">
              ...
            </span>
          ) : (
            <button
              type="button"
              key={p}
              onClick={() => setPage(p)}
              aria-current={p === page ? "page" : undefined}
              className={cn(
                "grid h-6 min-w-6 place-items-center rounded-md px-1 text-xs font-medium",
                p === page
                  ? "bg-brand text-white"
                  : "text-ink-muted hover:bg-lavender-soft",
              )}
            >
              {p}
            </button>
          ),
        )}
        <button
          type="button"
          onClick={() => setPage(Math.min(pages, page + 1))}
          disabled={page === pages}
          className="grid size-6 place-items-center rounded-md text-ink-muted hover:bg-lavender-soft disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRightIcon className="size-4" />
        </button>
        <span className="sr-only">
          {from}–{to} of {total}
        </span>
      </div>
      <Select
        value={String(perPage)}
        onValueChange={(v) => setPerPage(Number(v))}
      >
        <SelectTrigger
          className="rounded-md border-[#e2e8f0] bg-white text-xs text-ink-muted data-[size=sm]:h-7"
          size="sm"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {[5, 10, 20, 50].map((n) => (
            <SelectItem key={n} value={String(n)}>
              {n} per page
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function TableCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-xl border border-[#eef0f4] bg-white",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function EmptyRow({
  colSpan,
  children = "No results match your filters.",
}: {
  colSpan: number;
  children?: React.ReactNode;
}) {
  return (
    <tr>
      <td
        colSpan={colSpan}
        className="px-5 py-12 text-center text-sm text-ink-muted"
      >
        {children}
      </td>
    </tr>
  );
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="-mt-[22px] flex w-fit items-center gap-2 text-sm font-medium text-ink-muted hover:text-brand"
    >
      <ArrowLeftIcon className="size-4" />
      {label}
    </Link>
  );
}

const PILL: Record<string, string> = {
  "Under Review": "bg-[#fef3c7] text-[#b45309]",
  Submitted: "bg-[#dbeafe] text-[#1d4ed8]",
  Approved: "bg-[#dcfce7] text-[#15803d]",
  Completed: "bg-[#ede9fe] text-[#6d28d9]",
  "Correction Required": "bg-[#fee2e2] text-[#ba1a1a]",
  Rejected: "bg-[#fee2e2] text-[#ba1a1a]",
  "Added by Admin": "bg-[#dce9fc] text-[#2160dd]",
  Active: "bg-[#ebfbf3] text-[#16a34a]",
  Suspended: "bg-[#f6e9e5] text-[#ba1a1a]",
  Published: "bg-[#dcfce7] text-[#15803d]",
  Unpublished: "bg-[#eceef0] text-ink-muted",
  Open: "bg-[#e2ddb5] text-[#807015]",
  Resolved: "bg-[#d1fae5] text-[#065f46]",
  Settled: "bg-[#dcfce7] text-[#15803d]",
  Pending: "bg-[#fef3c7] text-[#b45309]",
  Refunded: "bg-[#fee2e2] text-[#ba1a1a]",
};

/** Status pill used in the registry tables (14px, filled, no border — as in the Figma list frames). */
export function RegistryPill({
  status,
  className,
  square,
}: {
  status: string;
  className?: string;
  /** Registrations frames use a 4px-radius tag instead of a full pill. */
  square?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center text-sm font-medium whitespace-nowrap",
        square ? "h-[26px] rounded-[4px] px-2.5" : "h-7 rounded-full px-3",
        PILL[status] ?? "bg-[#f1f5f9] text-ink-muted",
        className,
      )}
    >
      {status}
    </span>
  );
}

/** Uppercase, centred column heading used by the Registrations / Pedigree lists. */
export function ListTh({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <th
      className={cn(
        "px-4 py-2.5 text-center text-[13px] font-semibold tracking-[0.06em] whitespace-nowrap text-[#67647e] uppercase",
        className,
      )}
    >
      {children}
    </th>
  );
}

/** Owner avatar + name + email cell (Figma list frames). */
export function OwnerCell({
  name,
  email,
  avatar,
}: {
  name: string;
  email: string;
  avatar: string;
}) {
  return (
    <span className="flex items-center gap-1.5 leading-tight text-ink">
      <Image
        src={avatar}
        alt=""
        width={32}
        height={32}
        className="size-8 shrink-0 rounded-full object-cover"
      />
      <span className="min-w-0">
        <span className="block truncate text-xs">{name}</span>
        <span className="block truncate text-[10px]">{email}</span>
      </span>
    </span>
  );
}
