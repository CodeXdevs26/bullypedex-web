"use client";

import { ArrowDown, BadgeCheck, Crown, MapPin, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  findSeller,
  type Listing,
  listingLocation,
  listingPriceLabel,
  listingsBySeller,
  reviewsBySeller,
} from "@/lib/mock/marketplace";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { isFreeMember, MarketplaceLimitAccess } from "./access-flow";
import { FavoriteButton } from "./listing-card";
import { BackToMarketplace } from "./listing-detail";
import { RateSellerModal } from "./rate-seller-modal";
import { useAddedReviews } from "./reviews-store";
import { SellerReviews } from "./seller-reviews";
import { SignInGate } from "./sign-in-gate";

type Tab = "listings" | "reviews";
type Pill = "all" | "dogs" | "stud";
const PAGE = 8;

function SellerListingCard({
  listing,
  onRequireAuth,
}: {
  listing: Listing;
  onRequireAuth: () => void;
}) {
  const href = `/marketplace/${listing.id}`;
  return (
    <article className="overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white transition-shadow hover:shadow-[0_8px_24px_rgba(67,37,245,0.10)]">
      <div className="relative h-[172px] bg-photo-pink">
        <Link
          href={href}
          aria-label={`View ${listing.name}`}
          className="absolute inset-0"
        >
          <Image
            src={listing.photo}
            alt={listing.name}
            fill
            sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </Link>
        <FavoriteButton
          listingId={listing.id}
          onRequireAuth={onRequireAuth}
          className="absolute top-2 right-2 size-9"
          iconClassName="size-[18px]"
        />
      </div>
      <div className="p-3.5">
        <h3 className="truncate text-[15px] font-semibold leading-[22px] text-ink">
          <Link href={href} className="hover:text-brand">
            {listing.name}
          </Link>
        </h3>
        <p className="mt-0.5 truncate text-[12px] leading-[18px] text-ink-muted">
          {listing.subtitle}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-1 text-[12px] text-ink-muted">
            <MapPin className="size-3.5 shrink-0" />
            <span className="truncate">{listingLocation(listing)}</span>
          </span>
          <span className="shrink-0 text-[15px] font-bold text-brand">
            {listingPriceLabel(listing)}
          </span>
        </div>
      </div>
    </article>
  );
}

/** Seller profile (Figma 44386:44107 listings tab · 44386:44463 reviews tab · 44386:44739 rate seller). */
export function SellerProfile({ rate = false }: { rate?: boolean }) {
  const { id } = useParams<{ id: string }>();
  const search = useSearchParams();
  const router = useRouter();
  const { user, ready } = useSession();
  const [tab, setTab] = useState<Tab>(
    rate || search.get("tab") === "reviews" ? "reviews" : "listings",
  );
  const [pill, setPill] = useState<Pill>("all");
  const [visible, setVisible] = useState(PAGE);
  const [gateOpen, setGateOpen] = useState(false);
  const addedReviews = useAddedReviews();

  const seller = findSeller(id);

  if (!ready) return <div className="min-h-[70vh]" />;
  if (!seller) {
    return (
      <main className="container-site min-h-[60vh] pt-24 pb-24 md:pt-[136px]">
        <BackToMarketplace />
        <h1 className="mt-10 text-center text-2xl font-semibold text-ink">
          Seller not found
        </h1>
      </main>
    );
  }

  if (isFreeMember(user)) return <MarketplaceLimitAccess />;

  const listings = listingsBySeller(seller.id);
  const mine = addedReviews.filter((r) => r.sellerId === seller.id);
  const reviews = [...mine, ...reviewsBySeller(seller.id)];
  const reviewCount = seller.reviewCount + mine.length;
  const studCount = listings.filter((l) => l.type === "Stud").length;
  const filtered = listings.filter((l) =>
    pill === "all"
      ? true
      : pill === "stud"
        ? l.type === "Stud"
        : l.type !== "Stud",
  );
  const profileHref = `/marketplace/sellers/${seller.id}`;

  const metrics = [
    { value: String(listings.length), label: "Active Listings" },
    {
      value: seller.rating.toFixed(1),
      label: `Rating (${reviewCount} Reviews)`,
      star: true,
    },
    { value: String(studCount), label: "Stud Services" },
  ];

  return (
    <main className="container-site pt-24 pb-16 md:pt-[136px] lg:pb-[80px]">
      <BackToMarketplace />

      {/* Cover + identity */}
      <section className="overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-[0_1px_3px_rgba(16,24,40,0.06)]">
        <div className="relative h-[200px] bg-[#0f172a] sm:h-[320px]">
          <Image
            src={seller.cover}
            alt={`${seller.kennel} grounds`}
            fill
            priority
            sizes="1264px"
            className="object-cover"
          />
        </div>
        <div className="px-5 pb-8 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
            <div className="relative -mt-[60px] size-[120px] shrink-0 sm:-mt-[72px] sm:size-36">
              <div className="size-full overflow-hidden rounded-full border-4 border-white bg-[#0f172a] shadow-lg">
                <Image
                  src={seller.avatar}
                  alt={seller.kennel}
                  width={144}
                  height={144}
                  className="size-full object-cover"
                />
              </div>
            </div>
            <div className="pb-2">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-[26px] font-bold text-ink sm:text-[30px]">
                  {seller.kennel}
                </h1>
                {seller.verified && (
                  <span className="inline-flex h-[22px] items-center gap-1 rounded-full border border-[#a7f3d0] bg-[#ecfdf5] px-2 text-xs font-medium text-[#047857]">
                    <BadgeCheck className="size-3.5 text-[#059669]" /> Verified
                    Breeder
                  </span>
                )}
                {seller.premium && (
                  <span className="inline-flex h-[22px] items-center gap-1 rounded-full border border-[#ddd6fe] bg-lavender px-2 text-xs font-medium text-[#6b21a8]">
                    <Crown className="size-3.5 text-brand" /> Premium Breeder
                  </span>
                )}
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-[#334155]">
                <MapPin className="size-4 text-ink-muted" /> {seller.city},{" "}
                {seller.stateName}
              </p>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 rounded-[12px] border border-[#eef2f6] bg-[#f8fafc] p-4 sm:grid-cols-3 sm:gap-0 sm:py-[17px]">
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className={cn(
                  "text-left sm:px-5",
                  i > 0 && "sm:border-l sm:border-[#e2e8f0]",
                )}
              >
                <p className="flex items-center gap-1.5 text-2xl font-bold text-ink">
                  {m.star && (
                    <Star className="size-3.5 fill-brand text-brand" />
                  )}
                  {m.value}
                </p>
                <p className="mt-1 text-xs font-medium tracking-wide text-ink-muted uppercase">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mt-6 rounded-[12px] border border-[#e5e7eb] bg-white p-[25px]">
        <h2 className="text-base font-semibold text-ink">
          About {seller.kennel}
        </h2>
        <p className="mt-2 text-sm leading-[23px] text-ink-muted">
          {seller.about}
        </p>
      </section>

      {/* Tabs */}
      <nav
        className="mt-6 flex gap-8 overflow-x-auto border-b border-[#e5e7eb]"
        aria-label="Seller sections"
      >
        {(
          [
            {
              id: "listings",
              label: "Available Listings",
              count: listings.length,
              chip: "bg-[#f1f5f9] text-[#334155]",
            },
            {
              id: "reviews",
              label: "Reviews & Feedback",
              count: reviewCount,
              chip: "bg-lavender text-[#7e22ce]",
            },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "-mb-px flex h-[46px] shrink-0 items-center gap-2 border-b-2 px-4 text-sm font-medium transition-colors",
              tab === t.id
                ? "border-brand text-brand"
                : "border-transparent text-ink-muted hover:text-ink",
            )}
          >
            {t.label}
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-xs font-semibold",
                t.chip,
              )}
            >
              {t.count}
            </span>
          </button>
        ))}
      </nav>

      <div className="mt-8">
        {tab === "listings" ? (
          <>
            <h2 className="text-xl font-semibold text-ink">
              {listings.length} Active{" "}
              {listings.length === 1 ? "Listing" : "Listings"}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "dogs", label: "Dogs & Puppies" },
                  { id: "stud", label: "Stud Service" },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPill(p.id);
                    setVisible(PAGE);
                  }}
                  className={cn(
                    "h-[30px] rounded-full border px-4 text-xs font-medium transition-colors",
                    pill === p.id
                      ? "border-brand bg-brand text-white"
                      : "border-[#e2e8f0] bg-white text-ink-muted hover:border-brand/50",
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.slice(0, visible).map((l) => (
                <SellerListingCard
                  key={l.id}
                  listing={l}
                  onRequireAuth={() => setGateOpen(true)}
                />
              ))}
            </div>
            {filtered.length === 0 && (
              <p className="mt-6 rounded-[12px] border border-dashed border-[#d0d5dd] py-10 text-center text-sm text-ink-muted">
                No listings in this category.
              </p>
            )}
            {visible < filtered.length && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + PAGE)}
                  className="inline-flex h-12 items-center gap-2 rounded-[8px] bg-[#f9f5ff] px-5 text-base font-medium text-[#6941c6] hover:bg-lavender"
                >
                  <ArrowDown className="size-5" /> Load more
                </button>
              </div>
            )}
          </>
        ) : (
          <SellerReviews
            seller={seller}
            reviews={reviews}
            onWriteReview={() =>
              user ? router.push(`${profileHref}/review`) : setGateOpen(true)
            }
          />
        )}
      </div>

      <SignInGate
        open={gateOpen || (rate && !user)}
        onOpenChange={(o) => {
          setGateOpen(o);
          if (!o && rate) router.push(`${profileHref}?tab=reviews`);
        }}
      />
      {rate && user && (
        <RateSellerModal
          seller={seller}
          onClose={() => router.push(`${profileHref}?tab=reviews`)}
        />
      )}
    </main>
  );
}
