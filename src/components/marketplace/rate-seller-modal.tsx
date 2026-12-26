"use client";

import { Check, Star } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";
import type { Seller } from "@/lib/mock/marketplace";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { FormModal } from "./form-modal";
import { addSellerReview } from "./reviews-store";

const LIKES = [
  "Communication",
  "Professionalism",
  "Listing Accuracy",
  "Overall Experience",
];
const LABELS = ["Poor", "Fair", "Good", "Very good", "Excellent"];

/** "Rate Seller" modal (Figma 44386:44739). */
export function RateSellerModal({
  seller,
  onClose,
}: {
  seller: Seller;
  onClose: (sent: boolean) => void;
}) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [likes, setLikes] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const { user } = useSession();

  const submit = () => {
    if (!rating) {
      setError("Please select a star rating.");
      return;
    }
    const author = user?.name ?? "Member";
    addSellerReview({
      sellerId: seller.id,
      author,
      avatar: user?.avatar,
      initials: author
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      badge: "Verified Buyer",
      meta: "Just now",
      rating,
      body:
        text.trim() ||
        (likes.length
          ? `Rated for ${likes.join(", ").toLowerCase()}.`
          : `Rated ${rating} out of 5.`),
    });
    toast.success("Review submitted", {
      description: `Thanks for rating ${seller.kennel}.`,
    });
    onClose(true);
  };

  const shown = hover || rating;
  return (
    <FormModal
      open
      onClose={() => onClose(false)}
      title="Rate Seller"
      submitLabel="Submit"
      onSubmit={submit}
    >
      <div className="flex flex-col gap-6">
        <div>
          <p className="text-sm font-medium text-[#1e204a]">
            How was your experience?
          </p>
          <div className="mt-3 flex items-center gap-4">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`Rate ${n} ${n === 1 ? "star" : "stars"}`}
                aria-pressed={rating === n}
                onMouseEnter={() => setHover(n)}
                onMouseLeave={() => setHover(0)}
                onFocus={() => setHover(n)}
                onBlur={() => setHover(0)}
                onClick={() => {
                  setRating(n);
                  setError("");
                }}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={cn(
                    "size-8",
                    n <= shown
                      ? "fill-[#5b46f4] text-[#5b46f4]"
                      : "text-[#c7c2f0]",
                  )}
                  strokeWidth={1.5}
                />
              </button>
            ))}
            {shown > 0 && (
              <span className="text-sm font-medium text-ink-muted">
                {LABELS[shown - 1]}
              </span>
            )}
          </div>
          {error && <p className="mt-2 text-xs text-danger">{error}</p>}
        </div>

        <div>
          <p className="text-sm font-medium text-[#1e204a]">
            What did you like?
          </p>
          <div className="mt-3 flex flex-col gap-3">
            {LIKES.map((l) => {
              const on = likes.includes(l);
              return (
                <label
                  key={l}
                  className="flex w-fit cursor-pointer items-center gap-3 text-sm text-ink-muted"
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() =>
                      setLikes((cur) =>
                        on ? cur.filter((x) => x !== l) : [...cur, l],
                      )
                    }
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      "flex size-5 items-center justify-center rounded-full border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40",
                      on
                        ? "border-brand bg-brand text-white"
                        : "border-[#cbd5e1] bg-white",
                    )}
                  >
                    {on && <Check className="size-3" strokeWidth={3} />}
                  </span>
                  {l}
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="review-text" className="text-[13px] text-[#64748b]">
            Write a review (optional)
          </label>
          <Textarea
            id="review-text"
            value={text}
            maxLength={1000}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share your experience..."
            className="mt-2 min-h-[126px] rounded-[8px] border-[#e2e8f0] px-4 py-3 text-sm"
          />
        </div>
      </div>
    </FormModal>
  );
}
