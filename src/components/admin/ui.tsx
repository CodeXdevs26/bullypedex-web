/**
 * Shared building blocks for every admin screen (registry + marketplace admin).
 * Styles follow the Figma "Admin" frames: #f7f7f7 page, white rounded-xl panels,
 * #100d25 ink, #67647e secondary text, #4325f5 brand.
 */
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
} from "lucide-react";
import Link from "next/link";
import type React from "react";

import { cn } from "@/lib/utils";

export function AdminPageHeader({
  title,
  description,
  actions,
  back,
  size = "lg",
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  back?: { href: string; label: string };
  /** "md": 24px title / 14px description (Figma Dashboard, Registrations, Pedigree lists). */
  size?: "lg" | "md";
}) {
  return (
    <div className="mb-6 space-y-3">
      {back ? (
        <Link
          href={back.href}
          className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
        >
          <ChevronLeftIcon className="size-4" />
          {back.label}
        </Link>
      ) : null}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1
            className={cn(
              "font-bold tracking-tight text-ink",
              size === "md"
                ? "text-2xl leading-8"
                : "text-2xl sm:text-[28px] sm:leading-9",
            )}
          >
            {title}
          </h1>
          {description ? (
            <p
              className={cn(
                "text-sm text-ink-muted",
                size === "md" ? "mt-0.5" : "mt-1 sm:text-base",
              )}
            >
              {description}
            </p>
          ) : null}
        </div>
        {actions ? (
          <div className="flex flex-wrap items-center gap-3">{actions}</div>
        ) : null}
      </div>
    </div>
  );
}

export function DateChip({
  children = "Apr 25, 2025",
}: {
  children?: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-[#e5e7eb] bg-white px-3.5 py-2 text-sm text-ink-muted">
      <CalendarIcon className="size-4" />
      {children}
    </span>
  );
}

export function Panel({
  className,
  title,
  action,
  children,
  bodyClassName,
}: {
  className?: string;
  title?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  bodyClassName?: string;
}) {
  return (
    <section
      className={cn("rounded-xl border border-[#eef0f4] bg-white", className)}
    >
      {title || action ? (
        <div className="flex items-center justify-between gap-4 px-5 pt-5 pb-4">
          {title ? (
            <h2 className="text-base font-semibold text-ink">{title}</h2>
          ) : (
            <span />
          )}
          {action}
        </div>
      ) : null}
      <div className={cn(title || action ? "px-5 pb-5" : "p-5", bodyClassName)}>
        {children}
      </div>
    </section>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  className,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  hint?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start justify-between rounded-xl border border-[#eef0f4] bg-white p-4",
        className,
      )}
    >
      <div className="space-y-1">
        <p className="text-sm text-ink-muted">{label}</p>
        <p className="text-xl font-semibold text-ink sm:text-2xl">{value}</p>
        {hint ? <p className="text-xs text-ink-muted">{hint}</p> : null}
      </div>
      {icon}
    </div>
  );
}

export type PillTone =
  | "warning"
  | "success"
  | "danger"
  | "info"
  | "neutral"
  | "brand"
  | "purple";

const PILL_TONES: Record<PillTone, string> = {
  warning: "border-[#fde68a] bg-[#fffbeb] text-[#d97706]",
  success: "border-[#bbf7d0] bg-[#f0fdf4] text-[#16a34a]",
  danger: "border-[#fecaca] bg-[#fef2f2] text-[#dc2626]",
  info: "border-[#bfdbfe] bg-[#eff6ff] text-[#2563eb]",
  neutral: "border-[#e5e7eb] bg-[#f9fafb] text-[#4b5563]",
  brand: "border-[#d9d2ff] bg-lavender text-brand",
  purple: "border-[#e9d5ff] bg-[#faf5ff] text-[#9333ea]",
};

/** Maps common status words used across the Figma admin screens to a tone. */
export function toneForStatus(status: string): PillTone {
  const s = status.toLowerCase();
  if (
    /(approved|active|paid|completed|published|resolved|verified|success)/.test(
      s,
    )
  )
    return "success";
  if (/(review|pending|scheduled|processing|draft)/.test(s)) return "warning";
  if (
    /(correction|rejected|failed|suspended|flag|violation|expired|deleted|blocked|refunded)/.test(
      s,
    )
  )
    return "danger";
  if (/(submitted|new|open)/.test(s)) return "info";
  return "neutral";
}

export function StatusPill({
  status,
  tone,
  className,
}: {
  status: string;
  tone?: PillTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
        PILL_TONES[tone ?? toneForStatus(status)],
        className,
      )}
    >
      {status}
    </span>
  );
}

export function SearchInput({
  placeholder = "Search...",
  className,
  ...inputProps
}: { placeholder?: string; className?: string } & Omit<
  React.ComponentProps<"input">,
  "className" | "placeholder"
>) {
  return (
    <label
      className={cn(
        "flex h-10 min-w-0 items-center gap-2 rounded-lg border border-[#e5e7eb] bg-white px-3 text-sm focus-within:border-brand",
        className,
      )}
    >
      <SearchIcon className="size-4 shrink-0 text-ink-muted" />
      <input
        type="search"
        {...inputProps}
        className="w-full min-w-0 bg-transparent outline-none placeholder:text-[#9ca3af]"
        placeholder={placeholder}
      />
    </label>
  );
}

/* ---------- Table primitives ---------- */

export function DataTable({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("w-full overflow-x-auto", className)}>
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  );
}

export function THead({ children }: { children: React.ReactNode }) {
  return (
    <thead className="bg-[#f9fafb] text-xs font-semibold text-ink-muted">
      <tr className="border-y border-[#eef0f4]">{children}</tr>
    </thead>
  );
}

export function Th({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <th className={cn("px-5 py-3 font-semibold whitespace-nowrap", className)}>
      {children}
    </th>
  );
}

export function Tr({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <tr
      className={cn(
        "border-b border-[#eef0f4] last:border-b-0 hover:bg-[#fafafa]",
        className,
      )}
    >
      {children}
    </tr>
  );
}

export function Td({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <td className={cn("px-5 py-3.5 text-ink-muted", className)}>{children}</td>
  );
}

export function Pagination({
  page = 1,
  pages = 5,
  total,
  shown,
}: {
  page?: number;
  pages?: number;
  total?: number;
  shown?: number;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm text-ink-muted">
      <p>
        {total
          ? `Showing ${shown ?? 10} of ${total} results`
          : `Page ${page} of ${pages}`}
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          className="grid size-8 place-items-center rounded-md border border-[#e5e7eb] bg-white"
          aria-label="Previous page"
        >
          <ChevronLeftIcon className="size-4" />
        </button>
        {Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(
          (p) => (
            <button
              type="button"
              key={p}
              className={cn(
                "grid size-8 place-items-center rounded-md border text-sm",
                p === page
                  ? "border-brand bg-brand text-white"
                  : "border-[#e5e7eb] bg-white text-ink",
              )}
            >
              {p}
            </button>
          ),
        )}
        <button
          type="button"
          className="grid size-8 place-items-center rounded-md border border-[#e5e7eb] bg-white"
          aria-label="Next page"
        >
          <ChevronRightIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}

export function DetailRow({
  label,
  value,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium tracking-wide text-ink-muted uppercase">
        {label}
      </p>
      <div className="text-sm font-medium text-ink">{value}</div>
    </div>
  );
}
