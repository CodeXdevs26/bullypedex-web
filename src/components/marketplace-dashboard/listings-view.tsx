"use client";

import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  ListingStatus,
  MyListing,
} from "@/lib/mock/marketplace-dashboard";
import { AddListingButton } from "./dashboard-home";
import { ListingRow } from "./listing-row";
import { useDashboard } from "./store";
import {
  DCard,
  EmptyState,
  FilterPill,
  LoadMoreButton,
  PageHeader,
  SearchField,
} from "./ui";

const CATEGORIES = ["All", "Dogs & Puppies", "Stud Service"] as const;
type Category = (typeof CATEGORIES)[number];

const SORTS = {
  newest: {
    label: "Newest Added",
    fn: (a: MyListing, b: MyListing) => b.createdAt.localeCompare(a.createdAt),
  },
  oldest: {
    label: "Oldest Added",
    fn: (a: MyListing, b: MyListing) => a.createdAt.localeCompare(b.createdAt),
  },
  priceHigh: {
    label: "Price: High to Low",
    fn: (a: MyListing, b: MyListing) => b.price - a.price,
  },
  priceLow: {
    label: "Price: Low to High",
    fn: (a: MyListing, b: MyListing) => a.price - b.price,
  },
  views: {
    label: "Most Viewed",
    fn: (a: MyListing, b: MyListing) => b.views - a.views,
  },
};
type SortKey = keyof typeof SORTS;

function Metric({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="border-b border-slate-100 px-2.5 pt-2 pb-4">
      <p className="text-xs leading-4 font-semibold tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-1 text-2xl leading-8 font-bold text-ink">{value}</p>
    </div>
  );
}

export function matchesCategory(category: Category, c: MyListing["category"]) {
  if (category === "All") return true;
  if (category === "Stud Service") return c === "Stud Service";
  return c !== "Stud Service";
}

const PAGE = 4;

export function ListingsView() {
  const { listings } = useDashboard();
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<Category>("All");
  const [status, setStatus] = React.useState<ListingStatus | "All">("All");
  const [sort, setSort] = React.useState<SortKey>("newest");
  const [shown, setShown] = React.useState(PAGE);

  const count = (s: ListingStatus) =>
    listings.filter((l) => l.status === s).length;
  const q = query.trim().toLowerCase();
  const filtered = listings
    .filter((l) => matchesCategory(category, l.category))
    .filter((l) => status === "All" || l.status === status)
    .filter(
      (l) =>
        !q ||
        [l.name, l.breed, l.variety, l.bpkcId, l.color].some((v) =>
          v.toLowerCase().includes(q),
        ),
    )
    .sort(SORTS[sort].fn);

  const statusFilters: { key: ListingStatus | "All"; label: string }[] = [
    { key: "All", label: "All Statuses" },
    { key: "Active", label: `Active (${count("Active")})` },
    {
      key: "Pending Approval",
      label: `Pending Review (${count("Pending Approval")})`,
    },
  ];
  if (count("Rejected"))
    statusFilters.push({
      key: "Rejected",
      label: `Rejected (${count("Rejected")})`,
    });

  if (count("Archived"))
    statusFilters.push({
      key: "Archived",
      label: `Archived (${count("Archived")})`,
    });

  const views = listings.reduce((s, l) => s + l.views, 0);
  const inquiries = listings.reduce((s, l) => s + l.inquiries, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage Listings"
        subtitle="Manage pedigrees, stud availability, inquiries, and marketplace visibility."
        action={<AddListingButton />}
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Metric label="ACTIVE LISTINGS" value={count("Active")} />
        <Metric label="PENDING REVIEW" value={count("Pending Approval")} />
        <Metric label="TOTAL INQUIRIES" value={inquiries} />
        <Metric label="TOTAL VIEWS (30D)" value={views.toLocaleString()} />
      </div>

      <DCard className="space-y-4 p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <SearchField
            value={query}
            onChange={(v) => {
              setQuery(v);
              setShown(PAGE);
            }}
            placeholder="Search by dog name, microchip, or ID (e.g. BPKC-009921)..."
            className="md:max-w-[472px]"
          />
          <div className="flex gap-2 overflow-x-auto">
            {CATEGORIES.map((c) => (
              <FilterPill
                key={c}
                active={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </FilterPill>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs text-slate-400">Filter status:</span>
            {statusFilters.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setStatus(s.key)}
                aria-pressed={status === s.key}
                className={
                  status === s.key
                    ? "h-6 rounded-md bg-lavender px-2.5 text-xs font-semibold text-brand"
                    : "h-6 rounded-md bg-slate-100 px-2.5 text-xs font-medium text-ink-muted hover:text-ink"
                }
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Sort by:</span>
            <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
              <SelectTrigger
                size="sm"
                className="h-7 min-w-[134px] rounded-md bg-slate-50 text-xs text-slate-700"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(SORTS).map(([k, v]) => (
                  <SelectItem key={k} value={k} className="text-xs">
                    {v.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </DCard>

      {filtered.length === 0 ? (
        <EmptyState
          title="No listings match your filters"
          body="Try a different search term, category or status."
        />
      ) : (
        <div>
          {filtered.slice(0, shown).map((l) => (
            <ListingRow key={l.id} listing={l} />
          ))}
        </div>
      )}
      <LoadMoreButton
        hidden={shown >= filtered.length}
        onClick={() => setShown((n) => n + PAGE)}
      />
    </div>
  );
}
