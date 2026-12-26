"use client";

import { Check, Star } from "lucide-react";
import React from "react";
import {
  MY_REVIEWS,
  REVIEW_SUMMARY,
  type SellerReview,
} from "@/lib/mock/marketplace-dashboard";
import { cn } from "@/lib/utils";
import { SAVED_CATEGORIES, type SavedCategory } from "./favorites-view";
import {
  Avatar,
  DCard,
  EmptyState,
  FilterPill,
  LoadMoreButton,
  PageHeader,
} from "./ui";

function Stars({ value }: { value: number }) {
  return (
    <span
      className="flex gap-0.5"
      role="img"
      aria-label={`${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(
            "size-4",
            i <= Math.round(value)
              ? "fill-brand text-brand"
              : "fill-slate-200 text-slate-200",
          )}
        />
      ))}
    </span>
  );
}

const BADGE: Record<SellerReview["badge"], string> = {
  "Verified Breeder": "border-emerald-100 bg-emerald-50 text-emerald-700",
  "Verified Buyer": "border-emerald-100 bg-emerald-50 text-emerald-700",
  "Verified Client": "border-blue-100 bg-blue-50 text-brand",
};

const PAGE = 3;

export function ReviewsView() {
  const [category, setCategory] = React.useState<SavedCategory>("All");
  const [shown, setShown] = React.useState(PAGE);
  const list = MY_REVIEWS.filter(
    (r) => category === "All" || r.category === category,
  );

  return (
    <div className="space-y-6">
      <PageHeader title="My Reviews" subtitle="All my reviews" />

      <DCard className="space-y-6 p-6">
        <div className="flex items-center gap-4">
          <span className="text-5xl leading-[48px] font-bold text-ink">
            {REVIEW_SUMMARY.average.toFixed(1)}
          </span>
          <div className="space-y-1">
            <Stars value={REVIEW_SUMMARY.average} />
            <p className="text-xs text-ink-muted">
              Based on {REVIEW_SUMMARY.total} verified breeding reviews
            </p>
          </div>
        </div>
        <ul className="space-y-2">
          {REVIEW_SUMMARY.distribution.map((d) => (
            <li key={d.stars} className="flex items-center gap-3 text-xs">
              <span className="w-3 font-medium text-slate-700">{d.stars}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                <span
                  className={cn(
                    "block h-full rounded-full",
                    d.stars === 3 ? "bg-purple-400" : "bg-brand",
                  )}
                  style={{ width: `${d.percent}%` }}
                />
              </span>
              <span
                className={cn(
                  "w-8 text-right",
                  d.percent ? "text-ink-muted" : "text-slate-400",
                )}
              >
                {d.percent}%
              </span>
            </li>
          ))}
        </ul>
      </DCard>

      <div className="flex gap-2 overflow-x-auto">
        {SAVED_CATEGORIES.map((c) => (
          <FilterPill
            key={c}
            active={category === c}
            onClick={() => {
              setCategory(c);
              setShown(PAGE);
            }}
          >
            {c}
          </FilterPill>
        ))}
      </div>

      {list.length === 0 ? (
        <EmptyState title="No reviews in this category yet" />
      ) : (
        <div className="space-y-4">
          {list.slice(0, shown).map((r) => (
            <DCard key={r.id} className="space-y-4 p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar src={r.avatar} initials={r.initials} size={48} />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base leading-6 font-semibold text-ink">
                        {r.author}
                      </h3>
                      <span
                        className={cn(
                          "inline-flex h-[22px] items-center gap-1 rounded-full border px-2.5 text-xs font-medium",
                          BADGE[r.badge],
                        )}
                      >
                        <Check className="size-3" />
                        {r.badge}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {r.when} • {r.context}
                    </p>
                  </div>
                </div>
                <span className="inline-flex h-7 shrink-0 items-center gap-1 rounded-lg bg-lavender px-2.5 text-sm font-bold text-brand">
                  {r.rating.toFixed(1)}
                  <Star className="size-3 fill-brand" />
                </span>
              </div>
              <p className="text-sm leading-[23px] text-slate-700">{r.body}</p>
            </DCard>
          ))}
        </div>
      )}
      <LoadMoreButton
        hidden={shown >= list.length}
        onClick={() => setShown((n) => n + PAGE)}
      />
    </div>
  );
}
