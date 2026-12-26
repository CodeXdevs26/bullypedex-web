"use client";

import { ChevronDownIcon } from "lucide-react";
import React from "react";

import { cn } from "@/lib/utils";

export type DonutSlice = { label: string; value: number; color: string };

/** Registration Overview donut from the admin dashboard (SVG, no chart lib). */
export function DonutChart({
  slices,
  centerLabel = "Total Applications",
  size = 180,
  thickness = 22,
}: {
  slices: DonutSlice[];
  centerLabel?: string;
  size?: number;
  thickness?: number;
}) {
  const total = slices.reduce((s, x) => s + x.value, 0);
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="space-y-6">
      <div className="relative mx-auto" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          role="img"
          aria-label={centerLabel}
        >
          {slices.map((s) => {
            const len = (s.value / total) * c;
            const el = (
              <circle
                key={s.label}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth={thickness}
                strokeDasharray={`${len} ${c - len}`}
                strokeDashoffset={-offset}
              />
            );
            offset += len;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 grid place-content-center text-center">
          <p className="text-[10px] text-ink-muted">{centerLabel}</p>
          <p className="text-2xl font-semibold text-ink">{total}</p>
        </div>
      </div>
      <ul className="space-y-1.5 border-t border-[#eef0f4] pt-4 text-sm">
        {slices.map((s) => (
          <li key={s.label} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-ink">
              <span
                className="size-2.5 rounded-full"
                style={{ background: s.color }}
              />
              {s.label}
            </span>
            <span className="text-ink">
              {s.value}
              <span className="text-ink-muted">
                {" "}
                ({Math.round((s.value / total) * 100)}%)
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

/** "Revenue Overview — Yearly analysis" bar chart. Hover/click a bar to focus it. */
export function RevenueBarChart({
  values,
  initialActive = 7,
  height = 220,
  title = "Revenue Overview",
  subtitle = "Yearly  analysis",
}: {
  values: number[];
  initialActive?: number;
  height?: number;
  title?: string;
  subtitle?: string;
}) {
  const [active, setActive] = React.useState(initialActive);
  const max = Math.max(...values);

  return (
    <div>
      <div className="mb-6 flex items-start justify-between">
        <div>
          <p className="text-base font-semibold text-ink">{title}</p>
          <p className="text-xs text-ink-muted">{subtitle}</p>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold text-ink">
          Yearly
          <span className="inline-flex items-center gap-1 rounded-full bg-[#222] px-3 py-1.5 text-white shadow">
            2025 <ChevronDownIcon className="size-3.5" />
          </span>
        </div>
      </div>
      <div className="flex items-end justify-between gap-2" style={{ height }}>
        {values.map((v, i) => {
          const h = Math.max(12, (v / max) * (height - 50));
          const isActive = i === active;
          return (
            <button
              type="button"
              key={MONTHS[i]}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="relative flex h-full flex-1 flex-col items-center justify-end"
              aria-label={`${MONTHS[i]}: $${v.toLocaleString()}`}
            >
              {isActive ? (
                <span
                  className="absolute z-10 rounded-lg bg-[#333]/95 px-3 py-1.5 text-center whitespace-nowrap text-white shadow-lg"
                  style={{ bottom: h + 10 }}
                >
                  <span className="block text-[10px] text-white/70">
                    Revenue
                  </span>
                  <span className="text-sm font-semibold">
                    ${v.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </span>
              ) : null}
              <span
                className={cn(
                  "w-full max-w-8 rounded-t-md transition-all",
                  isActive
                    ? "bg-gradient-to-b from-[#7c3aed] to-[#7dd3fc]"
                    : "bg-gradient-to-b from-[#e5e7eb] to-[#f5f7ff]",
                )}
                style={{ height: h }}
              />
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex justify-between gap-2">
        {MONTHS.map((m, i) => (
          <span
            key={m}
            className={cn(
              "flex-1 text-center text-[10px] font-medium",
              i === active ? "text-brand" : "text-ink-muted",
            )}
          >
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
