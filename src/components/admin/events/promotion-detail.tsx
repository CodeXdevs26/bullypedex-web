"use client";

import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

import {
  MODERATOR_CHECKLIST,
  MODERATOR_CHECKLIST_SHORT,
  type Promotion,
  type PromotionStatus,
  STATUS_COPY,
  STATUS_COPY_COMPACT,
} from "@/lib/mock/admin-events";
import { cn } from "@/lib/utils";

import {
  ApprovalDialog,
  ReasonDialog,
  ScheduleDialog,
} from "./decision-dialogs";
import { CheckCircle, PromotionForm } from "./promotion-form";
import { updatePromotion, usePromotions } from "./store";

type DialogKind = "approve" | "changes" | "reject" | "schedule" | null;
type Move = (
  s: PromotionStatus,
  patch?: Partial<Promotion>,
  message?: string,
) => void;

const fmtDate = (iso?: string) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      })
    : "TBA";

/** Statuses where the moderator checklist has already been completed. */
const VERIFIED: PromotionStatus[] = [
  "Approved",
  "Scheduled",
  "Published",
  "Expired",
];

/**
 * Promotion request review (44551:41282) + every decision state
 * (46656:532 approval verification, 46655:* changes requested / approved / scheduled / published / expired / draft / rejected).
 *
 * Two layouts, switched on the width of the content area (container query, so it follows the admin
 * shell rather than the viewport): the 1440 desktop design at ≥1024px, and the tablet design
 * (1024 / 768 frames) below that — two columns from 768px, one column under it.
 */
export function PromotionDetail({ id }: { id: string }) {
  const promotions = usePromotions();
  const p = promotions.find((x) => x.id === id);
  const [dialog, setDialog] = React.useState<DialogKind>(null);
  const [editing, setEditing] = React.useState(false);
  const [checks, setChecks] = React.useState<boolean[]>(() =>
    MODERATOR_CHECKLIST.map(() => false),
  );

  if (!p) {
    return (
      <div className="mx-auto max-w-[1121px] rounded-xl border border-[#e8e6f0] bg-white p-10 text-center">
        <h1 className="text-xl font-semibold text-ink">Promotion not found</h1>
        <p className="mt-2 text-sm text-ink-muted">
          This promotion request does not exist or was removed.
        </p>
        <Link
          href="/admin/events"
          className="mt-5 inline-flex rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Event Listings
        </Link>
      </div>
    );
  }

  if (editing)
    return <PromotionForm initial={p} onDone={() => setEditing(false)} />;

  const move: Move = (status, patch = {}, message) => {
    updatePromotion(p.id, { status, ...patch });
    setDialog(null);
    toast.success(message ?? `Promotion moved to ${status}.`);
  };

  const isReview = p.status === "Pending Review";
  const verified = VERIFIED.includes(p.status);
  const checklist = (labels: string[], className?: string) => (
    <ul className={className}>
      {labels.map((c, i) => (
        <li key={c}>
          <CheckCircle
            label={c}
            checked={checks[i] || verified}
            onToggle={() =>
              setChecks((s) => s.map((x, k) => (k === i ? !x : x)))
            }
          />
        </li>
      ))}
    </ul>
  );
  const decisionProps = {
    onChanges: () => setDialog("changes"),
    onApprove: () => setDialog("approve"),
    onReject: () => setDialog("reject"),
  };
  const lifecycleProps = {
    p,
    onAction: setDialog,
    onMove: move,
    onEdit: () => setEditing(true),
  };

  return (
    <div className="@container mx-auto max-w-[1121px]">
      <Link
        href="/admin/events"
        className="inline-flex items-center gap-2 text-[13px] font-medium text-brand hover:underline"
      >
        <ArrowLeftIcon className="size-3.5" /> Event Promotion Management
      </Link>
      <h1 className="mt-3 text-2xl font-bold text-ink">
        {isReview ? "Review Promotion Request" : `Promotion: ${p.status}`}
      </h1>
      <p className="mt-1.5 text-sm text-ink-muted">
        <span className="hidden @5xl:inline">
          Verify organizer-supplied information before approving a promotional
          listing.
        </span>
        <span className="@5xl:hidden">
          Verify organizer-provided details before approving any promotion.
        </span>
      </p>

      {/* ---------- desktop layout (1440 designs) ---------- */}
      <div className="hidden @5xl:block">
        <p className="mt-5 rounded-lg bg-lavender px-4 py-3 text-xs font-semibold tracking-wide text-brand uppercase">
          Request {p.id.toUpperCase()} · submitted {p.submitted} · decisions are
          recorded in the audit log
        </p>

        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_387px] gap-5">
          <div className="space-y-4">
            <Card title="Organizer & Event">
              <div className="grid grid-cols-[1.4fr_1fr] gap-x-8 gap-y-7">
                <Info label="Promotion title" value={p.title} />
                <Info label="Promotion category" value={p.category} />
                <Info
                  label="Organizer"
                  value={`${p.organizer || "—"} · ${p.organizerVerified ? "Verified" : "Not verified"}`}
                />
                <Info
                  label="Contact"
                  value={
                    p.contactEmail || "Organizer contact awaiting verification"
                  }
                />
              </div>
            </Card>

            <Card title="Promotional Content">
              <Info label="Event overview" value={p.overview || "—"} />
              <hr className="my-5 border-[#dee3eb]" />
              <div className="space-y-5">
                <Info
                  label="Activities & highlights"
                  value={p.activities || "—"}
                />
                <Info label="Why attend?" value={p.benefits || "—"} />
              </div>
            </Card>

            <Card title="Event Information & Official Link">
              <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                <Info
                  label="Date / time"
                  value={p.date || "To be confirmed by organizer"}
                />
                <Info label="Venue" value={p.venue || "To be confirmed"} />
              </div>
              <div className="mt-6">
                <p className="text-[10.5px] font-semibold tracking-wide text-ink-muted uppercase">
                  Official event URL
                </p>
                <OfficialLink p={p} className="mt-1.5 text-[13px]" />
              </div>
            </Card>

            <Card title="Promotional Assets">
              <div className="grid grid-cols-2 gap-4">
                <Asset
                  label="Cover / flyer"
                  src={p.cover}
                  empty="Awaiting verified organizer artwork"
                  tone="bg-[#f6f0fe]"
                />
                <Asset
                  label="Event photo gallery"
                  src={p.gallery?.[0]}
                  empty={
                    p.gallery?.length
                      ? `${p.gallery.length} photos uploaded`
                      : "No verified upload available"
                  }
                  tone="bg-lavender"
                />
              </div>
            </Card>
          </div>

          <aside className="flex flex-col gap-4">
            <Card title="Promotion Review Status">
              <StatusChip>{p.status}</StatusChip>
              <p className="mt-4 text-[12.8px] leading-5 text-ink-muted">
                {STATUS_COPY[p.status].detail}
              </p>
              <ReasonNote p={p} />
              <Window p={p} />
            </Card>

            <Card title="Moderator Approval Checklist">
              {checklist(MODERATOR_CHECKLIST, "space-y-6 pb-2")}
            </Card>

            {isReview ? (
              <Card title="Review Decisions" className="flex flex-1 flex-col">
                <p className="-mt-2 text-xs text-ink-muted">
                  Every decision requires a recorded reason or completed
                  checklist.
                </p>
                <Decisions {...decisionProps} className="mt-6" />
                <p className="mt-6 text-[11.6px] leading-5 text-ink-muted">
                  Approval, publication and expiry must be authorized, audited
                  and validated against the real listing state.
                </p>
              </Card>
            ) : (
              <Lifecycle {...lifecycleProps} />
            )}
          </aside>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-[#e8e6f0] bg-white p-4">
          <p className="text-[12.7px] text-ink-muted">
            {p.organizer || "Organizer"} · {p.category}
          </p>
          <Link
            href="/admin/events/queue"
            className={cn(action.outline, "w-[338px]")}
          >
            Back to Review Queue
          </Link>
        </div>
      </div>

      {/* ---------- tablet layout (1024 / 768 designs) ---------- */}
      <div className="@5xl:hidden">
        <div className="mt-6 grid gap-4 @3xl:grid-cols-[minmax(0,1fr)_342px] @3xl:gap-5">
          <div className="space-y-4">
            <Card title="Organizer & Event" compact>
              <p className="-mt-1 text-sm font-semibold text-ink">{p.title}</p>
              <p className="mt-4 text-[13px] text-ink-muted">
                {p.organizer || "Organizer"} ·{" "}
                {p.organizerVerified ? "Verified" : "Not verified"}
              </p>
              <p className="mt-5 text-[13px] text-ink-muted">
                {p.category} ·{" "}
                {p.date && p.venue
                  ? `${p.date} · ${p.venue}`
                  : "Dates and venue pending organizer confirmation"}
              </p>
            </Card>

            <Card title="Promotion Content" compact>
              <p className="-mt-1 text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
                Event overview
              </p>
              <p className="mt-3 text-[13px] leading-[21px] text-ink">
                {p.overview || "—"}
              </p>
              <p className="mt-8 text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
                Activities & advantages
              </p>
              <p className="mt-3 text-[13px] leading-[21px] text-ink">
                {p.activities || "—"}
              </p>
            </Card>

            <Card title="Official Organizer Information" compact>
              <p className="-mt-1 text-[13px] break-all text-brand">
                Website:{" "}
                {p.website ? (
                  <OfficialLink p={p} className="inline" />
                ) : (
                  "organizer URL awaiting verification"
                )}
              </p>
              <p className="mt-5 text-[13px] text-ink">
                Date and venue:{" "}
                {p.date && p.venue
                  ? `${p.date} · ${p.venue}`
                  : "to be confirmed"}
              </p>
              <p className="mt-5 text-[13px] text-ink-muted">
                Flyer and photo rights:{" "}
                {verified
                  ? "verified"
                  : p.cover
                    ? "flyer uploaded · not yet verified"
                    : "not yet verified"}
              </p>
            </Card>
          </div>

          <aside className="flex flex-col gap-4">
            <Card title="Reviewer Checklist" compact>
              {checklist(MODERATOR_CHECKLIST_SHORT, "space-y-6 pb-4")}
            </Card>

            {isReview ? (
              <Card title="Review Decision" compact>
                <p className="-mt-3 text-xs text-ink-muted">
                  Every decision requires a recorded reason or completed
                  checklist.
                </p>
                <Decisions {...decisionProps} compact className="mt-9" />
              </Card>
            ) : (
              <Lifecycle {...lifecycleProps} compact />
            )}
          </aside>
        </div>

        <p className="mt-8 rounded-xl bg-lavender px-3.5 py-4 text-[13px] leading-5 text-ink-muted">
          Backend must validate organizer evidence, reviewer authorization,
          reasons, audit records and publication state.
        </p>
      </div>

      <ApprovalDialog
        open={dialog === "approve"}
        onOpenChange={(o) => setDialog(o ? "approve" : null)}
        onConfirm={() =>
          move(
            "Approved",
            { reason: undefined },
            "Promotion approved. It can now be scheduled.",
          )
        }
      />
      <ReasonDialog
        kind="changes"
        open={dialog === "changes"}
        onOpenChange={(o) => setDialog(o ? "changes" : null)}
        onConfirm={(reason) =>
          move(
            "Changes Requested",
            { reason },
            "Change request sent to the organizer.",
          )
        }
      />
      <ReasonDialog
        kind="reject"
        open={dialog === "reject"}
        onOpenChange={(o) => setDialog(o ? "reject" : null)}
        onConfirm={(reason) =>
          move("Rejected", { reason }, "Promotion request rejected.")
        }
      />
      <ScheduleDialog
        open={dialog === "schedule"}
        onOpenChange={(o) => setDialog(o ? "schedule" : null)}
        onConfirm={(startDate, endDate) =>
          move(
            "Scheduled",
            { startDate, endDate },
            `Promotion scheduled for ${fmtDate(startDate)} – ${fmtDate(endDate)}.`,
          )
        }
      />
    </div>
  );
}

const action = {
  outline:
    "inline-flex h-[49px] w-full items-center justify-center rounded-lg border border-[#e4e2ec] bg-white text-sm font-semibold text-brand hover:bg-lavender-soft",
  primary:
    "inline-flex h-[49px] w-full items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white hover:bg-brand-hover",
  danger:
    "inline-flex h-[68px] w-full items-center justify-center rounded-lg border border-[#f5d0d4] bg-[#fef4f5] text-[14.5px] font-semibold text-[#ad333d] hover:bg-[#fde8ea]",
  compact:
    "inline-flex h-[39px] w-full items-center justify-center rounded-lg bg-brand text-[13.5px] font-semibold text-white hover:bg-brand-hover",
  compactOutline:
    "inline-flex h-[39px] w-full items-center justify-center rounded-lg border border-[#e4e2ec] bg-white text-[13.5px] font-semibold text-brand hover:bg-lavender-soft",
};

function Decisions({
  onChanges,
  onApprove,
  onReject,
  compact,
  className,
}: {
  onChanges: () => void;
  onApprove: () => void;
  onReject: () => void;
  compact?: boolean;
  className?: string;
}) {
  const h = compact ? "h-[43px] text-[13px]" : "";
  return (
    <div className={cn(compact ? "space-y-3" : "space-y-4", className)}>
      <button
        type="button"
        onClick={onChanges}
        className={cn(action.outline, h)}
      >
        Request Changes
      </button>
      <button
        type="button"
        onClick={onApprove}
        className={cn(action.primary, h)}
      >
        {compact ? "Approve Promotion" : "Approve for Promotion"}
      </button>
      <button
        type="button"
        onClick={onReject}
        className={cn(compact ? action.outline : action.danger, h)}
      >
        Reject Promotion
      </button>
    </div>
  );
}

function Lifecycle({
  p,
  onAction,
  onMove,
  onEdit,
  compact,
}: {
  p: Promotion;
  onAction: (d: DialogKind) => void;
  onMove: Move;
  onEdit: () => void;
  compact?: boolean;
}) {
  const btn = compact ? cn(action.compact, "h-11") : action.compact;
  const btnOutline = compact
    ? cn(action.compactOutline, "h-11")
    : action.compactOutline;
  const queue = (
    <Link href="/admin/events/queue" className={btn}>
      {compact ? "Review Queue" : "View Review Queue"}
    </Link>
  );

  let primary: React.ReactNode = null;
  let secondary: React.ReactNode = null;
  switch (p.status) {
    case "Draft":
      primary = (
        <button type="button" onClick={onEdit} className={btn}>
          {compact ? "Return to Editor" : "Open Draft Form"}
        </button>
      );
      secondary = (
        <button
          type="button"
          onClick={() => {
            if (!p.date || !p.venue || !p.website || !p.cover) {
              toast.error(
                "Complete the date, venue, website and cover flyer in the draft form first.",
              );
              return;
            }
            onMove("Pending Review", {}, "Promotion sent to the review queue.");
          }}
          className={btnOutline}
        >
          Submit for Review
        </button>
      );
      break;
    case "Changes Requested":
      primary = queue;
      secondary = (
        <button
          type="button"
          onClick={() =>
            onMove(
              "Pending Review",
              { reason: undefined },
              "Corrections received. Promotion is back in review.",
            )
          }
          className={btnOutline}
        >
          Mark Corrections Received
        </button>
      );
      break;
    case "Approved":
      primary = (
        <button
          type="button"
          onClick={() => onAction("schedule")}
          className={btn}
        >
          Schedule Publication
        </button>
      );
      break;
    case "Scheduled":
      primary = (
        <button
          type="button"
          onClick={() =>
            onMove("Published", {}, "Promotion published to the events page.")
          }
          className={btn}
        >
          Publish Now
        </button>
      );
      break;
    case "Published":
      primary = (
        <button
          type="button"
          onClick={() =>
            onMove(
              "Expired",
              {},
              "Promotion expired and removed from public listings.",
            )
          }
          className={btn}
        >
          Expire Listing
        </button>
      );
      break;
    case "Rejected":
      primary = queue;
      break;
    case "Expired":
      // Desktop design shows no action for an expired listing; the tablet design links back to the queue.
      primary = compact ? queue : null;
      break;
    default:
      primary = null;
  }

  if (compact) {
    const c = STATUS_COPY_COMPACT[p.status];
    return (
      <Card title="Promotion Status" compact className="flex flex-1 flex-col">
        <StatusChip wide>{c.chip}</StatusChip>
        <p className="mt-6 text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
          Next step
        </p>
        <p className="mt-3 text-[15px] font-semibold text-ink">{c.nextStep}</p>
        <p className="mt-6 text-[13px] leading-5 text-ink-muted">{c.detail}</p>
        <ReasonNote p={p} />
        <Window p={p} />
        <div className="mt-auto space-y-3 pt-8">
          {primary}
          {secondary}
        </div>
      </Card>
    );
  }

  return (
    <Card title="Promotion Lifecycle" className="flex flex-1 flex-col">
      <StatusChip wide>{p.status}</StatusChip>
      <p className="mt-7 text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
        Next step
      </p>
      <p className="mt-2 text-[17px] font-semibold text-ink">
        {STATUS_COPY[p.status].nextStep}
      </p>
      <p className="mt-8 text-[12.8px] leading-5 text-ink-muted">
        State changes require verified review, authorization, audit logging and
        server-side publication rules.
      </p>
      <div className="mt-auto space-y-3 pt-8">
        {primary}
        {secondary}
      </div>
    </Card>
  );
}

function ReasonNote({ p }: { p: Promotion }) {
  if (
    !p.reason ||
    (p.status !== "Changes Requested" && p.status !== "Rejected")
  )
    return null;
  return (
    <p className="mt-3 rounded-lg bg-[#fef4f5] px-3 py-2 text-[12.5px] text-[#ad333d]">
      <span className="font-semibold">Reviewer reason:</span> {p.reason}
    </p>
  );
}

function Window({ p }: { p: Promotion }) {
  if (!p.startDate) return null;
  return (
    <div className="mt-3 flex justify-between gap-3 rounded-lg bg-lavender-soft px-3 py-2 text-[11px] font-medium text-ink-muted">
      <span>START · {fmtDate(p.startDate)}</span>
      <span>END · {fmtDate(p.endDate)}</span>
    </div>
  );
}

function OfficialLink({ p, className }: { p: Promotion; className?: string }) {
  if (!p.website)
    return (
      <p className={cn("text-brand", className)}>
        Official organizer link not provided
      </p>
    );
  return (
    <a
      href={p.website}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className={cn("break-all text-brand hover:underline", className)}
    >
      {p.website}
      {p.organizerVerified ? "" : " · pending verification"}
    </a>
  );
}

function Card({
  title,
  children,
  className,
  compact,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  compact?: boolean;
}) {
  return (
    <section
      className={cn(
        "rounded-xl border border-[#e8e6f0] bg-white",
        compact ? "p-4 pb-6" : "p-5",
        className,
      )}
    >
      <h2
        className={cn(
          "font-semibold text-ink",
          compact ? "mb-5 text-lg" : "mb-5 text-[19px]",
        )}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function Info({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10.5px] font-semibold tracking-wide text-ink-muted uppercase">
        {label}
      </p>
      <p className="mt-1.5 text-sm leading-6 font-medium text-ink">{value}</p>
    </div>
  );
}

function StatusChip({
  children,
  wide,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-lg bg-lavender px-3 text-[12.5px] font-semibold tracking-wide text-brand uppercase",
        wide ? "flex w-full py-2.5 text-[13px]" : "min-w-[213px] py-2",
      )}
    >
      {children}
    </span>
  );
}

function Asset({
  label,
  src,
  empty,
  tone,
}: {
  label: string;
  src?: string;
  empty: string;
  tone: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg border border-[#e4def9] p-3",
        tone,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={label}
          width={56}
          height={56}
          unoptimized
          className="size-14 shrink-0 rounded-md object-cover"
        />
      ) : null}
      <div className="min-w-0">
        <p className="text-[13.5px] font-medium text-ink">{label}</p>
        <p className="mt-0.5 text-[11.8px] text-ink-muted">
          {src ? "Organizer artwork uploaded" : empty}
        </p>
      </div>
    </div>
  );
}
