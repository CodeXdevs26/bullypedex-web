import { QuoteIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import type { SiteTestimonial } from "@/lib/mock/site";

/** One customer testimonial (testimonials page grid and the homepage section). */
export function TestimonialCard({ t }: { t: SiteTestimonial }) {
  return (
    <li className="flex flex-col gap-4 rounded-2xl border border-[#eceaf6] bg-white p-6 shadow-[0_10px_30px_-20px_rgba(16,13,37,0.3)]">
      <div className="flex items-center justify-between">
        <div
          className="flex gap-0.5"
          role="img"
          aria-label={`${t.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }, (_, i) => (
            <StarIcon
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed 5-star scale
              key={i}
              className={
                i < t.rating
                  ? "size-4 fill-brand text-brand"
                  : "size-4 text-[#d9d4f5]"
              }
            />
          ))}
        </div>
        <QuoteIcon className="size-6 text-lavender" />
      </div>
      <p className="flex-1 text-[15px] leading-relaxed text-ink">“{t.quote}”</p>
      <div className="flex items-center gap-3">
        <Image
          src={t.avatar}
          alt={t.name}
          width={44}
          height={44}
          className="size-11 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-ink">{t.name}</p>
          <p className="text-xs text-ink-muted">{t.role}</p>
        </div>
      </div>
    </li>
  );
}
