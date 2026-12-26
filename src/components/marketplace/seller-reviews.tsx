"use client";

import { ArrowDown, BadgeCheck, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Seller, SellerReview } from "@/lib/mock/marketplace";
import { cn } from "@/lib/utils";

const BADGE_STYLE: Record<SellerReview["badge"], string> = {
  "Verified Breeder": "border-[#a7f3d0] bg-[#ecfdf5] text-[#047857]",
  "Verified Buyer": "border-[#a7f3d0] bg-[#ecfdf5] text-[#047857]",
  "Verified Client": "border-[#bfdbfe] bg-[#eff6ff] text-brand",
};

function ReviewCard({ review }: { review: SellerReview }) {
  return (
    <article className="rounded-[12px] border border-[#e5e7eb] bg-white p-[25px]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          {review.avatar ? (
            <Image
              src={review.avatar}
              alt={review.author}
              width={48}
              height={48}
              className="size-12 shrink-0 rounded-full object-cover"
            />
          ) : (
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-lavender text-sm font-semibold text-brand ring-2 ring-white">
              {review.initials}
            </span>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-base font-semibold text-ink">
                {review.author}
              </h4>
              <span
                className={cn(
                  "inline-flex h-[22px] items-center gap-1 rounded-full border px-2 text-xs font-medium",
                  BADGE_STYLE[review.badge],
                )}
              >
                <BadgeCheck className="size-3" /> {review.badge}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#94a3b8]">{review.meta}</p>
          </div>
        </div>
        <span className="inline-flex h-7 shrink-0 items-center gap-1 rounded-[6px] bg-lavender px-2.5 text-sm font-semibold text-brand">
          {review.rating.toFixed(1)} <Star className="size-3 fill-brand" />
        </span>
      </div>
      <p className="mt-4 text-sm leading-[23px] text-[#334155]">
        {review.body}
      </p>
    </article>
  );
}

/** "Reviews & Feedback" tab of the seller profile (Figma 44386:44463). */
export function SellerReviews({
  seller,
  reviews,
  onWriteReview,
}: {
  seller: Seller;
  reviews: SellerReview[];
  onWriteReview: () => void;
}) {
  const [visible, setVisible] = useState(3);
  return (
    <div>
      <section className="rounded-[12px] border border-[#e5e7eb] bg-white p-[25px]">
        <h2 className="text-base font-semibold text-ink">
          Breeder Rating &amp; Trust
        </h2>
        <div className="mt-4 flex items-center gap-3">
          <span className="text-5xl font-bold text-ink">
            {seller.rating.toFixed(1)}
          </span>
          <div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className={cn(
                    "size-4",
                    n <= Math.round(seller.rating)
                      ? "fill-brand text-brand"
                      : "text-[#cbd5e1]",
                  )}
                />
              ))}
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Based on {seller.verifiedReviewCount ?? seller.reviewCount}{" "}
              verified breeding reviews
            </p>
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-3">
          {seller.breakdown.map((pct, i) => {
            const stars = 5 - i;
            return (
              <div key={stars} className="flex items-center gap-3 text-xs">
                <span className="w-3 text-[#334155]">{stars}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#f1f5f9]">
                  <span
                    className={cn(
                      "block h-full rounded-full",
                      stars === 3 ? "bg-[#c084fc]" : "bg-brand",
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </span>
                <span
                  className={cn(
                    "w-8 text-right",
                    pct ? "text-ink-muted" : "text-[#94a3b8]",
                  )}
                >
                  {pct}%
                </span>
              </div>
            );
          })}
        </div>
        <button
          type="button"
          onClick={onWriteReview}
          className="mt-6 h-10 w-full rounded-[6px] bg-brand text-sm font-semibold text-white shadow-[0_4px_10px_rgba(67,37,245,0.25)] transition-colors hover:bg-brand-hover"
        >
          Write a Review
        </button>
      </section>

      <div className="mt-8 flex flex-col gap-4">
        {reviews.slice(0, visible).map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
        {reviews.length === 0 && (
          <p className="rounded-[12px] border border-dashed border-[#d0d5dd] py-10 text-center text-sm text-ink-muted">
            No written reviews yet.
          </p>
        )}
      </div>

      {visible < reviews.length && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + 3)}
            className="inline-flex h-12 items-center gap-2 rounded-[8px] bg-[#f9f5ff] px-5 text-base font-medium text-brand hover:bg-lavender"
          >
            <ArrowDown className="size-5" /> Load more
          </button>
        </div>
      )}
    </div>
  );
}
