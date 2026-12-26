"use client";

/** Building blocks of the mating simulator (Figma 44403:8066 … 44926:8613). */
import {
  ArrowLeftRightIcon,
  DnaIcon,
  PlusIcon,
  SearchIcon,
} from "lucide-react";
import type { DatabaseDog, SimulationResult } from "@/lib/mock/registry";
import { cn } from "@/lib/utils";

export type Role = "sire" | "dam";

export const ROLE = {
  sire: {
    label: "Sire (Male)",
    symbol: "♂",
    tag: "SIRE ♂",
    sex: "Male",
    title: "Search Male Dog",
    sub: "Choose a sire from the database.",
  },
  dam: {
    label: "Dam (Female)",
    symbol: "♀",
    tag: "DAM ♀",
    sex: "Female",
    title: "Search Female Dog",
    sub: "Choose a dam from the database.",
  },
} as const;

const short = (name: string) => name.replace(/^BPX\s+/, "");

export function RoleBadge({ kind }: { kind: Role }) {
  return (
    <span
      className={cn(
        "flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] leading-[17px]",
        kind === "sire"
          ? "border-blue-200/70 bg-blue-50 text-blue-700"
          : "border-rose-200/70 bg-rose-50 text-rose-700",
      )}
    >
      <span className="font-bold">{ROLE[kind].symbol}</span>
      {ROLE[kind].label}
    </span>
  );
}

function Thumb({
  dog,
  kind,
  size,
  tag = true,
}: {
  dog: DatabaseDog;
  kind: Role;
  size: "sm" | "lg";
  tag?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-800",
        size === "sm" ? "h-[77px] w-[83px]" : "size-24",
      )}
    >
      {/* biome-ignore lint/performance/noImgElement: mock photo from /public */}
      <img src={dog.photo} alt="" className="size-full object-cover" />
      {tag && (
        <span
          className={cn(
            "absolute top-2 left-2 rounded px-1.5 py-0.5 text-[9px] leading-[14px] font-extrabold text-white shadow-xs",
            kind === "sire" ? "bg-blue-600" : "bg-rose-600",
          )}
        >
          {ROLE[kind].tag}
        </span>
      )}
    </div>
  );
}

/** Candidate dog card with a Select / Change action. */
export function CandidateCard({
  dog,
  kind,
  wide,
  selected,
  onSelect,
}: {
  dog: DatabaseDog;
  kind: Role;
  wide?: boolean;
  selected?: boolean;
  onSelect: () => void;
}) {
  return (
    <article
      className={cn(
        "flex flex-col gap-3 rounded-2xl border bg-white p-3.5 shadow-xs",
        "border-slate-200",
      )}
    >
      <div className="flex gap-3">
        <Thumb
          dog={dog}
          kind={kind}
          size={wide ? "lg" : "sm"}
          tag={!selected}
        />
        <div className="flex min-w-0 flex-col gap-0.5">
          <h4 className="truncate text-base leading-5 font-extrabold text-ink uppercase">
            {short(dog.name)}
          </h4>
          <p className="text-xs leading-4 font-medium text-ink-muted">
            {dog.breed} • {dog.sex} • {dog.age} {dog.age === 1 ? "Yr" : "Yrs"}
          </p>
          <p className="text-[11px] leading-[17px] text-slate-500">
            Reg: <span className="text-slate-700">{dog.regNo}</span>
          </p>
          {wide && (
            <p className="flex items-center gap-1 py-1 text-[11px] leading-[17px] font-medium text-ink-muted">
              <span className="size-1.5 rounded-full bg-slate-400" /> Kennel:{" "}
              {dog.kennel}
            </p>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={onSelect}
        className={cn(
          "flex h-[38px] items-center justify-center gap-2 rounded-3xl border text-xs leading-4 font-bold transition-colors",
          "border-brand bg-white text-brand hover:bg-lavender-soft",
        )}
      >
        {selected ? (
          `Change ${kind === "sire" ? "Sire" : "Dam"}`
        ) : (
          <>
            <PlusIcon className="size-4" /> Select{" "}
            {kind === "sire" ? "Sire" : "Dam"}
          </>
        )}
      </button>
    </article>
  );
}

export function SearchPill({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <label className="relative block">
      <span className="sr-only">{placeholder}</span>
      <SearchIcon className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-muted" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-9 w-full rounded-3xl bg-[#f2f5f9] pr-3 pl-9 text-xs text-slate-700 shadow-xs outline-none placeholder:text-ink-muted focus-visible:ring-2 focus-visible:ring-brand/30"
      />
    </label>
  );
}

/** Avatar used in the simulating + result views. */
export function PairAvatar({
  dog,
  kind,
  size = "lg",
}: {
  dog: DatabaseDog;
  kind: Role;
  size?: "lg" | "sm";
}) {
  const lg = size === "lg";
  return (
    <div className="relative shrink-0">
      {/* biome-ignore lint/performance/noImgElement: mock photo from /public */}
      <img
        src={dog.photo}
        alt={dog.name}
        className={cn(
          "object-cover shadow-[0_2px_4px_rgba(0,0,0,0.05)]",
          lg ? "size-[100px] rounded-[22px]" : "size-14 rounded-xl",
        )}
      />
      <span
        className={cn(
          "absolute flex items-center justify-center rounded-full font-bold text-white",
          kind === "sire" ? "bg-blue-600" : "bg-rose-500",
          lg
            ? "-right-3 -bottom-3 size-9 text-lg"
            : "-right-1.5 -bottom-1.5 size-5 text-[10px]",
        )}
      >
        {ROLE[kind].symbol}
      </span>
    </div>
  );
}

function SimAvatar({ dog, kind }: { dog: DatabaseDog; kind: Role }) {
  return (
    <div className="relative shrink-0 rounded-[26px] border-[3px] border-[#dbe5fb] bg-white p-[3px]">
      {/* biome-ignore lint/performance/noImgElement: mock photo from /public */}
      <img
        src={dog.photo}
        alt={dog.name}
        className="size-[88px] rounded-[22px] object-cover"
      />
      <span
        className={cn(
          "absolute -right-3 -bottom-3 flex size-9 items-center justify-center rounded-full text-base text-white",
          kind === "sire" ? "bg-blue-600" : "bg-rose-500",
        )}
      >
        {ROLE[kind].symbol}
      </span>
    </div>
  );
}

/** "Simulating" screen (website PDF p.206). */
export function SimulatingView({
  sire,
  dam,
  progress,
}: {
  sire: DatabaseDog;
  dam: DatabaseDog;
  progress: number;
}) {
  const name = (dog: DatabaseDog, kind: Role) => (
    <p className="text-center font-jakarta text-lg leading-7 font-bold whitespace-nowrap text-indigo-950 sm:text-[22px]">
      {short(dog.name).toUpperCase()}{" "}
      <span
        className={cn(
          "font-medium",
          kind === "sire" ? "text-[#6a4cf0]" : "text-[#e0287a]",
        )}
      >
        ({kind} {ROLE[kind].symbol})
      </span>
    </p>
  );
  return (
    <section className="flex flex-col gap-3">
      <h1 className="text-2xl leading-9 font-extrabold text-ink">
        Mating Simulator
      </h1>
      <div className="relative mx-auto flex w-full max-w-[540px] items-start justify-between pt-2">
        <span className="absolute top-[84px] right-[70px] left-[70px] h-[5px] rounded-full bg-linear-to-r from-blue-300 via-purple-500 to-blue-300 opacity-85" />
        <div className="relative flex w-[110px] flex-col items-center gap-6">
          <SimAvatar dog={sire} kind="sire" />
          {name(sire, "sire")}
        </div>
        <div className="relative flex flex-col items-center gap-3 pt-1">
          <span className="flex size-[78px] items-center justify-center rounded-full border-2 border-indigo-100 bg-white shadow-[0_4px_7px_rgba(0,0,0,0.08),0_7px_11px_rgba(0,0,0,0.08)]">
            <DnaIcon className="size-8 animate-pulse text-brand" />
          </span>
          <span className="rounded-full border-2 border-indigo-100 bg-indigo-50 px-4 py-0.5 text-base font-semibold tracking-[3px] text-brand sm:text-lg">
            SIMULATING
          </span>
        </div>
        <div className="relative flex w-[110px] flex-col items-center gap-6">
          <SimAvatar dog={dam} kind="dam" />
          {name(dam, "dam")}
        </div>
      </div>
      <div className="flex flex-col items-center gap-2 px-2 pt-4 pb-1 text-center">
        <h2 className="text-2xl leading-8 font-extrabold tracking-[-0.6px] text-indigo-950">
          Analyzing Pairing
        </h2>
        <p className="max-w-[290px] font-jakarta text-sm text-ink-muted">
          Reviewing available pedigree and genetic information...
        </p>
      </div>
      <div className="flex flex-col gap-2 rounded-2xl border border-slate-200/80 bg-white px-4 pt-5 pb-4">
        <div className="flex items-center justify-between text-xs leading-4">
          <span className="font-semibold tracking-[0.3px] text-ink-muted">
            ANALYSIS PROGRESS
          </span>
          <span className="font-jakarta font-bold text-brand">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-slate-100 p-0.5">
          <div
            className="h-1.5 rounded-full bg-linear-to-r from-indigo-600 via-indigo-400 to-indigo-600 transition-[width] duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </section>
  );
}

/** "Breeding Compatibility" results (Figma 44926:8613). */
export function ResultView({
  sire,
  dam,
  result,
}: {
  sire: DatabaseDog;
  dam: DatabaseDog;
  result: SimulationResult;
}) {
  const tagCls =
    "rounded px-1.5 py-0.5 font-jakarta text-[10px] leading-[15px] font-bold";
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-2xl leading-9 font-extrabold text-ink">
        Breeding Compatibility
      </h2>

      <div className="flex w-full max-w-[497px] items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
        <div className="flex min-w-0 items-center gap-3">
          <PairAvatar dog={sire} kind="sire" size="sm" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-sm font-bold tracking-[-0.35px] text-ink uppercase">
                {short(sire.name)}
              </span>
              <span className={cn(tagCls, "bg-blue-50 text-blue-600")}>
                SIRE
              </span>
            </div>
            <p className="text-[11px] font-medium text-ink-muted">
              {sire.breed}
            </p>
            <p className="font-mono text-[10px] text-slate-400">
              #{sire.regNo}
            </p>
          </div>
        </div>
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-slate-200/80 bg-slate-50 text-ink-muted">
          <ArrowLeftRightIcon className="size-4" />
        </span>
        <div className="flex min-w-0 items-center gap-3">
          <div className="min-w-0 text-right">
            <div className="flex items-center justify-end gap-1.5">
              <span className={cn(tagCls, "bg-rose-50 text-rose-600")}>
                DAM
              </span>
              <span className="truncate text-sm font-bold tracking-[-0.35px] text-ink uppercase">
                {short(dam.name)}
              </span>
            </div>
            <p className="text-[11px] font-medium text-ink-muted">
              {dam.breed}
            </p>
            <p className="font-mono text-[10px] text-slate-400">#{dam.regNo}</p>
          </div>
          <PairAvatar dog={dam} kind="dam" size="sm" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1 p-1">
          <div className="flex items-center gap-2">
            <span className="h-4 w-1.5 rounded-full bg-brand" />
            <h3 className="text-xs leading-4 font-bold text-ink">
              ILLUSTRATIVE RESULTS — NOT VALIDATED
            </h3>
          </div>
          <p className="px-3.5 font-jakarta text-xs leading-4 text-ink-muted">
            Sample percentages for layout demonstration only.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <h4 className="text-sm leading-5 font-bold text-ink">
              Predicted Coat Colors
            </h4>
            <span className="text-xs font-medium text-slate-400">
              {result.colors.length} Expected Variants
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            {result.colors.map((c) => (
              <div
                key={c.name}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3.5"
              >
                <span
                  className="size-9 shrink-0 rounded-lg shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]"
                  style={{ background: c.swatch }}
                />
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-center justify-between text-xs leading-4 font-bold text-ink">
                    <span>{c.name}</span>
                    <span className="font-jakarta">{c.percent}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full"
                      style={{ width: `${c.percent}%`, background: c.bar }}
                    />
                  </div>
                  <span className="font-jakarta text-[10px] text-slate-400">
                    Estimated possibility: {c.percent}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 py-1">
          <h4 className="px-1 text-sm leading-5 font-bold text-ink">
            Predicted Traits
          </h4>
          <div className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-white px-3.5 pt-3 pb-3.5">
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold text-ink-muted">
                COAT PATTERN
              </span>
              <div className="flex flex-wrap gap-2">
                {result.patterns.map((p) => (
                  <span
                    key={p}
                    className="rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-1 text-xs font-semibold text-ink"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-1 border-t border-slate-100 pt-2">
              <span className="text-[11px] font-semibold text-ink-muted">
                PHYSICAL TRAITS
              </span>
              <p className="max-w-[360px] text-xs leading-5 font-medium text-slate-700">
                {result.physical}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3.5 rounded-2xl border border-slate-100 bg-white p-4">
          <div className="flex items-center justify-between gap-4">
            <h4 className="font-jakarta text-xs font-bold text-ink">
              PEDIGREE OVERVIEW &amp; LINEAGE
            </h4>
            {result.sharedAncestor && (
              <span className="rounded-md border border-purple-100 bg-lavender px-2 py-0.5 font-jakarta text-[10px] font-semibold text-purple-700">
                Gen {result.sharedAncestor.generation} Overlap
              </span>
            )}
          </div>
          {(["sire", "dam"] as const).map((kind) => {
            const line = kind === "sire" ? result.sireLine : result.damLine;
            return (
              <div
                key={kind}
                className="flex flex-col gap-1 rounded-xl border border-slate-100 bg-slate-50 p-2.5"
              >
                <span
                  className={cn(
                    "text-[11px] font-bold",
                    kind === "sire" ? "text-blue-700" : "text-rose-600",
                  )}
                >
                  {ROLE[kind].symbol} {kind.toUpperCase()} LINE:
                </span>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  {line.map((a, i) => (
                    <span
                      key={`${a.name}-${i}`}
                      className="flex items-center gap-1.5"
                    >
                      {i > 0 && <span className="text-slate-300">›</span>}
                      <span
                        className={
                          i === 0
                            ? "font-bold text-ink"
                            : "font-medium text-slate-700"
                        }
                      >
                        {a.name}
                      </span>
                      {a.tag && (
                        <span className="font-jakarta text-[10px] text-slate-400">
                          ({a.tag})
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
          <div className="flex flex-col gap-1.5 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] font-bold text-indigo-950">
                {result.sharedAncestor
                  ? "Potential Shared Ancestry Identified"
                  : "No Shared Ancestry Found"}
              </span>
              <span className="rounded bg-white px-2 py-0.5 font-jakarta text-[10px] font-semibold text-brand">
                COI {result.coi}%
              </span>
            </div>
            <p className="max-w-[420px] font-jakarta text-[11px] leading-[18px] text-indigo-900/80">
              {result.sharedAncestor
                ? `Found 1 common ancestor in generation ${result.sharedAncestor.generation} (${result.sharedAncestor.name} #${result.sharedAncestor.regNo}). Inbreeding coefficient estimated at ${result.coi}%.`
                : `No common ancestors found in the documented generations. Inbreeding coefficient estimated at ${result.coi}%.`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
