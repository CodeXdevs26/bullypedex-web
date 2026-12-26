import Image from "next/image";
import { formatMoney } from "@/lib/mock/core";
import type { Listing } from "@/lib/mock/marketplace";

export function shortAge(l: Listing) {
  if (l.ageMonths < 12) return l.ageLabel;
  const y = Math.floor(l.ageMonths / 12);
  return `${y} ${y === 1 ? "yr" : "yrs"}`;
}

/** Small listing card at the top of the inquiry / report modals ("StudCardSummary"). */
export function ListingSummary({ listing }: { listing: Listing }) {
  const priceLine =
    listing.type === "Stud" && listing.studFee != null
      ? `Stud Fee: ${formatMoney(listing.studFee)}`
      : listing.price != null
        ? `Price: ${formatMoney(listing.price)}`
        : "Stud Service";
  return (
    <div className="flex items-center gap-3 rounded-[10px] border border-[#e5e7eb] bg-white p-3">
      <div className="relative h-[58px] w-[67px] shrink-0 overflow-hidden rounded-[8px] bg-photo-pink">
        <Image
          src={listing.photo}
          alt={listing.name}
          fill
          sizes="67px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-ink">
          {listing.name}
        </p>
        <p className="mt-0.5 text-xs text-ink-muted">
          {listing.breed} • {shortAge(listing)}
        </p>
        <p className="mt-0.5 text-xs font-medium text-[#5d50ee]">{priceLine}</p>
      </div>
    </div>
  );
}
