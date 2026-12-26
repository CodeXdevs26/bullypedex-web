"use client";

import React from "react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { APPROVAL_REQUIREMENTS } from "@/lib/mock/admin-events";
import { cn } from "@/lib/utils";

type BaseProps = { open: boolean; onOpenChange: (o: boolean) => void };

const contentCls =
  "max-h-[92dvh] overflow-y-auto rounded-2xl p-6 sm:max-w-[740px] sm:p-8";

function Actions({
  onCancel,
  confirmLabel,
  disabled,
  tone = "brand",
}: {
  onCancel: () => void;
  confirmLabel: string;
  disabled?: boolean;
  tone?: "brand" | "danger";
}) {
  return (
    <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
      <button
        type="button"
        onClick={onCancel}
        className="h-[50px] rounded-lg border border-[#e4e2ec] bg-white px-10 text-sm font-semibold text-brand hover:bg-lavender-soft"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={disabled}
        className={cn(
          "h-[50px] rounded-lg px-6 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50",
          tone === "danger"
            ? "bg-[#ba1a1a] hover:bg-[#a01616]"
            : "bg-brand hover:bg-brand-hover",
        )}
      >
        {confirmLabel}
      </button>
    </div>
  );
}

/** "Request changes — reason required" (46655:1748) and "Reject — reason required" (46655:1922). */
export function ReasonDialog({
  open,
  onOpenChange,
  kind,
  onConfirm,
}: BaseProps & {
  kind: "changes" | "reject";
  onConfirm: (reason: string) => void;
}) {
  const [reason, setReason] = React.useState("");
  const [touched, setTouched] = React.useState(false);
  const copy =
    kind === "changes"
      ? {
          title: "Request Organizer Changes",
          body: "Explain precisely what the organizer must correct before the promotion can be reviewed again.",
          placeholder:
            "Example: Verify your official event URL and replace the unapproved event flyer.",
          confirm: "Send Change Request",
        }
      : {
          title: "Reject Promotion Request",
          body: "Record the policy or eligibility reason. The event will not be published through Bully Pedex.",
          placeholder:
            "Example: Event sponsored by another dog registry; this promotion is ineligible.",
          confirm: "Reject Promotion",
        };
  const error =
    reason.trim().length < 10
      ? "A reviewer reason of at least 10 characters is required."
      : "";

  React.useEffect(() => {
    if (open) {
      setReason("");
      setTouched(false);
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={contentCls}>
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            setTouched(true);
            if (error) return;
            onConfirm(reason.trim());
          }}
        >
          <div className="space-y-4 pb-3">
            <DialogTitle className="text-2xl font-semibold text-ink">
              {copy.title}
            </DialogTitle>
            <DialogDescription className="text-[15px] text-ink-muted">
              {copy.body}
            </DialogDescription>
          </div>
          <div className="space-y-3">
            <label
              htmlFor="reviewer-reason"
              className="text-xs font-semibold tracking-wide text-brand uppercase"
            >
              Reviewer reason *
            </label>
            <Textarea
              id="reviewer-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder={copy.placeholder}
              aria-invalid={touched && !!error}
              className="min-h-[122px] rounded-lg border-[#e4e2ec] bg-[#fafbfc] p-4 text-sm"
            />
            {touched && error ? (
              <p className="text-xs text-danger">{error}</p>
            ) : null}
          </div>
          <p className="rounded-lg bg-lavender px-4 py-3 text-[12.7px] leading-5 text-brand">
            A non-empty reason, authorized reviewer identity and an immutable
            audit entry are recorded with every decision.
          </p>
          <Actions
            onCancel={() => onOpenChange(false)}
            confirmLabel={copy.confirm}
            tone={kind === "reject" ? "danger" : "brand"}
          />
        </form>
      </DialogContent>
    </Dialog>
  );
}

/** "Review Before Approval" checklist dialog (46656:532). */
export function ApprovalDialog({
  open,
  onOpenChange,
  onConfirm,
}: BaseProps & { onConfirm: () => void }) {
  const [checked, setChecked] = React.useState<boolean[]>(() =>
    APPROVAL_REQUIREMENTS.map(() => false),
  );
  React.useEffect(() => {
    if (open) setChecked(APPROVAL_REQUIREMENTS.map(() => false));
  }, [open]);
  const all = checked.every(Boolean);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={contentCls}>
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (all) onConfirm();
          }}
        >
          <div className="space-y-4">
            <DialogTitle className="text-[23px] font-semibold text-ink">
              Review Before Approval
            </DialogTitle>
            <DialogDescription className="text-sm text-ink-muted">
              Confirm the organizer and content meet publication requirements
              before changing the promotion state.
            </DialogDescription>
          </div>
          <ul className="space-y-2 py-2">
            {APPROVAL_REQUIREMENTS.map((r, i) => (
              <li key={r}>
                <div className="flex min-h-10 items-center gap-3 text-[13.4px] text-ink">
                  <Checkbox
                    id={`approval-req-${i}`}
                    checked={checked[i]}
                    onCheckedChange={(v) =>
                      setChecked((c) =>
                        c.map((x, k) => (k === i ? v === true : x)),
                      )
                    }
                    className="size-[18px] rounded-[4px] border-[#bdbac9] bg-white data-checked:border-brand data-checked:bg-brand"
                  />
                  <label
                    htmlFor={`approval-req-${i}`}
                    className="cursor-pointer"
                  >
                    {r}
                  </label>
                </div>
              </li>
            ))}
          </ul>
          <p className="rounded-lg bg-lavender px-4 py-3 text-[12.8px] leading-5 text-brand">
            Every check is required. The authorized reviewer identity, audit log
            entry and official organizer information are stored with the
            approval.
          </p>
          <Actions
            onCancel={() => onOpenChange(false)}
            confirmLabel="Approve Promotion"
            disabled={!all}
          />
        </form>
      </DialogContent>
    </Dialog>
  );
}

/** Publication window for an approved promotion. */
export function ScheduleDialog({
  open,
  onOpenChange,
  onConfirm,
}: BaseProps & { onConfirm: (start: string, end: string) => void }) {
  const [start, setStart] = React.useState("");
  const [end, setEnd] = React.useState("");
  const [error, setError] = React.useState("");
  React.useEffect(() => {
    if (open) {
      setStart("");
      setEnd("");
      setError("");
    }
  }, [open]);

  const inputCls =
    "h-11 w-full rounded-lg border border-[#e4e2ec] bg-[#fafbfc] px-3.5 text-sm text-ink outline-none focus:border-brand";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn(contentCls, "sm:max-w-[560px]")}>
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (!start || !end)
              return setError("Start and end / expiry dates are required.");
            if (end < start)
              return setError(
                "The end date must be on or after the start date.",
              );
            onConfirm(start, end);
          }}
        >
          <div className="space-y-2">
            <DialogTitle className="text-2xl font-semibold text-ink">
              Schedule Publication
            </DialogTitle>
            <DialogDescription className="text-sm text-ink-muted">
              Set the promotion visibility window. The listing goes public on
              the start date and expires automatically.
            </DialogDescription>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5 text-sm font-medium text-ink">
              Start date *
              <input
                type="date"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className={inputCls}
              />
            </label>
            <label className="space-y-1.5 text-sm font-medium text-ink">
              End / expiry date *
              <input
                type="date"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                className={inputCls}
              />
            </label>
          </div>
          {error ? <p className="text-xs text-danger">{error}</p> : null}
          <Actions
            onCancel={() => onOpenChange(false)}
            confirmLabel="Schedule Promotion"
          />
        </form>
      </DialogContent>
    </Dialog>
  );
}
