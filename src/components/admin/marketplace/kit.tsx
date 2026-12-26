"use client";

/**
 * Small interactive helpers shared by the marketplace + event-promotion admin screens.
 * (The shared `SearchInput` / `Pagination` in `admin/ui.tsx` are presentational only.)
 */
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
} from "lucide-react";
import Image from "next/image";
import React from "react";

import { cn } from "@/lib/utils";

/* ---------- tiny client store (mock state survives client navigation) ---------- */

export function createMockStore<T>(initial: T) {
  let state = initial;
  const listeners = new Set<() => void>();
  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  };
  const get = () => state;
  const set = (updater: (s: T) => T) => {
    state = updater(state);
    for (const l of listeners) l();
  };
  const useStore = () =>
    React.useSyncExternalStore(subscribe, get, () => initial);
  return { useStore, set, get };
}

/* ---------- pagination ---------- */

export function usePaged<T>(items: T[], initialSize = 10) {
  const [page, setPage] = React.useState(1);
  const [size, setSize] = React.useState(initialSize);
  const pages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(page, pages);
  const rows = items.slice((current - 1) * size, current * size);
  return {
    rows,
    page: current,
    pages,
    size,
    setPage,
    setSize,
    total: items.length,
  };
}

export function TablePager({
  page,
  pages,
  size,
  total,
  setPage,
  setSize,
  sizes = [5, 10, 20],
}: {
  page: number;
  pages: number;
  size: number;
  total: number;
  setPage: (p: number) => void;
  setSize?: (s: number) => void;
  sizes?: number[];
}) {
  const nums = pageNumbers(page, pages);
  return (
    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#eef0f4] px-5 py-4 text-xs text-ink-muted">
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
          className="grid size-6 place-items-center rounded-md text-ink-muted hover:bg-[#f2f4f6] disabled:opacity-40"
        >
          <ChevronLeftIcon className="size-4" />
        </button>
        {nums.map((n, i) =>
          n === "…" ? (
            // biome-ignore lint/suspicious/noArrayIndexKey: separators have no identity
            <span key={`gap-${i}`} className="px-1 text-[#94a3b8]">
              ...
            </span>
          ) : (
            <button
              type="button"
              key={n}
              onClick={() => setPage(n)}
              aria-current={n === page ? "page" : undefined}
              className={cn(
                "grid h-6 min-w-6 place-items-center rounded-md px-1.5",
                n === page
                  ? "bg-brand text-white"
                  : "text-ink-muted hover:bg-[#f2f4f6]",
              )}
            >
              {n}
            </button>
          ),
        )}
        <button
          type="button"
          aria-label="Next page"
          disabled={page >= pages}
          onClick={() => setPage(page + 1)}
          className="grid size-6 place-items-center rounded-md text-ink-muted hover:bg-[#f2f4f6] disabled:opacity-40"
        >
          <ChevronRightIcon className="size-4" />
        </button>
        <span className="sr-only" aria-live="polite">
          {total === 0
            ? "No results"
            : `${(page - 1) * size + 1}–${Math.min(page * size, total)} of ${total}`}
        </span>
      </div>
      {setSize ? (
        <label className="relative inline-flex items-center rounded-md border border-[#e5e7eb] bg-white">
          <select
            value={size}
            onChange={(e) => {
              setSize(Number(e.target.value));
              setPage(1);
            }}
            className="h-[26px] appearance-none bg-transparent pr-7 pl-2.5 text-xs text-ink-muted outline-none"
            aria-label="Rows per page"
          >
            {sizes.map((s) => (
              <option key={s} value={s}>
                {s} per page
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute right-2 size-3.5" />
        </label>
      ) : null}
    </div>
  );
}

function pageNumbers(page: number, pages: number): (number | "…")[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const out: (number | "…")[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(pages - 1, page + 1);
  if (start > 2) out.push("…");
  for (let i = start; i <= end; i++) out.push(i);
  if (end < pages - 1) out.push("…");
  out.push(pages);
  return out;
}

/* ---------- inputs ---------- */

export function SearchField({
  value,
  onChange,
  placeholder = "Search...",
  className,
  tone = "white",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
  tone?: "white" | "muted";
}) {
  return (
    <label
      className={cn(
        "flex min-w-0 items-center gap-2 rounded-lg px-3 text-sm focus-within:ring-2 focus-within:ring-brand/30",
        tone === "white"
          ? "h-[38px] border border-[#e5e7eb] bg-white"
          : "h-8 bg-[#f2f4f6] text-xs",
        className,
      )}
    >
      <SearchIcon
        className={cn(
          "shrink-0 text-ink-muted",
          tone === "white" ? "size-4" : "size-3.5",
        )}
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full min-w-0 bg-transparent text-ink outline-none placeholder:text-[#94a3b8]"
      />
    </label>
  );
}

/** Grey segmented control ("All · Dogs · Stud Service"). */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div
      className="inline-flex shrink-0 rounded-lg bg-[#f2f4f6] p-1"
      role="tablist"
    >
      {options.map((o) => (
        <button
          type="button"
          role="tab"
          aria-selected={o.value === value}
          key={o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "rounded-md px-4 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors",
            o.value === value
              ? "bg-white text-brand shadow-xs"
              : "text-ink-muted hover:text-ink",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Pill filter buttons ("All (1,248) · Active · Suspended"). */
export function PillFilters<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {options.map((o) => (
        <button
          type="button"
          key={o.value}
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={cn(
            "h-7 rounded-md px-3.5 text-xs font-medium whitespace-nowrap transition-colors",
            o.value === value
              ? "bg-brand text-white"
              : "text-ink-muted hover:bg-white",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Native select styled like the Figma "All Status" dropdown. */
export function FilterSelect<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  label: string;
}) {
  return (
    <label className="relative inline-flex h-9 shrink-0 items-center rounded-lg border border-[#e5e7eb] bg-white">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="h-full appearance-none bg-transparent pr-9 pl-3.5 text-xs font-medium text-ink outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute right-3 size-4 text-ink-muted" />
    </label>
  );
}

/** Filled, square-ish status badge used in the marketplace tables (Figma: "Under Review" / "Approved"). */
export function MpStatusPill({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  const tone =
    status === "Approved" || status === "Active"
      ? "bg-[#dcfce7] text-[#15803d]"
      : status === "Rejected" || status === "Suspended"
        ? "bg-[#fee2e2] text-[#b91c1c]"
        : "bg-[#fef3c7] text-[#b45309]";
  return (
    <span
      className={cn(
        "inline-flex rounded-md px-3 py-1.5 text-sm leading-4 font-medium whitespace-nowrap",
        tone,
        className,
      )}
    >
      {status}
    </span>
  );
}

/** Uppercase table header cell used by the listing tables. */
export const TH_CLASS =
  "px-5 py-3.5 text-[13px] font-semibold tracking-wide whitespace-nowrap text-[#64748b] uppercase";

export function Thumb({
  src,
  alt,
  size = 32,
  className,
}: {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={cn("shrink-0 rounded-full object-cover", className)}
      style={{ width: size, height: size }}
    />
  );
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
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

/** Suspense fallback for detail routes while params resolve. */
export function DetailFallback() {
  return (
    <div
      className="mx-auto max-w-[1121px] animate-pulse space-y-4"
      aria-busy="true"
    >
      <div className="h-4 w-40 rounded bg-[#e9e7f2]" />
      <div className="h-8 w-72 rounded bg-[#e9e7f2]" />
      <div className="h-64 rounded-xl bg-white" />
      <div className="h-40 rounded-xl bg-white" />
    </div>
  );
}
