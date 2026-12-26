"use client";

import { ArrowDown, ArrowLeft, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type React from "react";
import { cn } from "@/lib/utils";

/** White card used across the dashboard (Figma "Background+Border+Shadow"). */
export function DCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(16,13,37,0.05)]",
        className,
      )}
      {...props}
    />
  );
}

export function PageHeader({
  title,
  subtitle,
  action,
  size = "lg",
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1
          className={cn(
            "font-semibold tracking-tight text-ink",
            size === "lg"
              ? "text-[26px] leading-9 sm:text-[30px]"
              : "text-2xl leading-8",
          )}
        >
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-1 text-sm leading-5 text-ink-muted">{subtitle}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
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
    <Link
      href={href}
      className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline"
    >
      <ArrowLeft className="size-4" />
      {children}
    </Link>
  );
}

export function SearchField({
  value,
  onChange,
  placeholder,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  className?: string;
}) {
  return (
    <label className={cn("relative block w-full", className)}>
      <span className="sr-only">{placeholder}</span>
      <Search className="pointer-events-none absolute top-1/2 left-4 size-3.5 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-[43px] w-full rounded-lg border border-slate-200 bg-slate-50 pr-4 pl-10 text-sm text-ink outline-none placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/15"
      />
    </label>
  );
}

export function FilterPill({
  active,
  onClick,
  children,
  tone = "default",
  size = "md",
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  tone?: "default" | "danger";
  size?: "sm" | "md";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border font-medium whitespace-nowrap transition-colors",
        size === "md" ? "h-[30px] px-4 text-xs" : "h-[26px] px-3 text-[11px]",
        active
          ? "border-brand bg-brand text-white"
          : cn(
              "border-slate-200 bg-white hover:border-brand/40 hover:text-brand",
              tone === "danger" ? "text-rose-600" : "text-ink-muted",
            ),
      )}
    >
      {children}
    </button>
  );
}

export function LoadMoreButton({
  onClick,
  hidden,
}: {
  onClick: () => void;
  hidden?: boolean;
}) {
  if (hidden) return null;
  return (
    <div className="flex justify-center">
      <button
        type="button"
        onClick={onClick}
        className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#f9f5ff] px-5 text-base font-semibold text-[#6941c6] transition-colors hover:bg-[#f4ebff]"
      >
        <ArrowDown className="size-5" />
        Load more
      </button>
    </div>
  );
}

/** 96px listing thumbnail with the "1/4" photo counter overlay. */
export function ListingThumb({
  src,
  alt,
  count,
  size = 96,
}: {
  src: string;
  alt: string;
  count?: number;
  size?: number;
}) {
  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-lg bg-photo-pink"
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={`${size}px`}
        className="object-cover"
      />
      {count && count > 1 ? (
        <span className="absolute right-1 bottom-1 rounded bg-black/60 px-1.5 py-0.5 text-[9px] leading-[14px] font-medium text-white">
          1/{count}
        </span>
      ) : null}
    </div>
  );
}

type Tone = "green" | "amber" | "rose" | "brand" | "slate" | "purple" | "red";

const TONES: Record<Tone, { box: string; dot: string }> = {
  green: {
    box: "bg-emerald-50 text-emerald-700 border-emerald-100",
    dot: "bg-emerald-500",
  },
  amber: {
    box: "bg-amber-50 text-amber-800 border-amber-100",
    dot: "bg-amber-500",
  },
  rose: { box: "bg-rose-50 text-rose-700 border-rose-100", dot: "bg-rose-500" },
  red: {
    box: "bg-[#ffdad6] text-[#93000a] border-[#ffdad6]",
    dot: "bg-[#ba1a1a]",
  },
  brand: { box: "bg-lavender text-brand border-lavender", dot: "bg-brand" },
  purple: { box: "bg-[#efe6fa] text-brand border-[#cfb4eb]", dot: "bg-brand" },
  slate: {
    box: "bg-slate-100 text-ink-muted border-slate-100",
    dot: "bg-slate-400",
  },
};

export function Chip({
  tone = "brand",
  dot,
  icon,
  children,
  className,
}: {
  tone?: Tone;
  dot?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const t = TONES[tone];
  return (
    <span
      className={cn(
        "inline-flex h-[21px] shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-[11px] leading-4 font-medium whitespace-nowrap",
        t.box,
        className,
      )}
    >
      {dot ? <span className={cn("size-1.5 rounded-full", t.dot)} /> : null}
      {icon}
      {children}
    </span>
  );
}

/** Square tag such as "STUD" / "PUPPY" in inquiry & report cards. */
export function Tag({
  children,
  tone = "brand",
}: {
  children: React.ReactNode;
  tone?: "brand" | "green" | "slate";
}) {
  return (
    <span
      className={cn(
        "inline-flex h-[18px] shrink-0 items-center rounded px-2 text-[11px] leading-[14px] font-semibold uppercase",
        tone === "brand" && "bg-lavender text-brand",
        tone === "green" && "bg-emerald-50 text-[#005338]",
        tone === "slate" && "bg-[#eceef0] text-ink",
      )}
    >
      {children}
    </span>
  );
}

export function Avatar({
  src,
  initials,
  size = 48,
  className,
}: {
  src?: string;
  initials: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-lavender font-semibold text-brand",
        className,
      )}
      style={{ width: size, height: size, fontSize: size / 3.2 }}
    >
      {src ? (
        <Image
          src={src}
          alt={initials}
          fill
          sizes={`${size}px`}
          className="object-cover"
        />
      ) : (
        initials
      )}
    </span>
  );
}

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body?: string;
  action?: React.ReactNode;
}) {
  return (
    <DCard className="flex flex-col items-center gap-2 px-6 py-12 text-center">
      <p className="text-base font-semibold text-ink">{title}</p>
      {body ? <p className="max-w-md text-sm text-ink-muted">{body}</p> : null}
      {action ? <div className="mt-3">{action}</div> : null}
    </DCard>
  );
}
