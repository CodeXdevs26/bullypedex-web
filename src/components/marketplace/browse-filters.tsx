"use client";

import { MapPin } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BREEDS } from "@/lib/mock/core";
import { AGE_OPTIONS, LOCATION_OPTIONS } from "@/lib/mock/marketplace";

export type FilterState = {
  breeds: string[];
  minPrice: string;
  maxPrice: string;
  age: string;
  location: string;
  sex: "" | "Male" | "Female";
};

export const EMPTY_FILTERS: FilterState = {
  breeds: [],
  minPrice: "",
  maxPrice: "",
  age: "",
  location: "",
  sex: "",
};

function PriceInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <label className="flex h-9 min-w-0 flex-1 items-center gap-1.5 rounded-[6px] bg-lavender px-2.5 focus-within:ring-2 focus-within:ring-brand/30">
      <span className="font-jakarta text-sm text-ink-muted">$</span>
      <input
        inputMode="numeric"
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/[^\d]/g, ""))}
        placeholder={placeholder}
        aria-label={`${placeholder} price`}
        className="w-full min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted"
      />
    </label>
  );
}

/** Left "Filters" column of the browse page (Figma 44403:21014 → Main Content Area). */
export function BrowseFilters({
  value,
  onChange,
  onApply,
  onClear,
}: {
  value: FilterState;
  onChange: (v: FilterState) => void;
  onApply: () => void;
  onClear: () => void;
}) {
  const set = <K extends keyof FilterState>(k: K, v: FilterState[K]) =>
    onChange({ ...value, [k]: v });
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-ink">Filters</h2>
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-medium text-brand hover:underline"
        >
          Clear All
        </button>
      </div>

      <div className="mt-4">
        <h3 className="text-[15px] font-medium text-ink">Breed</h3>
        <div className="mt-3 flex flex-col gap-2.5">
          {BREEDS.map((b) => {
            const checked = value.breeds.includes(b);
            return (
              <label
                key={b}
                htmlFor={`breed-${b}`}
                className="flex cursor-pointer items-center gap-3 text-sm text-[#374151]"
              >
                <Checkbox
                  id={`breed-${b}`}
                  checked={checked}
                  onCheckedChange={(c) =>
                    set(
                      "breeds",
                      c
                        ? [...value.breeds, b]
                        : value.breeds.filter((x) => x !== b),
                    )
                  }
                  className="size-[18px] rounded-[4px] border-[#d1d5db]"
                />
                <span className={checked ? "text-[#1f2937]" : undefined}>
                  {b}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-sm font-medium text-ink-muted">Price Range</h3>
        <div className="mt-2.5 flex items-center gap-2">
          <PriceInput
            value={value.minPrice}
            onChange={(v) => set("minPrice", v)}
            placeholder="Min"
          />
          <span className="font-jakarta text-ink-muted">-</span>
          <PriceInput
            value={value.maxPrice}
            onChange={(v) => set("maxPrice", v)}
            placeholder="Max"
          />
        </div>
      </div>

      <div className="mt-5">
        <h3 className="text-sm font-medium text-ink">Age</h3>
        <Select
          value={value.age}
          onValueChange={(v) => set("age", v === "any" ? "" : v)}
        >
          <SelectTrigger className="mt-2.5 h-[46px]! w-full rounded-[8px] border-[#e2e8f0] bg-white px-4 text-sm text-[#191c1e] shadow-none">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any age</SelectItem>
            {AGE_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-5">
        <h3 className="text-xs font-semibold text-ink">Location</h3>
        <Select
          value={value.location || "any"}
          onValueChange={(v) => set("location", v === "any" ? "" : v)}
        >
          <SelectTrigger className="mt-2 h-10! w-full rounded-[8px] border-[#e2e8f0] bg-[#f8fafc] px-3 text-sm text-ink-muted shadow-none">
            <span className="flex items-center gap-2">
              <MapPin className="size-4 text-[#94a3b8]" />
              <SelectValue placeholder="Any Location" />
            </span>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any Location</SelectItem>
            {LOCATION_OPTIONS.map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-5">
        <h3 className="text-xs font-semibold text-ink">Sex</h3>
        <RadioGroup
          value={value.sex}
          onValueChange={(v) => set("sex", v as FilterState["sex"])}
          className="mt-2.5 flex gap-6"
        >
          {(["Male", "Female"] as const).map((s) => (
            <label
              key={s}
              htmlFor={`sex-${s}`}
              className="flex cursor-pointer items-center gap-2 text-sm text-ink"
            >
              <RadioGroupItem
                id={`sex-${s}`}
                value={s}
                className="size-4 border-[#cbd5e1]"
              />
              {s}
            </label>
          ))}
        </RadioGroup>
      </div>

      <div className="mt-6 border-t border-[#e5e7eb] pt-4">
        <button
          type="button"
          onClick={onApply}
          className="mx-auto flex h-[42px] w-full max-w-[256px] items-center justify-center rounded-[6px] bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
}
