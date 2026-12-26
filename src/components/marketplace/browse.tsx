"use client";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Search,
  SlidersHorizontal,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  AGE_OPTIONS,
  DEMO_MARKETPLACE_LISTINGS,
  findSeller,
  type Listing,
  type ListingType,
  SORT_OPTIONS,
  type SortValue,
} from "@/lib/mock/marketplace";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import {
  BrowseFilters,
  EMPTY_FILTERS,
  type FilterState,
} from "./browse-filters";
import type { BrowseCategory } from "./landing";
import { ListingCard } from "./listing-card";

const PAGE_SIZE = 6;

const TABS: { id: BrowseCategory; label: string; type?: ListingType }[] = [
  { id: "all", label: "All" },
  { id: "puppies", label: "Puppies", type: "Puppy" },
  { id: "adult", label: "Adult Dogs", type: "Adult" },
  { id: "stud", label: "Stud Services", type: "Stud" },
];

function applyFilters(
  list: Listing[],
  f: FilterState,
  tab: BrowseCategory,
  query: string,
  sort: SortValue,
) {
  const type = TABS.find((t) => t.id === tab)?.type;
  const q = query.trim().toLowerCase();
  const min = f.minPrice ? Number(f.minPrice) : null;
  const max = f.maxPrice ? Number(f.maxPrice) : null;
  const age = AGE_OPTIONS.find((a) => a.value === f.age);
  const out = list.filter((l) => {
    if (type && l.type !== type) return false;
    if (f.breeds.length && !f.breeds.includes(l.breed)) return false;
    if (f.sex && l.sex !== f.sex) return false;
    if (f.location && l.stateName !== f.location) return false;
    if (age && !age.test(l.ageMonths)) return false;
    if (min != null || max != null) {
      if (l.price == null) return false;
      if (min != null && l.price < min) return false;
      if (max != null && l.price > max) return false;
    }
    if (q) {
      const hay =
        `${l.name} ${l.breed} ${l.subtitle} ${l.city} ${l.state} ${l.stateName} ${findSeller(l.sellerId)?.kennel ?? ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const price = (l: Listing) => l.price ?? l.studFee ?? 0;
  return out.sort((a, b) => {
    switch (sort) {
      case "newest":
        return b.createdAt.localeCompare(a.createdAt);
      case "price-asc":
        return price(a) - price(b);
      case "price-desc":
        return price(b) - price(a);
      default:
        // featured first, then curated (mock array) order; Array.sort is stable
        return Number(b.featured) - Number(a.featured);
    }
  });
}

/** Browse listings (Figma 44403:21014 public · 44386:41852 signed-in · 44386:43136 premium). */
export function MarketplaceBrowse({
  initialTab = "all",
  onRequireAuth,
}: {
  initialTab?: BrowseCategory;
  onRequireAuth: () => void;
}) {
  const { user } = useSession();
  const premium = user?.role === "breeder";
  const [tab, setTab] = useState<BrowseCategory>(initialTab);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortValue>("featured");
  const [draft, setDraft] = useState<FilterState>(EMPTY_FILTERS);
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [sheetOpen, setSheetOpen] = useState(false);

  const results = useMemo(
    () =>
      // Every browse view (public, member, premium) shows the six demo listings (4 / 1 / 1).
      applyFilters(DEMO_MARKETPLACE_LISTINGS, filters, tab, query, sort),
    [filters, tab, query, sort],
  );
  const shown = results.slice(0, visible);

  const resetPaging = () => setVisible(PAGE_SIZE);
  const apply = () => {
    setFilters(draft);
    resetPaging();
    setSheetOpen(false);
  };
  const clear = () => {
    setDraft(EMPTY_FILTERS);
    setFilters(EMPTY_FILTERS);
    resetPaging();
  };
  const scrollToListings = () =>
    document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" });

  const linkCls =
    "inline-flex items-center gap-1 text-sm font-medium text-brand";
  const filterPanel = (
    <BrowseFilters
      value={draft}
      onChange={setDraft}
      onApply={apply}
      onClear={clear}
    />
  );

  return (
    <main className="container-site pt-24 pb-16 md:pt-[136px] lg:pt-[163px] lg:pb-[50px]">
      {/* Header */}
      <section>
        <span className="inline-flex h-[33px] items-center rounded-full border border-brand px-4 text-xs font-medium text-brand">
          Marketplace
        </span>
        <h1 className="mt-6 text-[32px] font-semibold leading-tight text-[#111111] sm:text-[40px] sm:leading-[48px]">
          Bully Pedex Marketplace
        </h1>
        <p className="mt-4 text-base text-[#737373] sm:mt-6 sm:text-lg">
          Find your next companion. Browse puppies, adult dogs and stud
          services.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4 sm:mt-10">
          <button
            type="button"
            onClick={scrollToListings}
            className="inline-flex h-11 items-center gap-3 rounded-[6px] bg-brand px-6 text-sm font-semibold text-white shadow-[0_8px_16px_rgba(67,37,245,0.28)] transition-colors hover:bg-brand-hover"
          >
            Browse Listings <ArrowRight className="size-4" />
          </button>
          {premium ? (
            <Link
              href="/marketplace/plans"
              className={cn(linkCls, "underline underline-offset-4")}
            >
              View Breeder Plans <ArrowUpRight className="size-4" />
            </Link>
          ) : (
            <Link
              href="/marketplace/plans"
              className={cn(linkCls, "underline underline-offset-4")}
            >
              Become a Seller <ArrowUpRight className="size-4" />
            </Link>
          )}
          {user && (
            <Link
              href="/marketplace/dashboard"
              className={cn(
                linkCls,
                "font-semibold text-[#6409c2] hover:underline",
              )}
            >
              Seller Dashboard <ArrowUpRight className="size-4" />
            </Link>
          )}
        </div>
      </section>

      {/* Search */}
      <form
        className="mt-10 flex h-[66px] items-center gap-3 rounded-[8px] bg-white py-2.5 pr-2.5 pl-4 shadow-[0_4px_20px_rgba(16,13,37,0.10)] sm:mt-14"
        onSubmit={(e) => {
          e.preventDefault();
          resetPaging();
          scrollToListings();
        }}
      >
        <Search className="size-5 shrink-0 text-ink-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            resetPaging();
          }}
          placeholder="Search puppies, dogs or breeders"
          aria-label="Search listings"
          className="h-full min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted"
        />
        <button
          type="submit"
          className="h-[46px] shrink-0 rounded-[6px] bg-brand px-6 text-sm font-medium text-white transition-colors hover:bg-brand-hover sm:w-[111px]"
        >
          Search
        </button>
      </form>

      {premium && (
        <div className="mt-9 flex h-[42px] w-full max-w-[294px] items-center gap-2 rounded-[6px] bg-[#f7f1fe] px-3.5 text-sm font-semibold text-[#6409c2]">
          Premium Breeder <span className="size-1 rounded-full bg-[#6409c2]" />{" "}
          Active
        </div>
      )}

      {/* Shop with confidence */}
      <div
        className={cn(
          "flex items-center gap-3 rounded-[8px] bg-[#eeebfc] px-3 py-3",
          premium ? "mt-10 lg:mt-[66px]" : "mt-10 lg:mt-[64px]",
        )}
      >
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#ded8fb]">
          <Video className="size-5 fill-brand text-brand" />
        </span>
        <div>
          <p className="text-base font-semibold text-ink">
            Shop With Confidence
          </p>
          <p className="text-xs text-ink-muted">
            Message breeders in-app. Video calls are a planned feature.
          </p>
        </div>
      </div>

      {/* Main */}
      <div
        id="listings"
        className="mt-12 grid scroll-mt-24 gap-8 lg:mt-[60px] lg:grid-cols-[289px_minmax(0,1fr)] lg:gap-8"
      >
        <aside className="hidden lg:block">{filterPanel}</aside>

        <section className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-ink">
                {results.length} Demo{" "}
                {results.length === 1 ? "Listing" : "Listings"}
              </h2>
              <div
                className="mt-4 flex flex-wrap gap-2"
                role="tablist"
                aria-label="Listing type"
              >
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={tab === t.id}
                    onClick={() => {
                      setTab(t.id);
                      resetPaging();
                    }}
                    className={cn(
                      "h-[34px] rounded-full border px-4 text-xs font-medium transition-colors",
                      tab === t.id
                        ? "border-brand bg-brand text-white"
                        : "border-[#e2e8f0] bg-white text-[#475569] hover:border-brand/50",
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 lg:mt-1">
              <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger className="inline-flex h-10 items-center gap-2 rounded-full border border-[#cbd5e1] px-4 text-sm text-ink lg:hidden">
                  <SlidersHorizontal className="size-4" /> Filters
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="w-[320px] overflow-y-auto p-6"
                >
                  <SheetTitle className="sr-only">Filters</SheetTitle>
                  {filterPanel}
                </SheetContent>
              </Sheet>
              <Select
                value={sort}
                onValueChange={(v) => {
                  setSort(v as SortValue);
                  resetPaging();
                }}
              >
                <SelectTrigger className="h-10! rounded-full border-[#cbd5e1] bg-white px-4 text-sm text-[#151b2e] shadow-none">
                  Sort by: {SORT_OPTIONS.find((o) => o.value === sort)?.label}
                </SelectTrigger>
                <SelectContent align="end">
                  {SORT_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {shown.length > 0 ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {shown.map((l) => (
                <ListingCard
                  key={l.id}
                  listing={l}
                  onRequireAuth={onRequireAuth}
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-[14px] border border-dashed border-[#d0d5dd] px-6 py-16 text-center">
              <p className="text-base font-semibold text-ink">
                No listings match your filters
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Try another category or clear the filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  clear();
                  setQuery("");
                  setTab("all");
                }}
                className="mt-4 text-sm font-semibold text-brand hover:underline"
              >
                Reset search
              </button>
            </div>
          )}

          {results.length > 0 && (
            <div className="mt-8 flex justify-center">
              {visible < results.length ? (
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + PAGE_SIZE)}
                  className="inline-flex h-12 items-center gap-2 rounded-[8px] bg-[#f9f5ff] px-5 text-base font-medium text-brand transition-colors hover:bg-lavender"
                >
                  <ArrowDown className="size-5" /> Load more
                </button>
              ) : (
                <p className="inline-flex h-12 items-center gap-2 rounded-[8px] bg-[#f9f5ff] px-5 text-base font-medium text-brand">
                  <ArrowDown className="size-5" /> End of demo listings
                </p>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
