"use client";

import {
  ArrowLeftIcon,
  AtSignIcon,
  BadgeCheckIcon,
  BanIcon,
  CalendarIcon,
  MapPinIcon,
  PhoneIcon,
  StarIcon,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { formatMoney } from "@/lib/mock/core";
import { cn } from "@/lib/utils";

import { MpStatusPill, TH_CLASS, Thumb } from "./kit";
import { setUserStatus, useMpListings, useMpUsers } from "./store";
import { SuspendUserDialog } from "./suspend-dialog";

/** Marketplace user / breeder profile (44555:69951 "Breeder Profile", details from 44554:52230). */
export function UserDetail({
  id,
  backHref,
}: {
  id: string;
  backHref?: string;
}) {
  const users = useMpUsers();
  const listings = useMpListings();
  const user = users.find((x) => x.id === id);
  const [suspending, setSuspending] = React.useState(false);
  const [reviewing, setReviewing] = React.useState(false);

  if (!user) {
    return (
      <div className="mx-auto max-w-[1121px] rounded-xl border border-[#eef0f4] bg-white p-10 text-center">
        <h1 className="text-xl font-semibold text-ink">User not found</h1>
        <Link
          href="/admin/marketplace/users"
          className="mt-5 inline-flex rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Users
        </Link>
      </div>
    );
  }

  const own = listings.filter((l) => l.sellerId === user.id);
  const kennel = user.kennel === "—" ? user.name : user.kennel;
  const stars = [5, 4, 3, 2, 1];

  return (
    <div className="mx-auto max-w-[1121px]">
      <Link
        href={backHref ?? "/admin/marketplace/users"}
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
      >
        <ArrowLeftIcon className="size-4" />{" "}
        {backHref ? "Back to Listing" : "Back to Users"}
      </Link>
      <h1 className="mt-5 border-b border-[#e5e7eb] pb-2 text-2xl font-semibold text-ink">
        Breeder Profile
      </h1>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-base font-semibold text-ink">
          Seller Profile: {kennel}
        </p>
        {user.status === "Active" ? (
          <button
            type="button"
            onClick={() => setSuspending(true)}
            className="inline-flex h-[30px] items-center gap-1.5 rounded-md bg-[#ffdad6] px-3 text-[13px] font-medium text-[#93000a] hover:bg-[#ffc9c3]"
          >
            <BanIcon className="size-4" /> Suspend Seller
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setUserStatus(user.id, "Active");
              toast.success(`${user.name} has been unsuspended.`);
            }}
            className="inline-flex h-[30px] items-center gap-1.5 rounded-md bg-[#dcfce7] px-3 text-[13px] font-medium text-[#15803d] hover:bg-[#c9f7d8]"
          >
            Unsuspend Seller
          </button>
        )}
      </div>

      <section className="mt-3 rounded-xl border border-[#eef0f4] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <Thumb
            src={user.avatar}
            alt={kennel}
            size={92}
            className="border-4 border-white shadow-[0_0_0_1.5px_#c4b5fd]"
          />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-semibold text-ink">{kennel}</h2>
              {user.verified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-lavender px-2.5 py-0.5 text-[11px] font-medium text-[#0f0069]">
                  <BadgeCheckIcon className="size-3" /> Verified Breeder
                </span>
              ) : null}
              {user.status === "Suspended" ? (
                <MpStatusPill
                  status="Suspended"
                  className="px-2.5 py-1 text-xs"
                />
              ) : null}
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#f2f4f6] px-2.5 py-1">
              <StarIcon className="size-3 fill-[#f59e0b] text-[#f59e0b]" />
              <span className="text-base font-semibold text-ink">
                {user.rating}
              </span>
              <span className="text-xs text-ink-muted">
                ({user.reviews} reviews)
              </span>
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <UserIcon className="size-3.5" /> {user.name}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon className="size-3.5" /> {user.city}, {user.state}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon className="size-3.5" /> Member Since{" "}
                {user.memberSince}
              </span>
              <span className="rounded bg-[#eceef0] px-2 py-0.5 text-[11px] font-semibold text-ink">
                {user.subscription} Tier
                {user.verified ? " (Identity Verified)" : ""}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-ink">
              <a
                href={`mailto:${user.email}`}
                className="inline-flex items-center gap-1.5 hover:text-brand"
              >
                <AtSignIcon className="size-3.5" /> {user.email}
              </a>
              <a
                href={`tel:${user.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-1.5 hover:text-brand"
              >
                <PhoneIcon className="size-3.5" /> {user.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-4 grid divide-y divide-[#eef0f4] rounded-xl border border-[#eef0f4] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <Metric value={String(user.activeListings)} label="Active Listings" />
        <Metric
          value={
            <span className="inline-flex items-center gap-1.5">
              <StarIcon className="size-4 fill-[#9333ea] text-[#9333ea]" />{" "}
              {user.rating}
            </span>
          }
          label={`Rating (${user.reviews} reviews)`}
        />
        <Metric value={String(user.studServices)} label="Stud Services" />
      </section>

      <section className="mt-4 rounded-xl border border-[#eef0f4] bg-white p-5 sm:p-6">
        <h3 className="text-base font-semibold text-ink">
          Breeder Rating & Trust
        </h3>
        <div className="mt-4 flex items-center gap-4">
          <span className="text-5xl font-bold text-ink">{user.rating}</span>
          <div>
            <div className="flex gap-1">
              {stars.map((s) => (
                <StarIcon key={s} className="size-4 fill-brand text-brand" />
              ))}
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Based on {user.reviews} verified breeding reviews
            </p>
          </div>
        </div>
        <ul className="mt-5 space-y-3">
          {stars.map((s, i) => (
            <li key={s} className="flex items-center gap-3 text-xs">
              <span className="w-2 text-[#334155]">{s}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#f1f5f9]">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-brand to-[#c084fc]"
                  style={{ width: `${user.ratingBreakdown[i]}%` }}
                />
              </span>
              <span className="w-8 text-right text-[#64748b]">
                {user.ratingBreakdown[i]}%
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setReviewing(true)}
          className="mt-6 flex h-10 w-full items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white hover:bg-brand-hover"
        >
          Write a Review
        </button>
      </section>

      <section className="mt-4 rounded-xl border border-[#eef0f4] bg-white p-5 sm:p-6">
        <h3 className="text-xl font-semibold text-ink">
          Active & Previously Approved Listings
        </h3>
        <p className="text-xs text-ink-muted">
          Published registry dogs currently available to marketplace buyers
        </p>
        <div className="mt-5 overflow-x-auto rounded-lg border border-[#eef0f4]">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-[#f8fafc]">
              <tr>
                {[
                  "Dog Name",
                  "Category",
                  "Type",
                  "Price",
                  "Submitted Date",
                  "Status",
                  "Actions",
                ].map((h) => (
                  <th key={h} className={TH_CLASS}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {own.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-ink-muted"
                  >
                    This user has no marketplace listings yet.
                  </td>
                </tr>
              ) : null}
              {own.map((l) => (
                <tr
                  key={l.id}
                  className="border-t border-[#f1f5f9] hover:bg-[#fafafa]"
                >
                  <td className="px-5 py-[18px]">
                    <Link
                      href={`/admin/marketplace/listings/${l.id}`}
                      className="flex items-center gap-3 font-medium text-ink hover:text-brand"
                    >
                      <Thumb src={l.photo} alt={l.name} />
                      {l.name}
                    </Link>
                  </td>
                  <td className="px-5 py-[18px] text-ink-muted">
                    {l.category}
                  </td>
                  <td className="px-5 py-[18px] whitespace-nowrap text-ink-muted">
                    {l.breed}
                  </td>
                  <td className="px-5 py-[18px] text-ink-muted">
                    {formatMoney(l.price)}
                  </td>
                  <td className="px-5 py-[18px] whitespace-nowrap text-ink-muted">
                    {l.submitted}
                  </td>
                  <td className="px-5 py-[18px]">
                    <MpStatusPill status={l.status} />
                  </td>
                  <td className="px-5 py-[18px]">
                    <Link
                      href={`/admin/marketplace/listings/${l.id}`}
                      className="font-medium text-brand hover:underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <SuspendUserDialog
        user={suspending ? user : null}
        onClose={() => setSuspending(false)}
      />
      <ReviewDialog
        open={reviewing}
        onOpenChange={setReviewing}
        kennel={kennel}
      />
    </div>
  );
}

function ReviewDialog({
  open,
  onOpenChange,
  kennel,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  kennel: string;
}) {
  const [rating, setRating] = React.useState(0);
  const [text, setText] = React.useState("");
  const [error, setError] = React.useState("");
  React.useEffect(() => {
    if (open) {
      setRating(0);
      setText("");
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
            if (!rating) return setError("Select a star rating.");
            if (text.trim().length < 10)
              return setError("Write at least 10 characters.");
            toast.success(`Review for ${kennel} submitted.`);
            onOpenChange(false);
          }}
        >
          <div className="space-y-1">
            <DialogTitle className="text-xl font-semibold text-ink">
              Write a Review
            </DialogTitle>
            <DialogDescription className="text-sm text-ink-muted">
              Rate {kennel} as a verified breeding partner.
            </DialogDescription>
          </div>
          <div className="flex gap-1" role="radiogroup" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => (
              // biome-ignore lint/a11y/useSemanticElements: star rating buttons
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={rating === n}
                aria-label={`${n} star${n > 1 ? "s" : ""}`}
                onClick={() => {
                  setRating(n);
                  setError("");
                }}
                className="p-0.5"
              >
                <StarIcon
                  className={cn(
                    "size-7",
                    n <= rating
                      ? "fill-brand text-brand"
                      : "fill-[#e5e7eb] text-[#e5e7eb]",
                  )}
                />
              </button>
            ))}
          </div>
          <Textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError("");
            }}
            placeholder="Share your experience with this breeder *"
            aria-label="Review"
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
              className="h-10 rounded-lg bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Submit Review
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Metric({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="px-6 py-4">
      <p className="text-2xl font-bold text-ink">{value}</p>
      <p className="mt-1 text-xs font-medium tracking-wide text-ink-muted uppercase">
        {label}
      </p>
    </div>
  );
}
