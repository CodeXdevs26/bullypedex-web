"use client";

import { Heart, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  type Listing,
  listingLocation,
  listingPriceLabel,
} from "@/lib/mock/marketplace";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { useFavorites } from "./favorites";

/** Heart toggle used on cards; signed-out visitors get the sign-in gate instead. */
export function FavoriteButton({
  listingId,
  onRequireAuth,
  className,
  iconClassName,
}: {
  listingId: string;
  onRequireAuth?: () => void;
  className?: string;
  iconClassName?: string;
}) {
  const router = useRouter();
  const { user } = useSession();
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(listingId);
  return (
    <button
      type="button"
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        if (!user) {
          onRequireAuth?.();
          return;
        }
        const on = toggle(listingId);
        if (on)
          toast.success("Added to favorites", {
            action: {
              label: "View favorites",
              onClick: () => router.push("/marketplace/dashboard/favorites"),
            },
          });
        else toast.success("Removed from favorites");
      }}
      className={cn(
        "flex items-center justify-center rounded-full bg-white shadow-[0_1px_3px_rgba(16,24,40,0.12)] transition-transform hover:scale-105",
        className,
      )}
    >
      <Heart
        className={cn(
          "size-[18px] text-ink",
          active && "fill-[#ef4444] text-[#ef4444]",
          iconClassName,
        )}
      />
    </button>
  );
}

/** Browse grid card (V2 design, PDF 1 p.15: photo on top, details below). */
export function ListingCard({
  listing,
  onRequireAuth,
}: {
  listing: Listing;
  onRequireAuth?: () => void;
}) {
  const href = `/marketplace/${listing.id}`;
  return (
    <article className="relative flex flex-col rounded-[14px] border border-[#eaecf0] bg-white p-2 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-shadow hover:shadow-[0_8px_24px_rgba(67,37,245,0.10)]">
      <Link
        href={href}
        aria-label={`View ${listing.name}`}
        className="relative block h-[134px] overflow-hidden rounded-[10px]"
      >
        <Image
          src={listing.photo}
          alt={listing.name}
          fill
          sizes="(min-width: 1280px) 290px, (min-width: 640px) 45vw, 90vw"
          className="object-contain"
        />
      </Link>
      <FavoriteButton
        listingId={listing.id}
        onRequireAuth={onRequireAuth}
        className="absolute top-3 right-3 size-[30px] bg-transparent shadow-none"
        iconClassName="size-[18px]"
      />
      <div className="flex flex-1 flex-col px-1.5 pt-2 pb-1">
        <h3 className="truncate font-jakarta text-[17px] font-semibold leading-[26px] text-[#101828]">
          <Link href={href} className="hover:text-brand">
            {listing.name}
          </Link>
        </h3>
        <p className="truncate text-[12px] font-medium leading-5 text-[#101828]">
          {listing.subtitle}
        </p>
        <div className="mt-1.5 grid grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] gap-2 text-[11.5px] leading-[21px] text-[#667085]">
          <span className="truncate">
            {listing.cardMeta ?? `${listing.sex} · ${listing.ageLabel}`}
          </span>
          <span className="flex min-w-0 items-center gap-1">
            <MapPin className="size-3.5 shrink-0" />
            <span className="truncate">{listingLocation(listing)}</span>
          </span>
        </div>
        <div className="mt-auto grid grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] items-center gap-2 pt-3">
          <p
            className={cn(
              "truncate font-jakarta font-bold text-brand",
              listing.priceFrom || listing.price == null
                ? "text-[17px]"
                : "text-[22px]",
            )}
          >
            {listingPriceLabel(listing)}
          </p>
          <Link
            href={href}
            className="flex h-9 items-center justify-center rounded-[6px] border-[1.5px] border-brand text-[12.5px] font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
