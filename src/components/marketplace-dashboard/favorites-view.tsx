"use client";

import { Award, Heart, MapPin, PawPrint } from "lucide-react";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";
import { useFavorites } from "@/components/marketplace/favorites";
import { Button } from "@/components/ui/button";
import {
  findListing,
  type Listing,
  listingLocation,
  listingPriceLabel,
} from "@/lib/mock/marketplace";
import type { SavedListing } from "@/lib/mock/marketplace-dashboard";
import { cn } from "@/lib/utils";
import {
  DCard,
  EmptyState,
  FilterPill,
  ListingThumb,
  LoadMoreButton,
  PageHeader,
  SearchField,
} from "./ui";

export const SAVED_CATEGORIES = [
  "All",
  "Dogs & Puppies",
  "Stud Service",
] as const;
export type SavedCategory = (typeof SAVED_CATEGORIES)[number];

/** Search box + category pills inside a white card (Favorites / Featured). */
export function FilterBar({
  query,
  onQuery,
  placeholder,
  category,
  onCategory,
}: {
  query: string;
  onQuery: (v: string) => void;
  placeholder: string;
  category: SavedCategory;
  onCategory: (c: SavedCategory) => void;
}) {
  return (
    <DCard className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
      <SearchField
        value={query}
        onChange={onQuery}
        placeholder={placeholder}
        className="md:max-w-[472px]"
      />
      <div className="flex gap-2 overflow-x-auto">
        {SAVED_CATEGORIES.map((c) => (
          <FilterPill
            key={c}
            active={category === c}
            onClick={() => onCategory(c)}
          >
            {c}
          </FilterPill>
        ))}
      </div>
    </DCard>
  );
}

const PAGE = 4;

/** A marketplace listing as a saved-listing row. */
function toSaved(l: Listing): SavedListing {
  const stud = l.type === "Stud";
  return {
    id: l.id,
    name: l.name,
    tag: l.type,
    category: stud ? "Stud Service" : "Dogs & Puppies",
    subtitle: l.subtitle,
    meta: `#${l.bpkcId}`,
    location: listingLocation(l),
    priceText: l.price == null ? "Inquire" : listingPriceLabel(l),
    priceLabel: stud ? "STUD SERVICE" : "LISTING PRICE",
    photo: l.photo,
  };
}

export function FavoritesView() {
  // Same store as the hearts on the marketplace, so both sides stay in step.
  const { ids, toggle, restore } = useFavorites();
  const favorites = ids
    .map((id) => findListing(id))
    .filter((l): l is Listing => Boolean(l))
    .map(toSaved);
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<SavedCategory>("All");
  const [shown, setShown] = React.useState(PAGE);

  const q = query.trim().toLowerCase();
  const list = favorites
    .filter((f) => category === "All" || f.category === category)
    .filter(
      (f) =>
        !q ||
        [f.name, f.subtitle, f.meta, f.location].some((v) =>
          v.toLowerCase().includes(q),
        ),
    );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Favourites"
        subtitle="Listings you saved from the marketplace"
      />
      <FilterBar
        query={query}
        onQuery={setQuery}
        placeholder="Search saved listings by name, breed, or ID..."
        category={category}
        onCategory={setCategory}
      />

      {list.length === 0 ? (
        <EmptyState
          title={
            favorites.length
              ? "No saved listings match your filters"
              : "You haven't saved any listings yet"
          }
          body="Tap the heart on any marketplace listing to save it here."
          action={
            <Button asChild className="bg-brand hover:bg-brand-hover">
              <Link href="/marketplace">Browse Marketplace</Link>
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {list.slice(0, shown).map((f) => {
            const TagIcon = f.tag === "Stud" ? Award : PawPrint;
            return (
              <DCard
                key={f.id}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 gap-4">
                  <ListingThumb src={f.photo} alt={f.name} count={4} />
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg leading-[23px] font-semibold text-ink">
                        {f.name}
                      </h3>
                      <span className="inline-flex h-[19px] items-center gap-1 rounded-full bg-lavender px-2 text-[10px] font-semibold text-brand">
                        <TagIcon className="size-[11px]" />
                        {f.tag}
                      </span>
                    </div>
                    <p className="text-xs leading-4 text-ink-muted">
                      {f.subtitle} •{" "}
                      <span
                        className={cn(f.meta.startsWith("#") && "font-mono")}
                      >
                        {f.meta}
                      </span>
                    </p>
                    <p className="inline-flex items-center gap-1 text-xs text-ink-muted">
                      <MapPin className="size-3 text-slate-400" />
                      {f.location}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-end justify-between gap-3 sm:flex-col sm:items-end">
                  <div className="sm:text-right">
                    <p className="text-xl leading-5 font-bold text-ink">
                      {f.priceText}
                    </p>
                    <p className="mt-1 text-[10px] font-semibold tracking-wide text-slate-400">
                      {f.priceLabel}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/marketplace/${f.id}`}
                      className="inline-flex h-7 items-center rounded-md bg-lavender px-3.5 text-xs font-semibold text-brand hover:bg-brand hover:text-white"
                    >
                      View Details
                    </Link>
                    <button
                      type="button"
                      aria-label={`Remove ${f.name} from favorites`}
                      onClick={() => {
                        const index = ids.indexOf(f.id);
                        toggle(f.id);
                        toast(`${f.name} removed from favorites`, {
                          action: {
                            label: "Undo",
                            onClick: () => restore(f.id, index),
                          },
                        });
                      }}
                      className="flex size-7 items-center justify-center rounded-md text-brand hover:bg-lavender"
                    >
                      <Heart className="size-5 fill-[#d92d20] text-[#d92d20]" />
                    </button>
                  </div>
                </div>
              </DCard>
            );
          })}
        </div>
      )}
      <LoadMoreButton
        hidden={shown >= list.length}
        onClick={() => setShown((n) => n + PAGE)}
      />
    </div>
  );
}
