"use client";

import { CalendarDaysIcon, SlidersHorizontalIcon } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  EVENT_CATEGORIES,
  EVENTS,
  type EventCategory,
} from "@/lib/mock/events";
import { cn } from "@/lib/utils";

export type EventFilters = {
  types: EventCategory[];
  date: string;
  /** Region/venue filter offered by the 1024 layout ("Location"). */
  region: string;
};
export const EMPTY_FILTERS: EventFilters = { types: [], date: "", region: "" };
/** The discovery page opens with "Dog Show" ticked, as in the Figma frames. */
export const DEFAULT_FILTERS: EventFilters = {
  ...EMPTY_FILTERS,
  types: ["Dog Show"],
};

const REGIONS = Array.from(new Set(EVENTS.map((e) => e.venue)));

/** Date picker that shows "Select" (Figma) and opens the native calendar. */
function DateField({
  id,
  value,
  onChange,
  className,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  const ref = React.useRef<HTMLInputElement>(null);
  const label = value
    ? new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Select";
  return (
    <div
      className={cn(
        "relative flex h-9 w-full items-center justify-between rounded-lg bg-lavender px-3 text-sm focus-within:ring-2 focus-within:ring-brand/40",
        className,
      )}
    >
      <span className={value ? "text-ink" : "text-[#3f3d56]"}>{label}</span>
      <CalendarDaysIcon className="size-4 text-ink-muted" />
      <input
        ref={ref}
        id={id}
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onClick={() => ref.current?.showPicker?.()}
        className="absolute inset-0 cursor-pointer opacity-0"
      />
    </div>
  );
}

type Props = {
  applied: EventFilters;
  onApply: (f: EventFilters) => void;
};

function FilterFields({
  idPrefix,
  draft,
  setDraft,
}: {
  idPrefix: string;
  draft: EventFilters;
  setDraft: React.Dispatch<React.SetStateAction<EventFilters>>;
}) {
  const toggle = (t: EventCategory, on: boolean) =>
    setDraft((d) => ({
      ...d,
      types: on ? [...d.types, t] : d.types.filter((x) => x !== t),
    }));

  return (
    <div className="space-y-6">
      <fieldset className="space-y-3">
        <legend className="mb-3 text-sm leading-5 font-semibold text-ink-muted">
          All Type
        </legend>
        <div className="space-y-2">
          {EVENT_CATEGORIES.map((t) => {
            const id = `${idPrefix}-${t.replace(/\W+/g, "-").toLowerCase()}`;
            return (
              <div key={t} className="flex items-center gap-2">
                <Checkbox
                  id={id}
                  checked={draft.types.includes(t)}
                  onCheckedChange={(v) => toggle(t, v === true)}
                  className="size-4 rounded-[4px] border-[#c9c4d7] data-[state=checked]:border-brand data-[state=checked]:bg-brand"
                />
                <label
                  htmlFor={id}
                  className="cursor-pointer text-sm leading-5 text-ink"
                >
                  {t}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>
      <div className="space-y-3">
        <label
          htmlFor={`${idPrefix}-date`}
          className="block text-sm leading-5 font-semibold text-ink-muted"
        >
          Date
        </label>
        <DateField
          id={`${idPrefix}-date`}
          value={draft.date}
          onChange={(date) => setDraft((d) => ({ ...d, date }))}
        />
      </div>
    </div>
  );
}

/** 1024 layout: boxed filters with type chips and a location select. */
function CompactFilterFields({
  draft,
  setDraft,
}: {
  draft: EventFilters;
  setDraft: React.Dispatch<React.SetStateAction<EventFilters>>;
}) {
  return (
    <>
      <div className="mt-5 flex flex-wrap gap-x-1 gap-y-1.5">
        {EVENT_CATEGORIES.map((t) => {
          const on = draft.types.includes(t);
          return (
            <button
              key={t}
              type="button"
              aria-pressed={on}
              onClick={() =>
                setDraft((d) => ({
                  ...d,
                  types: on ? d.types.filter((x) => x !== t) : [...d.types, t],
                }))
              }
              className={cn(
                "rounded-md px-1.5 py-0.5 text-[13px] transition-colors",
                on
                  ? "bg-lavender font-semibold text-brand"
                  : "text-[#646474] hover:text-ink",
              )}
            >
              {t}
            </button>
          );
        })}
      </div>
      <p className="mt-8 text-[13px] font-semibold text-ink">Location</p>
      <Select
        value={draft.region}
        onValueChange={(v) =>
          setDraft((d) => ({ ...d, region: v === "all" ? "" : v }))
        }
      >
        <SelectTrigger
          aria-label="Location"
          className="mt-3 h-[42px]! w-full rounded-[10px] border border-[#d6d8e1] bg-[#f7f7fb] px-2.5 text-[13px] text-[#646474] shadow-none [&_svg]:hidden"
        >
          <SelectValue placeholder="Select region" />
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectItem value="all">All regions</SelectItem>
          {REGIONS.map((r) => (
            <SelectItem key={r} value={r}>
              {r}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );
}

/** Left "Filters" column (1440: plain column · 1024: boxed); a bottom sheet on mobile; hidden at 768 as in Figma. */
export function EventsFilters({ applied, onApply }: Props) {
  const [draft, setDraft] = React.useState<EventFilters>(applied);
  React.useEffect(() => setDraft(applied), [applied]);

  const clear = () => {
    setDraft(EMPTY_FILTERS);
    onApply(EMPTY_FILTERS);
  };

  const activeCount =
    applied.types.length + (applied.date ? 1 : 0) + (applied.region ? 1 : 0);

  return (
    <>
      {/* Desktop sidebar (1440) */}
      <aside className="hidden xl:block">
        <div className="flex items-center justify-between">
          <h2 className="text-xl leading-7 font-semibold text-ink">Filters</h2>
          <button
            type="button"
            onClick={clear}
            className="text-xs leading-4 font-medium text-brand hover:underline"
          >
            Clear All
          </button>
        </div>
        <div className="mt-[11px]">
          <FilterFields
            idPrefix="ev-filter"
            draft={draft}
            setDraft={setDraft}
          />
        </div>
        <div className="mt-8 border-t border-[#c9c4d7] p-4">
          <Button
            onClick={() => onApply(draft)}
            className="h-11 w-full rounded-lg bg-brand text-sm font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:bg-brand-hover"
          >
            Apply Filters
          </Button>
        </div>
      </aside>

      {/* Boxed filters (1024) */}
      <aside className="hidden self-start rounded-[10px] border border-[#d6d8e1] bg-white px-3.5 pt-4 pb-14 lg:block xl:hidden">
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-bold text-ink">Filters</h2>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={clear}
              className="text-xs font-medium text-brand hover:underline"
            >
              Clear
            </button>
          )}
        </div>
        <CompactFilterFields draft={draft} setDraft={setDraft} />
        <Button
          onClick={() => onApply(draft)}
          className="mt-[30px] h-[46px] w-full rounded-lg bg-brand text-sm font-semibold hover:bg-brand-hover"
        >
          Apply Filters
        </Button>
      </aside>

      {/* Mobile sheet */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            className="h-10 w-fit gap-2 rounded-lg md:hidden"
          >
            <SlidersHorizontalIcon className="size-4" />
            Filters{activeCount > 0 && ` (${activeCount})`}
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="max-h-[85dvh] rounded-t-2xl">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription className="sr-only">
              Filter events by type and date
            </SheetDescription>
          </SheetHeader>
          <div className="overflow-y-auto px-4">
            <FilterFields
              idPrefix="ev-filter-m"
              draft={draft}
              setDraft={setDraft}
            />
          </div>
          <SheetFooter className="flex-row gap-3">
            <Button variant="outline" className="h-11 flex-1" onClick={clear}>
              Clear All
            </Button>
            <SheetClose asChild>
              <Button
                className="h-11 flex-1 bg-brand hover:bg-brand-hover"
                onClick={() => onApply(draft)}
              >
                Apply Filters
              </Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
