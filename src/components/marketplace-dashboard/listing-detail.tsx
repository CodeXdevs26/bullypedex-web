"use client";

import {
  Archive,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  MapPin,
  MessageSquareText,
  Pencil,
  Play,
  Trash2,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatMoney } from "@/lib/mock/core";
import {
  ENGAGEMENT_TREND,
  type HealthReport,
  type MyListing,
} from "@/lib/mock/marketplace-dashboard";
import { cn } from "@/lib/utils";
import { ListingStatusChip } from "./listing-row";
import { DASH } from "./shell";
import { useDashboard } from "./store";
import { DCard, EmptyState } from "./ui";

export function HealthReportCard({ report }: { report: HealthReport }) {
  return (
    <DCard className="flex items-start gap-3 p-4">
      <span className="flex h-10 w-[37px] shrink-0 flex-col items-center justify-center rounded-md border border-brand/10 bg-lavender text-brand">
        <FileText className="size-4" />
        <span className="text-[9px] leading-3 font-bold">
          {/\.(jpe?g|png|webp)$/i.test(report.name) ? "IMG" : "PDF"}
        </span>
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate text-xs font-semibold text-ink">
            {report.name}
          </p>
          <button
            type="button"
            onClick={() => toast.success(`Downloading ${report.name}`)}
            className="flex size-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-ink-muted hover:text-brand"
            aria-label={`Download ${report.name}`}
          >
            <Download className="size-4" />
          </button>
        </div>
        <p className="text-[11px] leading-4 text-ink-muted">{report.issuer}</p>
        <p className="text-[11px] leading-4 text-slate-400">{report.meta}</p>
      </div>
    </DCard>
  );
}

function Sparkline({ points }: { points: number[] }) {
  const w = 386;
  const h = 48;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const xy = points.map((p, i) => [
    (i / (points.length - 1)) * w,
    h - ((p - min) / (max - min || 1)) * (h - 6) - 3,
  ]);
  const line = xy.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="h-12 w-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polygon
        points={`0,${h} ${line} ${w},${h}`}
        fill="#4325f5"
        fillOpacity={0.08}
      />
      <polyline
        points={line}
        fill="none"
        stroke="#4325f5"
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Thumb({
  src,
  index,
  active,
  onSelect,
  extra = 0,
}: {
  src: string;
  index: number;
  active: boolean;
  onSelect: (i: number) => void;
  extra?: number;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      className={cn(
        "relative aspect-[149/127] overflow-hidden rounded-xl border-2",
        active ? "border-brand" : "border-transparent",
      )}
      aria-label={`Show photo ${index + 1}`}
    >
      <Image src={src} alt="" fill sizes="150px" className="object-cover" />
      {extra > 0 ? (
        <span className="absolute inset-0 flex items-center justify-center bg-black/50 font-jakarta text-sm font-semibold text-white">
          +{extra}
        </span>
      ) : null}
    </button>
  );
}

function Gallery({ listing }: { listing: MyListing }) {
  const [active, setActive] = React.useState(0);
  const thumbs = listing.photos.slice(0, 4);
  const extra = listing.photos.length - 4;
  return (
    <div className="space-y-4">
      <div className="relative aspect-[788/528] overflow-hidden rounded-2xl bg-slate-100">
        <Image
          src={listing.photos[active]}
          alt={listing.name}
          fill
          priority
          sizes="(min-width: 1024px) 788px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="grid grid-cols-5 gap-2 sm:gap-4">
        {thumbs.slice(0, 3).map((src, i) => (
          <Thumb
            key={src}
            src={src}
            index={i}
            active={active === i}
            onSelect={setActive}
          />
        ))}
        <button
          type="button"
          onClick={() => toast("Video preview is coming soon")}
          className="flex aspect-[149/127] items-center justify-center rounded-xl border border-brand/10 bg-lavender text-[#474554]"
          aria-label="Play listing video"
        >
          <Play className="size-6" />
        </button>
        {thumbs[3] ? (
          <Thumb
            src={thumbs[3]}
            index={3}
            active={active === 3}
            onSelect={setActive}
            extra={extra}
          />
        ) : null}
      </div>
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full transition-colors",
        checked ? "bg-brand" : "bg-slate-300",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 size-5 rounded-full border border-slate-200 bg-white shadow transition-transform",
          checked && "translate-x-5",
        )}
      />
    </button>
  );
}

export function ListingDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { listings, updateListing, removeListing } = useDashboard();
  const [confirm, setConfirm] = React.useState(false);
  const listing = listings.find((l) => l.id === id);

  if (!listing)
    return (
      <EmptyState
        title="Listing not found"
        body="This listing may have been deleted or archived."
        action={
          <Button asChild className="bg-brand hover:bg-brand-hover">
            <Link href={`${DASH}/listings`}>Back to My Listings</Link>
          </Button>
        }
      />
    );

  const details = [
    { label: "Breed", value: listing.breed },
    {
      label: "Sex",
      value:
        listing.category === "Stud Service"
          ? `${listing.sex} (Stud)`
          : listing.sex,
    },
    { label: "Age", value: listing.age },
    { label: "Date of Birth", value: listing.dateOfBirth },
    { label: "Color", value: listing.color },
    { label: "Pattern", value: listing.pattern },
  ];

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:gap-6">
      <div className="min-w-0 flex-1 space-y-8 lg:max-w-[788px]">
        <Gallery listing={listing} />

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-[32px] leading-8 font-bold text-ink">
                {listing.name}
              </h1>
              {listing.verifiedStud ? (
                <span className="inline-flex h-[22px] items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="size-3 text-emerald-600" />
                  Verified Stud
                </span>
              ) : null}
            </div>
            <ListingStatusChip status={listing.status} />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-jakarta text-[40px] leading-[48px] font-bold text-brand">
              {formatMoney(listing.price)}
            </p>
            <span className="inline-flex h-[26px] items-center rounded-md border border-brand/10 bg-lavender px-2.5 text-xs font-semibold text-brand">
              #{listing.bpkcId}
            </span>
          </div>
          <p className="flex items-center gap-2 text-base text-ink-muted">
            <MapPin className="size-4 text-[#787586]" />
            {listing.location}
          </p>
          {listing.status === "Pending Approval" ? (
            <div className="flex items-start gap-3 rounded-xl border border-purple-100 bg-[#faf5ff] p-4 text-sm text-[#7e22ce]">
              <Clock className="mt-0.5 size-4 shrink-0" />
              <div>
                <p className="font-semibold">Pending approval</p>
                <p className="mt-0.5 text-[13px] leading-5">
                  Under review by Bully Pedex registry team. Your listing will
                  go live on the marketplace once the pedigree and photos are
                  verified (usually within 24–48 hours).
                </p>
              </div>
            </div>
          ) : null}
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-ink">
            About {listing.name}
          </h2>
          <div className="space-y-4 font-jakarta text-base leading-6 text-ink-muted">
            {listing.description.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-ink">Dog Details</h2>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
            {details.map((d) => (
              <div key={d.label}>
                <dt className="text-xs leading-4 text-ink-muted">{d.label}</dt>
                <dd className="mt-1 text-base leading-6 font-medium text-ink">
                  {d.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-ink">Health Report</h2>
          {listing.healthReports.length ? (
            listing.healthReports.map((r) => (
              <HealthReportCard key={r.name} report={r} />
            ))
          ) : (
            <p className="text-sm text-ink-muted">
              No health documents uploaded yet.
            </p>
          )}
        </section>
      </div>

      <aside className="w-full space-y-6 lg:w-[450px] lg:shrink-0">
        <DCard className="space-y-5 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-ink">
              Listing Analytics
            </h3>
            <span className="text-xs text-slate-400">Last 30 Days</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs font-semibold text-slate-400">VIEWS</p>
              <p className="mt-1 text-2xl leading-8 font-bold text-ink">
                {listing.views}
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                <TrendingUp className="size-3" />+{listing.viewsTrend}%
              </p>
            </div>
            <div className="rounded-xl border border-purple-100 bg-[#faf5ff] p-3">
              <p className="text-xs font-semibold text-brand">INQUIRIES</p>
              <p className="mt-1 text-2xl leading-8 font-bold text-brand">
                {listing.inquiries}
              </p>
              <p className="mt-1 text-[10px] font-medium text-brand">
                {listing.unreadInquiries} unread
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs font-semibold text-slate-400">SAVES</p>
              <p className="mt-1 text-2xl leading-8 font-bold text-ink">
                {listing.saves}
              </p>
              <p className="mt-1 text-[10px] font-medium text-ink-muted">
                Watchlist
              </p>
            </div>
          </div>
          <div>
            <p className="text-xs font-medium text-ink-muted">
              Monthly Engagement Trend
            </p>
            <div className="mt-2 rounded-lg bg-slate-50 p-2">
              <Sparkline points={ENGAGEMENT_TREND} />
            </div>
          </div>
          <Link
            href={`${DASH}/inquiries`}
            className="flex h-16 items-center gap-3 rounded-xl bg-slate-100 px-5 text-sm font-semibold text-ink hover:bg-lavender"
          >
            <MessageSquareText className="size-4 text-slate-800" />
            View {listing.inquiries} Inquiries &amp; Messages
          </Link>
        </DCard>

        <DCard className="space-y-5 p-6">
          <h3 className="text-base font-semibold text-ink">Manage Listing</h3>
          <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-4">
            <div>
              <p className="text-sm font-semibold text-ink">
                Public Visibility
              </p>
              <p className="mt-0.5 text-xs leading-4 text-ink-muted">
                {listing.visible
                  ? "Listed on Bully Pedex marketplace"
                  : "Hidden from the marketplace"}
              </p>
            </div>
            <Toggle
              label="Public visibility"
              checked={listing.visible}
              onChange={(v) => {
                if (listing.status !== "Active") {
                  toast.info(
                    listing.status === "Archived"
                      ? "Restore this listing before making it public."
                      : "Only approved listings can be made public.",
                  );
                  return;
                }
                updateListing(listing.id, { visible: v });
                toast.success(
                  v
                    ? "Listing is now public"
                    : "Listing hidden from the marketplace",
                );
              }}
            />
          </div>
          <div className="space-y-3">
            <Button
              asChild
              className="h-11 w-full rounded-lg bg-brand text-sm font-semibold hover:bg-brand-hover"
            >
              <Link href={`${DASH}/listings/new?edit=${listing.id}`}>
                <Pencil className="size-3.5" />
                Edit Listing Details
              </Link>
            </Button>
            <button
              type="button"
              onClick={() => setConfirm(true)}
              className="flex w-full items-center justify-center gap-2 text-xs font-semibold text-rose-600 hover:underline"
            >
              <Trash2 className="size-3" />
              {listing.status === "Archived"
                ? "Restore or Delete Listing"
                : "Archive or Delete Listing"}
            </button>
          </div>
        </DCard>
      </aside>

      <Dialog open={confirm} onOpenChange={setConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {listing.status === "Archived" ? "Restore" : "Archive"} or delete
              “{listing.name}”?
            </DialogTitle>
            <DialogDescription>
              Archiving hides the listing but keeps its history. Deleting
              removes it permanently.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-2">
            {listing.status === "Archived" ? (
              <Button
                variant="outline"
                onClick={() => {
                  updateListing(listing.id, {
                    status: "Active",
                    visible: true,
                  });
                  setConfirm(false);
                  toast.success(`${listing.name} restored`);
                }}
              >
                <Archive className="size-4" />
                Restore
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => {
                  updateListing(listing.id, {
                    status: "Archived",
                    visible: false,
                  });
                  setConfirm(false);
                  toast.success(`${listing.name} archived`);
                }}
              >
                <Archive className="size-4" />
                Archive
              </Button>
            )}
            <Button
              className="bg-rose-600 text-white hover:bg-rose-700"
              onClick={() => {
                removeListing(listing.id);
                toast.success(`${listing.name} deleted`);
                router.push(`${DASH}/listings`);
              }}
            >
              <Trash2 className="size-4" />
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
