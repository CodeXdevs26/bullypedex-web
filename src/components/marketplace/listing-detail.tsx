"use client";

import {
  ArrowLeft,
  BadgeCheck,
  Download,
  Heart,
  MapPin,
  MessageSquare,
  Play,
  Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import {
  findListing,
  findSeller,
  type Listing,
  listingLocation,
  listingPriceLabel,
  type Seller,
} from "@/lib/mock/marketplace";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { isFreeMember, MarketplaceLimitAccess } from "./access-flow";
import { useFavorites } from "./favorites";
import { InquiryModal } from "./inquiry-modal";
import { ReportModal } from "./report-modal";
import { SignInGate } from "./sign-in-gate";

export function BackToMarketplace() {
  return (
    <Link
      href="/marketplace"
      className="inline-flex items-center gap-2 py-6 text-sm font-medium text-brand hover:underline"
    >
      <ArrowLeft className="size-4" /> Back to Marketplace
    </Link>
  );
}

function Gallery({ listing, blank }: { listing: Listing; blank: boolean }) {
  const [active, setActive] = useState(0);
  const photos = listing.gallery;
  const more = Math.min(3, photos.length - 1);
  // Behind the sign-in gate the photos render as faded silhouettes (PDF p.16).
  const fade = blank && "opacity-25 grayscale";
  const thumbCls =
    "relative h-[90px] overflow-hidden rounded-[10px] border sm:h-[127px]";
  return (
    <div>
      <div
        className={cn(
          "relative aspect-[600/528] w-full overflow-hidden rounded-[14px]",
          blank ? "bg-[#f5f6fa]" : "bg-photo-pink",
        )}
      >
        <Image
          src={photos[active]}
          alt={listing.name}
          fill
          priority
          sizes="(min-width: 1024px) 600px, 100vw"
          className={cn("object-cover", fade)}
        />
      </div>
      <div className="mt-[39px] grid grid-cols-[1fr_1fr_1fr_1.25fr_1fr] gap-2 sm:gap-4">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            type="button"
            disabled={blank}
            onClick={() => setActive(i)}
            aria-label={`Show photo ${i + 1}`}
            className={cn(
              thumbCls,
              active === i
                ? "border-brand ring-2 ring-brand/30"
                : "border-[#e5e7eb]",
            )}
          >
            <Image
              src={photos[i]}
              alt=""
              fill
              sizes="102px"
              className={cn("object-cover", fade)}
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => toast.info("Video preview coming soon")}
          aria-label="Play listing video"
          className="flex h-[90px] items-center justify-center rounded-[10px] border border-[#ded8fb] bg-lavender sm:h-[127px]"
        >
          <Play className="size-6 fill-[#474554] text-[#474554]" />
        </button>
        <button
          type="button"
          disabled={blank}
          onClick={() => setActive(more)}
          aria-label="Show more photos"
          className={cn(thumbCls, "border-[#e5e7eb]")}
        >
          <Image
            src={photos[more]}
            alt=""
            fill
            sizes="102px"
            className={cn("object-cover", fade)}
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/45 font-jakarta text-sm font-bold text-white">
            +{Math.max(photos.length - 2, 1)}
          </span>
        </button>
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-ink-muted">{label}</p>
      <p className="mt-1 text-base text-ink">{value}</p>
    </div>
  );
}

function SellerCard({ seller }: { seller: Seller }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[12px] border border-[#e5e7eb] bg-white p-[15px]">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-full bg-[#0f172a] text-xs font-semibold text-white ring-2 ring-white">
          {seller.initials}
        </span>
        <div>
          <p className="text-xs font-semibold text-ink">{seller.kennel}</p>
          <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#334155]">
            <Star className="size-3 fill-[#c28aff] text-[#c28aff]" />
            {seller.rating.toFixed(1)} ({seller.reviewCount})
            {seller.verified && (
              <>
                <span className="text-[#cbd5e1]">•</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#059669]">
                  <BadgeCheck className="size-2.5" /> Verified Seller
                </span>
              </>
            )}
          </p>
        </div>
      </div>
      <Link
        href={`/marketplace/sellers/${seller.id}`}
        className="text-xs font-semibold text-brand hover:underline"
      >
        View Profile
      </Link>
    </div>
  );
}

/**
 * Signed-out listing page (V2 design, PDF 1 part 2 p.13-18): one photo, the headline facts
 * and three actions. Every action needs an account, so they all open the gate (p.22-27).
 */
function PublicListingDetail({
  listing,
  onAction,
}: {
  listing: Listing;
  onAction: () => void;
}) {
  const outline =
    "flex w-full items-center justify-center rounded-[8px] border border-brand font-semibold text-brand transition-colors hover:bg-lavender-soft";
  return (
    <main className="container-site pt-24 pb-12 md:pt-[172px]">
      <Link
        href="/marketplace"
        className="inline-flex items-center gap-1.5 text-base font-semibold text-brand hover:underline"
      >
        <ArrowLeft className="size-4" /> Back to Marketplace
      </Link>
      <p className="mt-6 text-xs font-semibold tracking-[0.02em] text-ink-muted uppercase">
        Illustrative listing · Design preview
      </p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,660px)_minmax(0,520px)] lg:gap-10">
        <div className="flex flex-col rounded-[14px] border border-[#e6e3ef] bg-white p-5">
          <div className="relative h-[260px] sm:h-[380px]">
            <Image
              src={listing.photo}
              alt={listing.name}
              fill
              priority
              sizes="(min-width: 1024px) 620px, 100vw"
              className="object-contain"
            />
          </div>
          <p className="mt-4 text-[13px] text-ink-muted">
            Listing image • sample content
          </p>
        </div>

        <div className="flex flex-col">
          <h1 className="text-[30px] font-bold leading-tight text-ink md:text-[36px]">
            {listing.name}
          </h1>
          <p className="mt-5 text-xl text-ink-muted">{listing.subtitle}</p>
          <p className="mt-4 text-base text-ink-muted">
            {listingLocation(listing)}
          </p>
          <p className="mt-5 text-[28px] font-bold text-brand md:text-[32px]">
            {listingPriceLabel(listing)}
          </p>
          <p className="mt-4 text-base text-ink">
            {listing.cardMeta ?? `${listing.sex} · ${listing.ageLabel}`}
          </p>
          <p className="mt-4 text-base leading-[22px] text-ink-muted">
            This sample listing demonstrates the browsing experience. Seller
            information, availability and health documents are not confirmed.
          </p>
          <div className="mt-4 flex flex-col gap-4">
            <button
              type="button"
              onClick={onAction}
              className="flex h-[52px] w-full items-center justify-center rounded-[8px] bg-brand text-base font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Send inquiry
            </button>
            <button
              type="button"
              onClick={onAction}
              className={cn(outline, "h-[52px] text-base")}
            >
              Add to favorites
            </button>
            <button
              type="button"
              onClick={onAction}
              className={cn(outline, "h-[46px] text-sm")}
            >
              Report this listing
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

/**
 * Listing detail (Figma 44386:42232 signed-in; signed-out visitors get PublicListingDetail).
 * `modal` opens the inquiry (44386:43516) or report (44386:43791) dialog on top.
 */
export function ListingDetail({ modal }: { modal?: "inquiry" | "report" }) {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user, ready } = useSession();
  const { isFavorite, toggle } = useFavorites();
  const [gateOpen, setGateOpen] = useState(false);
  const listing = findListing(id);

  if (!ready) return <div className="min-h-[70vh]" />;

  if (!listing) {
    return (
      <main className="container-site min-h-[60vh] pt-24 pb-24 md:pt-[136px]">
        <BackToMarketplace />
        <div className="mt-10 text-center">
          <h1 className="text-2xl font-semibold text-ink">Listing not found</h1>
          <p className="mt-2 text-ink-muted">
            This listing may have been sold or removed.
          </p>
        </div>
      </main>
    );
  }

  const seller = findSeller(listing.sellerId);
  const gated = !user;
  // Signed-out visitors can read the listing (PDF p.15); any action opens the sign-in gate (p.16).
  const gateVisible = gated && (gateOpen || modal != null);
  const requireAuth = (e?: { preventDefault: () => void }) => {
    if (!gated) return false;
    e?.preventDefault();
    setGateOpen(true);
    return true;
  };
  if (gated) {
    return (
      <>
        <PublicListingDetail
          listing={listing}
          onAction={() => setGateOpen(true)}
        />
        <SignInGate
          open={gateVisible}
          onOpenChange={(o) => {
            if (o) return;
            setGateOpen(false);
            if (modal) router.push(`/marketplace/${listing.id}`);
          }}
          backLabel="Back to listing"
          message="Create a free account to contact sellers or save listings."
        />
      </>
    );
  }
  // Same rule as /marketplace: members without Full Access cannot reach listings by direct link.
  if (isFreeMember(user)) return <MarketplaceLimitAccess />;

  const fav = isFavorite(listing.id);
  const isStud = listing.type === "Stud";
  const base = `/marketplace/${listing.id}`;
  const closeModal = () => router.push(base);

  const verifiedLabel = isStud ? "Verified Stud" : "Verified Listing";

  return (
    <main className="container-site pt-24 pb-16 md:pt-[136px] lg:pb-[80px]">
      <BackToMarketplace />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,600px)_minmax(0,625px)] lg:justify-between lg:gap-8">
        <Gallery listing={listing} blank={gateVisible} />

        <div className="flex flex-col">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-[28px] font-semibold leading-8 text-ink sm:text-[32px]">
                {listing.name}
              </h1>
              {listing.verified && (
                <span className="inline-flex h-[22px] items-center gap-1 rounded-full border border-[#a7f3d0] bg-[#ecfdf5] px-2 text-xs font-medium text-[#047857]">
                  <BadgeCheck className="size-3 text-[#059669]" />{" "}
                  {verifiedLabel}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                if (requireAuth()) return;
                const on = toggle(listing.id);
                if (on)
                  toast.success("Added to favorites", {
                    action: {
                      label: "View favorites",
                      onClick: () =>
                        router.push("/marketplace/dashboard/favorites"),
                    },
                  });
                else toast.success("Removed from favorites");
              }}
              className="inline-flex items-center gap-2 pt-1.5 text-sm font-medium text-brand hover:underline"
            >
              <Heart className={cn("size-4", fav && "fill-brand")} />
              {fav ? "Saved to favorites" : "Add to favorite"}
            </button>
          </div>

          <p className="font-jakarta text-[34px] font-bold leading-[44px] text-brand sm:text-[40px]">
            {listingPriceLabel(listing)}
          </p>
          <span className="mt-2 inline-flex h-[26px] w-fit items-center rounded-full border border-[#ddd6fe] bg-lavender px-2.5 text-xs font-semibold text-brand">
            #{listing.bpkcId}
          </span>
          <p className="mt-4 flex items-center gap-2 text-base text-ink-muted">
            <MapPin className="size-4 text-[#787586]" />
            {listing.city}, {listing.stateName}
          </p>

          <div className="mt-5">
            <Link
              href={`${base}/report`}
              onClick={requireAuth}
              className="text-base font-medium text-[#b32325] hover:underline"
            >
              Report this listing
            </Link>
          </div>

          <section className="mt-6">
            <h2 className="border-b border-[#eef0f4] pb-2 text-xl font-semibold text-ink">
              About {listing.name}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-6 text-ink-muted">
              {listing.about.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="border-b border-[#eef0f4] pb-2 text-xl font-semibold text-ink">
              Dog Details
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
              <DetailItem label="Breed" value={listing.breed} />
              <DetailItem
                label="Sex"
                value={isStud ? `${listing.sex} (Stud)` : listing.sex}
              />
              <DetailItem
                label="Age"
                value={listing.ageLabel.replace(/^\w/, (c) => c.toUpperCase())}
              />
              <DetailItem label="Date of Birth" value={listing.dateOfBirth} />
              <DetailItem label="Color" value={listing.color} />
              <DetailItem label="Pattern" value={listing.pattern} />
            </div>
          </section>

          <section className="mt-8">
            <h2 className="border-b border-[#eef0f4] pb-2 text-xl font-semibold text-ink">
              Health Report
            </h2>
            <div className="mt-4 flex flex-col gap-4">
              {listing.healthReports.map((r) => (
                <div
                  key={r.fileName}
                  className="flex items-start gap-3 rounded-[12px] border border-[#e5e7eb] bg-white p-[17px]"
                >
                  <span className="flex h-10 w-[37px] shrink-0 items-center justify-center rounded-[6px] border border-[#ddd6fe] bg-lavender text-[9px] font-bold text-brand">
                    PDF
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <p className="truncate text-xs font-semibold text-ink">
                        {r.fileName}
                      </p>
                      <button
                        type="button"
                        aria-label={`Download ${r.fileName}`}
                        onClick={() =>
                          requireAuth() ||
                          toast.success("Download started", {
                            description: r.fileName,
                          })
                        }
                        className="flex size-7 shrink-0 items-center justify-center rounded-[6px] bg-[#f1f5f9] text-[#475569] hover:bg-lavender hover:text-brand"
                      >
                        <Download className="size-4" />
                      </button>
                    </div>
                    <p className="text-[11px] text-ink-muted">
                      {r.issuer} • Verified {r.verifiedOn}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#94a3b8]">
                      {r.meta}
                    </p>
                  </div>
                </div>
              ))}
              {seller && <SellerCard seller={seller} />}
            </div>
          </section>

          <div className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-[15px]">
            <Link
              href={`/marketplace/dashboard/messages?seller=${listing.sellerId}`}
              onClick={requireAuth}
              className="flex h-11 items-center justify-center gap-2.5 rounded-full bg-[#ececec] text-base font-medium text-ink transition-colors hover:bg-[#e2e2e2]"
            >
              <MessageSquare className="size-4 text-[#131b2e]" /> Message
            </Link>
            <Link
              href={`${base}/inquiry`}
              onClick={requireAuth}
              className="flex h-12 items-center justify-center rounded-full bg-brand text-base font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Send Inquiry
            </Link>
          </div>
        </div>
      </div>

      <SignInGate
        open={gateVisible}
        onOpenChange={(o) => {
          if (o) return;
          setGateOpen(false);
          if (modal) router.push(base);
        }}
        backHref={modal ? base : undefined}
      />
      {!gated && modal === "inquiry" && (
        <InquiryModal listing={listing} seller={seller} onClose={closeModal} />
      )}
      {!gated && modal === "report" && (
        <ReportModal listing={listing} onClose={closeModal} />
      )}
    </main>
  );
}
