"use client";

import {
  ArrowDownIcon,
  ChevronRightIcon,
  CrownIcon,
  FileTextIcon,
  LayoutGridIcon,
  ListIcon,
  SearchIcon,
  SearchXIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ACCESS_LINKS } from "@/components/database/access";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  RESOURCE_CATEGORIES,
  RESOURCES,
  type Resource,
  type ResourceCategory,
} from "@/lib/mock/site";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { EyebrowPill } from "./eyebrow";
import { ResourceCard } from "./resource-card";

const PAGE_SIZE = 9;
const SORTS = {
  newest: {
    label: "Newest Listed",
    fn: (a: Resource, b: Resource) =>
      b.publishedAt.localeCompare(a.publishedAt),
  },
  oldest: {
    label: "Oldest Listed",
    fn: (a: Resource, b: Resource) =>
      a.publishedAt.localeCompare(b.publishedAt),
  },
  az: {
    label: "Title A–Z",
    fn: (a: Resource, b: Resource) => a.title.localeCompare(b.title),
  },
  quick: {
    label: "Quickest Read",
    fn: (a: Resource, b: Resource) => a.readMinutes - b.readMinutes,
  },
} as const;
type SortKey = keyof typeof SORTS;

/** "Limit Access" state shown to signed-in Free members (Figma 43665:19666). */
function LimitAccess() {
  const cards = [
    {
      href: ACCESS_LINKS.register,
      icon: FileTextIcon,
      title: "Register a Dog",
      text: "Get 12 months of Full Access after your registration is approved.",
    },
    {
      href: ACCESS_LINKS.buy,
      icon: CrownIcon,
      title: "Full Access",
      text: "$59.99 / year",
    },
  ];
  return (
    <div className="mt-14 flex flex-col gap-5 md:mt-[84px]">
      <h2 className="text-2xl font-semibold text-ink">Limit Access</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {cards.map(({ href, icon: Icon, title, text }) => (
          <Link
            key={href}
            href={href}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-[#eceaf6] bg-white p-6 shadow-[0_10px_30px_-22px_rgba(16,13,37,0.35)] transition-colors hover:border-brand/40"
          >
            <span className="flex items-center gap-5">
              <span className="flex size-[63px] shrink-0 items-center justify-center rounded-full border border-[#e3ddff] bg-lavender text-brand">
                <Icon className="size-8" strokeWidth={1.75} />
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-[19px] font-semibold text-ink">
                  {title}
                </span>
                <span className="max-w-[290px] text-base leading-normal text-ink-muted md:text-[17px]">
                  {text}
                </span>
              </span>
            </span>
            <ChevronRightIcon className="size-6 shrink-0 text-ink transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
    </div>
  );
}

function FiltersPanel({
  draft,
  onToggle,
  onApply,
  onClear,
}: {
  draft: ResourceCategory[];
  onToggle: (c: ResourceCategory) => void;
  onApply: () => void;
  onClear: () => void;
}) {
  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-32">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-ink">Filters</h2>
          {draft.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="text-xs font-semibold text-brand hover:underline"
            >
              Clear
            </button>
          )}
        </div>
        <fieldset className="flex flex-col gap-3">
          <legend className="sr-only">Category</legend>
          {RESOURCE_CATEGORIES.map((c) => {
            const id = `resource-cat-${c}`;
            return (
              <label
                key={c}
                htmlFor={id}
                className="flex cursor-pointer items-center gap-3 text-sm text-ink"
              >
                <Checkbox
                  id={id}
                  checked={draft.includes(c)}
                  onCheckedChange={() => onToggle(c)}
                  className="size-[18px] rounded-[5px] border-[#c9c6d9]"
                />
                {c}
              </label>
            );
          })}
        </fieldset>
      </div>
      <div className="border-t border-[#d9d6e6] px-4 pt-4">
        <button
          type="button"
          onClick={onApply}
          className="h-11 w-full rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Apply Filters
        </button>
      </div>
    </aside>
  );
}

function ResourceRow({ resource }: { resource: Resource }) {
  return (
    <Link
      href={`/resources/${resource.id}`}
      className="group flex items-center gap-4 rounded-2xl border border-[#eceaf6] bg-white p-3 transition-colors hover:border-brand/30"
    >
      <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-36">
        <Image
          src={resource.image}
          alt={resource.title}
          fill
          sizes="144px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <span className="text-xs font-semibold text-brand">
          {resource.category}
        </span>
        <h3 className="line-clamp-1 text-[15px] font-semibold text-ink">
          {resource.title}
        </h3>
        <p className="line-clamp-2 font-jakarta text-xs leading-relaxed text-ink-muted">
          {resource.excerpt}
        </p>
      </div>
      <ChevronRightIcon className="size-5 shrink-0 text-ink-muted group-hover:text-brand" />
    </Link>
  );
}

/** Resources & Guides list (Figma 44403:25032 public, 44466:4741 signed-in, 43665:19666 limited). */
export function ResourcesBrowser() {
  const { user } = useSession();
  const limited = user?.plan === "free";

  const [query, setQuery] = React.useState("");
  const [draft, setDraft] = React.useState<ResourceCategory[]>([]);
  const [applied, setApplied] = React.useState<ResourceCategory[]>([]);
  const [sort, setSort] = React.useState<SortKey>("newest");
  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [visible, setVisible] = React.useState(PAGE_SIZE);
  const [showFilters, setShowFilters] = React.useState(false);

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESOURCES.filter((r) =>
      applied.length ? applied.includes(r.category) : true,
    )
      .filter((r) =>
        q
          ? `${r.title} ${r.excerpt} ${r.category}`.toLowerCase().includes(q)
          : true,
      )
      .sort(SORTS[sort].fn);
  }, [query, applied, sort]);

  const toggle = (c: ResourceCategory) =>
    setDraft((d) => (d.includes(c) ? d.filter((x) => x !== c) : [...d, c]));
  const apply = () => {
    setApplied(draft);
    setVisible(PAGE_SIZE);
    setShowFilters(false);
  };
  const clear = () => {
    setDraft([]);
    setApplied([]);
    setVisible(PAGE_SIZE);
  };

  return (
    <section
      className={cn(
        "container-site pt-28 md:pt-36",
        limited ? "pb-8" : "pb-20 md:pb-24",
      )}
    >
      {/* Header */}
      <div className="flex max-w-[580px] flex-col gap-4">
        <EyebrowPill>Resources</EyebrowPill>
        <h1 className="text-[32px] font-bold tracking-[-0.02em] text-[#111111] md:text-[40px]">
          Resources &amp; Guides
        </h1>
        <p className="text-base leading-normal text-[#737373] md:text-lg">
          Discover expert knowledge on pedigree tracking, responsible breeding
          practices, and comprehensive care guides for the Bully community.
        </p>
      </div>

      {/* Search (not shown on the limited-access frame, Figma web p315) */}
      {!limited && (
        <form
          aria-label="Search resources"
          onSubmit={(e) => {
            e.preventDefault();
            setVisible(PAGE_SIZE);
          }}
          className="mt-8 flex items-center gap-2 rounded-2xl border border-[#eceaf6] bg-white p-2 pl-4 shadow-[0_10px_30px_-20px_rgba(16,13,37,0.35)] md:mt-10"
        >
          <SearchIcon className="size-5 shrink-0 text-ink-muted" />
          <label htmlFor="resource-search" className="sr-only">
            Search resources
          </label>
          <input
            id="resource-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(PAGE_SIZE);
            }}
            placeholder="Search resources, articles, and guides..."
            className="h-12 min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted"
          />
          <button
            type="submit"
            className="h-[46px] shrink-0 rounded-xl bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:px-9"
          >
            Search
          </button>
        </form>
      )}

      {limited ? (
        <LimitAccess />
      ) : (
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[289px_1fr]">
          {/* Filters (drawer-like toggle below lg) */}
          <div className={cn(showFilters ? "block" : "hidden", "lg:block")}>
            <FiltersPanel
              draft={draft}
              onToggle={toggle}
              onApply={apply}
              onClear={clear}
            />
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold text-ink">
                {applied.length || query
                  ? `${results.length} Resource${results.length === 1 ? "" : "s"}`
                  : "Featured Resources"}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowFilters((s) => !s)}
                  className="inline-flex h-[38px] items-center gap-2 rounded-lg border border-[#e6e4ef] bg-white px-3 text-sm text-ink lg:hidden"
                  aria-expanded={showFilters}
                >
                  <SlidersHorizontalIcon className="size-4" />
                  Filters{applied.length ? ` (${applied.length})` : ""}
                </button>
                <Select
                  value={sort}
                  onValueChange={(v) => setSort(v as SortKey)}
                >
                  <SelectTrigger className="h-[38px] w-[206px] rounded-full border-[#151b2e]/60 bg-white font-jakarta text-sm text-[#151b2e] data-[size=default]:h-[38px]">
                    <span className="text-ink-muted">Sort by:</span>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent align="end">
                    {(Object.keys(SORTS) as SortKey[]).map((k) => (
                      <SelectItem key={k} value={k}>
                        {SORTS[k].label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <button
                  type="button"
                  onClick={() =>
                    setView((v) => (v === "grid" ? "list" : "grid"))
                  }
                  aria-label={view === "grid" ? "Show as list" : "Show as grid"}
                  className="flex h-[38px] w-10 items-center justify-center rounded-lg border border-[#e6e4ef] bg-white text-ink transition-colors hover:text-brand"
                >
                  {view === "grid" ? (
                    <ListIcon className="size-4" />
                  ) : (
                    <LayoutGridIcon className="size-4" />
                  )}
                </button>
              </div>
            </div>

            {applied.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {applied.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      const next = applied.filter((x) => x !== c);
                      setApplied(next);
                      setDraft(next);
                    }}
                    className="rounded-full bg-lavender px-3 py-1 text-xs font-semibold text-brand hover:bg-[#e2dcff]"
                  >
                    {c} ✕
                  </button>
                ))}
              </div>
            )}

            {results.length === 0 ? (
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-[#dcd8ee] bg-lavender-soft px-6 py-16 text-center">
                <SearchXIcon className="size-10 text-brand" />
                <p className="text-lg font-semibold text-ink">
                  No matching resources
                </p>
                <p className="text-sm text-ink-muted">
                  Try a different keyword or clear the filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    clear();
                  }}
                  className="mt-2 rounded-lg bg-brand px-5 py-2 text-sm font-semibold text-white"
                >
                  Reset search
                </button>
              </div>
            ) : view === "grid" ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {results.slice(0, visible).map((r) => (
                  <ResourceCard key={r.id} resource={r} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {results.slice(0, visible).map((r) => (
                  <ResourceRow key={r.id} resource={r} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {!limited && results.length > 0 && (
        <div className="mt-12 flex justify-center">
          {visible < results.length ? (
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#f9f5ff] px-5 text-base font-semibold text-[#6941c6] transition-colors hover:bg-[#f1e9ff]"
            >
              <ArrowDownIcon className="size-5" />
              Load more
            </button>
          ) : (
            <p className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#f9f5ff] px-5 text-base font-semibold text-[#6941c6]">
              <ArrowDownIcon className="size-5" />
              End of sample resources
            </p>
          )}
        </div>
      )}
    </section>
  );
}
