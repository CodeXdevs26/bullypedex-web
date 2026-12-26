"use client";

import {
  BadgeCheck,
  Clock,
  Eye,
  MapPin,
  MessageSquare,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { formatMoney } from "@/lib/mock/core";
import type {
  ListingStatus,
  MyListing,
} from "@/lib/mock/marketplace-dashboard";
import { DASH } from "./shell";
import { Chip, ListingThumb } from "./ui";

export function ListingStatusChip({ status }: { status: ListingStatus }) {
  if (status === "Active")
    return (
      <Chip tone="green" dot>
        Active
      </Chip>
    );
  if (status === "Pending Approval")
    return (
      <Chip tone="brand" icon={<Clock className="size-2.5" />}>
        Pending Approval
      </Chip>
    );
  if (status === "Rejected")
    return (
      <Chip tone="rose" icon={<XCircle className="size-2.5" />}>
        Rejected
      </Chip>
    );
  return <Chip tone="slate">Archived</Chip>;
}

export function ListingKindChip({ listing }: { listing: MyListing }) {
  if (listing.verifiedStud)
    return (
      <span className="inline-flex h-[19px] items-center gap-1 rounded-full bg-lavender px-2 text-[10px] font-semibold text-brand">
        <BadgeCheck className="size-[11px]" />
        Verified Stud
      </span>
    );
  const label =
    listing.category === "Dog"
      ? "Adult Dog"
      : listing.category === "Puppy"
        ? "Puppy"
        : "Stud";
  return (
    <span className="inline-flex h-[19px] items-center rounded-full bg-slate-100 px-2 text-[10px] font-semibold text-ink-muted">
      {label}
    </span>
  );
}

export function ListingRow({ listing }: { listing: MyListing }) {
  const pending = listing.status === "Pending Approval";
  const detailHref = `${DASH}/listings/${listing.id}`;
  return (
    <div className="flex flex-col gap-4 border-b border-slate-100 px-1 py-5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:px-3">
      <div className="flex min-w-0 gap-4">
        <ListingThumb
          src={listing.photos[0]}
          alt={listing.name}
          count={listing.photos.length}
        />
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg leading-[23px] font-semibold text-ink">
              {listing.name}
            </h3>
            <ListingStatusChip status={listing.status} />
            <ListingKindChip listing={listing} />
          </div>
          <p className="text-xs leading-4 text-ink-muted">
            {listing.variety} • {listing.color} •{" "}
            <span className="font-mono">#{listing.bpkcId}</span>
          </p>
          {pending ? (
            <p className="inline-flex items-center gap-1.5 rounded-md bg-[#faf5ff] px-2 py-0.5 text-xs leading-4 text-[#7e22ce]">
              <Clock className="size-3" />
              Under review by Bully Pedex registry team
            </p>
          ) : (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs leading-4">
              <span className="inline-flex items-center gap-1 text-ink-muted">
                <MapPin className="size-3 text-slate-400" />
                {listing.location}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-400">
                <Eye className="size-3.5" />
                {listing.views.toLocaleString()} views
              </span>
              <span className="inline-flex items-center gap-1 font-medium text-brand">
                <MessageSquare className="size-3" />
                {listing.inquiries} inquiries
              </span>
            </div>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-end justify-between gap-3 sm:flex-col sm:items-end">
        <div className="sm:text-right">
          <p className="text-xl leading-5 font-bold text-ink">
            {formatMoney(listing.price)}
          </p>
          <p className="mt-1 text-[10px] leading-[15px] font-semibold tracking-wide text-slate-400">
            {listing.priceLabel}
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href={detailHref}
            className="inline-flex h-7 items-center rounded-md bg-lavender px-3.5 text-xs font-semibold text-brand hover:bg-brand hover:text-white"
          >
            {pending ? "View Status" : "View Details"}
          </Link>
          <Link
            href={`${DASH}/listings/new?edit=${listing.id}`}
            className="inline-flex h-7 items-center rounded-md bg-slate-100 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
          >
            Edit
          </Link>
        </div>
      </div>
    </div>
  );
}
