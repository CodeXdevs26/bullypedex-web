"use client";

import {
  ArrowLeftIcon,
  BadgeCheckIcon,
  CameraIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  FileTextIcon,
  MapPinIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { findMpUser } from "@/lib/mock/admin-marketplace";
import { formatMoney } from "@/lib/mock/core";
import { cn } from "@/lib/utils";

import { initials, MpStatusPill } from "./kit";
import {
  removeFeatured,
  updateFeatured,
  updateListing,
  useMpFeatured,
  useMpListings,
} from "./store";

/**
 * Application details (44555:68905) and Featured dog details (44556:80158).
 * `id` is a listing id (applications) or a featured-request id (featured).
 */
export function ListingDetail({
  id,
  mode,
}: {
  id: string;
  mode: "applications" | "featured";
}) {
  const router = useRouter();
  const listings = useMpListings();
  const featured = useMpFeatured();
  const request =
    mode === "featured" ? featured.find((f) => f.id === id) : undefined;
  const listing = listings.find(
    (l) => l.id === (mode === "featured" ? request?.listingId : id),
  );
  const [photo, setPhoto] = React.useState(0);
  const [rejecting, setRejecting] = React.useState(false);
  const back =
    mode === "featured"
      ? "/admin/marketplace/featured"
      : "/admin/marketplace/listings";

  if (!listing) {
    return (
      <div className="mx-auto max-w-[1121px] rounded-xl border border-[#eef0f4] bg-white p-10 text-center">
        <h1 className="text-xl font-semibold text-ink">
          {mode === "featured"
            ? "Feature request not found"
            : "Application not found"}
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          It may have been removed or already processed.
        </p>
        <Link
          href={back}
          className="mt-5 inline-flex rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to list
        </Link>
      </div>
    );
  }

  const seller = findMpUser(listing.sellerId);
  const status =
    mode === "featured" ? (request?.status ?? "Under Review") : listing.status;
  const isStud = listing.category === "Stud";

  function approve() {
    if (!listing) return;
    if (mode === "featured" && request) {
      updateFeatured(request.id, { status: "Approved" });
      toast.success(`${listing.name} is now featured on the marketplace.`);
    } else {
      updateListing(listing.id, {
        status: "Approved",
        verified: true,
        rejectReason: undefined,
      });
      toast.success(`${listing.name}'s listing application approved.`);
    }
  }

  function reject(reason: string) {
    if (!listing) return;
    setRejecting(false);
    if (mode === "featured" && request) {
      removeFeatured(request.id);
      toast.success(
        request.status === "Approved"
          ? `${listing.name} removed from Featured Dogs.`
          : "Feature request declined.",
      );
      router.push(back);
    } else {
      updateListing(listing.id, { status: "Rejected", rejectReason: reason });
      toast.success(`${listing.name}'s application rejected.`);
    }
  }

  return (
    <div className="mx-auto max-w-[1121px]">
      <Link
        href={back}
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
      >
        <ArrowLeftIcon className="size-4" /> Back to Listing
      </Link>
      <div className="mt-5 flex flex-wrap items-center gap-3 border-b border-[#e5e7eb] pb-2">
        <h1 className="text-2xl font-semibold text-ink">
          {mode === "featured" ? "Feature Requests" : "Application Details"}
        </h1>
        <MpStatusPill status={status} className="px-2.5 py-1 text-xs" />
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-[#eef0f4] bg-white">
        <div className="relative h-[240px] bg-[#eceef0] sm:h-[384px]">
          <Image
            src={listing.photos[photo]}
            alt={`${listing.name} photo ${photo + 1}`}
            fill
            sizes="(min-width: 1024px) 1121px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
          <span className="absolute top-4 left-4 rounded-md bg-black/50 px-2.5 py-1 text-xs font-medium text-[#eff1f3] backdrop-blur">
            {listing.bpkcId}
          </span>
          <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-md bg-black/50 px-2.5 py-1 text-[11px] font-medium text-[#eff1f3] backdrop-blur">
            <CameraIcon className="size-3" /> {photo + 1}/
            {listing.photos.length} Photos
          </span>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() =>
              setPhoto(
                (p) => (p - 1 + listing.photos.length) % listing.photos.length,
              )
            }
            className="absolute top-1/2 left-4 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-ink hover:bg-white"
          >
            <ChevronLeftIcon className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => setPhoto((p) => (p + 1) % listing.photos.length)}
            className="absolute top-1/2 right-4 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-ink hover:bg-white"
          >
            <ChevronRightIcon className="size-5" />
          </button>
        </div>

        <div className="space-y-8 p-4 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-[28px] leading-tight font-bold text-ink sm:text-[32px]">
                {listing.name}
              </h2>
              {listing.verified ? (
                <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-lavender px-2.5 py-0.5 text-[11px] font-medium text-[#07006c]">
                  <BadgeCheckIcon className="size-3.5 text-[#4648d4]" />{" "}
                  Verified {isStud ? "Stud" : "Listing"}
                </span>
              ) : null}
              <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
                {listing.breedDetail} <span>•</span>
                <MapPinIcon className="size-3.5" /> {listing.location}
              </p>
            </div>
            <div className="rounded-lg bg-[#f2f4f6] px-4 py-3">
              <p className="text-[11px] font-medium tracking-wide text-ink-muted uppercase">
                {isStud ? "Stud fee" : "Price"}
              </p>
              <p className="text-[32px] leading-10 font-bold text-brand">
                {formatMoney(listing.price)}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Attr
              label="Sex & Color"
              value={`${listing.sex} • ${listing.color}`}
            />
            <Attr label="Date of Birth" value={listing.dateOfBirth} />
          </div>

          <div>
            <h3 className="mb-2 text-base font-semibold text-ink">
              About This Dog
            </h3>
            <p className="rounded-lg bg-[#f2f4f6] p-4 text-sm leading-6 text-ink-muted">
              {listing.about}
            </p>
          </div>

          {seller ? (
            <div>
              <h3 className="mb-2 text-base font-semibold text-ink">
                Seller & Kennel Information
              </h3>
              <div className="flex flex-col gap-4 rounded-lg bg-[#f2f4f6] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#2d3133] text-sm font-semibold text-[#eff1f3] shadow">
                    {initials(
                      seller.kennel === "—" ? seller.name : seller.kennel,
                    )}
                  </span>
                  <div>
                    <p className="flex items-center gap-1.5 text-base font-semibold text-ink">
                      {seller.kennel === "—" ? seller.name : seller.kennel}
                      {seller.verified ? (
                        <BadgeCheckIcon className="size-4 text-[#4648d4]" />
                      ) : null}
                    </p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[13px]">
                      <span className="text-[#f59e0b]">★ {seller.rating}</span>
                      <span className="text-ink-muted">
                        ({seller.reviews} reviews)
                      </span>
                      <span className="text-ink-muted">•</span>
                      <span className="text-[#4648d4]">
                        {seller.verified
                          ? "Verified Seller"
                          : "Unverified Seller"}
                      </span>
                    </p>
                  </div>
                </div>
                <Link
                  href={`/admin/marketplace/users/${seller.id}?from=${encodeURIComponent(
                    mode === "featured"
                      ? `/admin/marketplace/featured/${id}`
                      : `/admin/marketplace/listings/${id}`,
                  )}`}
                  className="inline-flex h-[30px] items-center justify-center rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-medium text-ink hover:bg-[#fafafa]"
                >
                  View Profile
                </Link>
              </div>
            </div>
          ) : null}

          <div>
            <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-ink">
                  Health & Genetic Records
                </h3>
                <p className="text-xs text-ink-muted">
                  Official veterinary documentation submitted for verification.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-lavender px-2.5 py-0.5 text-[11px] font-medium text-[#07006c]">
                <FileTextIcon className="size-3" /> {listing.docs.length}{" "}
                Documents Provided
              </span>
            </div>
            <ul className="space-y-3">
              {listing.docs.map((d) => (
                <li
                  key={d.name}
                  className="flex items-center gap-3 rounded-lg bg-[#f2f4f6] p-4"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#ffdad6] text-[#93000a]">
                    <FileTextIcon className="size-[18px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-medium text-ink sm:text-base">
                      {d.name}
                    </p>
                    <p className="truncate text-xs text-ink-muted">{d.meta}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Download ${d.name}`}
                    onClick={() => toast.success(`Downloading ${d.name}`)}
                    className="grid h-[33px] w-8 place-items-center rounded-md border border-[#e5e7eb] bg-white text-ink-muted hover:text-ink"
                  >
                    <DownloadIcon className="size-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {listing.rejectReason &&
          mode === "applications" &&
          listing.status === "Rejected" ? (
            <p className="rounded-lg bg-[#fef2f2] px-4 py-3 text-sm text-[#b91c1c]">
              <span className="font-semibold">Rejection reason:</span>{" "}
              {listing.rejectReason}
            </p>
          ) : null}

          <div className="flex flex-col-reverse gap-3 border-t border-[#eef0f4] pt-6 sm:flex-row sm:items-center sm:justify-end">
            <Link
              href={back}
              className="inline-flex h-10 items-center justify-center px-4 text-base font-medium text-ink-muted hover:text-ink"
            >
              Cancel
            </Link>
            {status !== "Rejected" ? (
              <button
                type="button"
                onClick={() => setRejecting(true)}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-[#fecaca] bg-white px-6 text-base font-semibold text-[#ba1a1a] hover:bg-[#fef2f2]"
              >
                {mode === "featured"
                  ? status === "Approved"
                    ? "Remove from Featured"
                    : "Decline Request"
                  : "Reject Application"}
              </button>
            ) : null}
            <button
              type="button"
              disabled={status === "Approved"}
              onClick={approve}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-brand px-6 text-base font-semibold text-white shadow-sm hover:bg-brand-hover disabled:opacity-50"
            >
              {status === "Approved"
                ? mode === "featured"
                  ? "Featured"
                  : "Approved"
                : mode === "featured"
                  ? "Approve Feature request"
                  : "Approve Application"}
            </button>
          </div>
        </div>
      </div>

      <RejectDialog
        open={rejecting}
        onOpenChange={setRejecting}
        title={
          mode === "featured"
            ? status === "Approved"
              ? "Remove from Featured"
              : "Decline Feature Request"
            : "Reject Application"
        }
        onConfirm={reject}
      />
    </div>
  );
}

function Attr({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-[#f2f4f6] px-4 py-3.5">
      <p className="text-[11px] font-medium tracking-wide text-ink-muted uppercase">
        {label}
      </p>
      <p className="mt-1 text-base font-medium text-ink">{value}</p>
    </div>
  );
}

function RejectDialog({
  open,
  onOpenChange,
  title,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: string;
  onConfirm: (reason: string) => void;
}) {
  const [reason, setReason] = React.useState("");
  const [error, setError] = React.useState("");
  React.useEffect(() => {
    if (open) {
      setReason("");
      setError("");
    }
  }, [open]);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl sm:max-w-[520px]">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (reason.trim().length < 5)
              return setError(
                "Please provide a reason (at least 5 characters).",
              );
            onConfirm(reason.trim());
          }}
        >
          <div className="space-y-1">
            <DialogTitle className="text-xl font-semibold text-ink">
              {title}
            </DialogTitle>
            <DialogDescription className="text-sm text-ink-muted">
              The seller is notified with the reason you provide.
            </DialogDescription>
          </div>
          <Textarea
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              setError("");
            }}
            aria-invalid={!!error}
            placeholder="Reason *"
            className="min-h-[110px] rounded-lg bg-[#f2f4f6]"
          />
          {error ? <p className="text-xs text-danger">{error}</p> : null}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="h-10 rounded-lg px-4 text-sm font-medium text-ink-muted hover:bg-[#f2f4f6]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={cn(
                "h-10 rounded-lg bg-[#ba1a1a] px-5 text-sm font-semibold text-white hover:bg-[#a01616]",
              )}
            >
              Confirm
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
