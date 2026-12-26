"use client";

import { XIcon } from "lucide-react";
import Image from "next/image";
import React from "react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  type AdminRegistration,
  CORRECTION_PRESETS,
  type CorrectionNotice,
} from "@/lib/mock/admin";
import { cn } from "@/lib/utils";

function ModalHeader({ title }: { title: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <DialogTitle className="text-lg leading-7 font-semibold text-[#191c1e]">
        {title}
      </DialogTitle>
      <DialogClose
        className="grid size-[39px] shrink-0 place-items-center rounded-full bg-[#f8f8f8] hover:bg-[#eee]"
        aria-label="Close"
      >
        <XIcon className="size-5" />
      </DialogClose>
    </div>
  );
}

function StepLabel({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#334155] uppercase">
      <span className="grid size-4 place-items-center rounded-full bg-brand text-[10px] text-white">
        {n}
      </span>
      {children}
    </p>
  );
}

const noticeFor = (
  category: string,
  reg: AdminRegistration,
): CorrectionNotice => ({
  category,
  headline:
    category === "Custom Reason"
      ? "Action Required: "
      : `Action Required: ${category}`,
  message:
    category === "Custom Reason"
      ? ""
      : `Our team reviewed ${reg.callName}'s application (${reg.number}). ${
          {
            "Missing Signature Page":
              "We just need the signed page of your current registry paperwork to approve it.",
            "Blurry / Unreadable Scan":
              "One of your uploaded documents is blurry or unreadable. Please upload a clearer scan.",
            "Missing Mandatory Photo":
              "Please upload all three mandatory photos (front, side profile and rear).",
            "Microchip Mismatch":
              "The microchip number on the application does not match your paperwork. Please confirm it.",
            "Incomplete Pedigree Lineage":
              "Some ancestors in the pedigree are missing. Please complete the sire and dam lineage.",
          }[category] ?? ""
        }`,
});

/** Figma "Request Application Correction / Issue Action Notice" modal (44544:23657). */
export function RequestCorrectionDialog({
  open,
  onOpenChange,
  registration,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  registration: AdminRegistration;
  onSubmit: (notice: CorrectionNotice) => void;
}) {
  const [notice, setNotice] = React.useState<CorrectionNotice>(() =>
    noticeFor(CORRECTION_PRESETS[0], registration),
  );
  const [error, setError] = React.useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const headline = notice.headline.trim();
    if (!headline || headline === "Action Required:")
      return setError("Add a notice headline for the customer.");
    if (notice.message.trim().length < 10)
      return setError(
        "Explain what the customer needs to correct (at least 10 characters).",
      );
    setError("");
    onSubmit({ ...notice, headline, message: notice.message.trim() });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[92dvh] gap-5 overflow-y-auto p-6 sm:max-w-[709px]"
      >
        <form onSubmit={submit} noValidate className="space-y-5">
          <ModalHeader title="Request Application Correction / Issue Action Notice" />
          <DialogDescription className="sr-only">
            Choose a reason and write the notice the customer will see.
          </DialogDescription>

          <fieldset className="space-y-3 rounded-xl border border-[#e2e8f0] p-4">
            <legend className="sr-only">Correction category</legend>
            <StepLabel n={1}>Correction Category / Quick Preset</StepLabel>
            <div className="grid gap-2 sm:grid-cols-2">
              {CORRECTION_PRESETS.map((p) => {
                const on = notice.category === p;
                return (
                  <label
                    key={p}
                    className={cn(
                      "flex h-10 cursor-pointer items-center gap-2.5 rounded-lg border px-3 text-xs font-medium",
                      on
                        ? "border-brand bg-[#eef2ff] text-[#312e81]"
                        : "border-[#e2e8f0] bg-white text-[#334155] hover:border-brand/50",
                    )}
                  >
                    <input
                      type="radio"
                      name="preset"
                      checked={on}
                      onChange={() => setNotice(noticeFor(p, registration))}
                      className="size-3.5 accent-[#0075ff]"
                    />
                    {p}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="space-y-3 rounded-xl border border-[#e2e8f0] p-4">
            <StepLabel n={2}>Customer Notice &amp; Message</StepLabel>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#475569]">
                Notice Headline (Customer Status Title) *
              </span>
              <input
                value={notice.headline}
                onChange={(e) =>
                  setNotice({ ...notice, headline: e.target.value })
                }
                className="h-[38px] w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 text-sm text-[#0f172a] outline-none focus:border-brand"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#475569]">
                Customer Instructions / Explanation *
              </span>
              <textarea
                value={notice.message}
                onChange={(e) =>
                  setNotice({ ...notice, message: e.target.value })
                }
                rows={3}
                placeholder="Describe what needs to be corrected..."
                className="w-full resize-none rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs leading-5 text-[#1e293b] outline-none focus:border-brand"
              />
            </label>
            {error ? (
              <p role="alert" className="text-xs text-danger">
                {error}
              </p>
            ) : null}
          </div>

          <div className="flex justify-end gap-3">
            <DialogClose className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#e5e7eb] px-4 text-xs font-medium text-black hover:bg-[#f8f8f8]">
              <XIcon className="size-4" />
              Cancel
            </DialogClose>
            <button
              type="submit"
              className="h-10 min-w-[102px] rounded-lg bg-brand px-5 text-xs font-medium text-white hover:bg-brand-hover"
            >
              Submit
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Figma "Registration Approved!" (44544:24383) → "Assign BPKC Number" (44627:6646).
 * Approving opens the success step, which leads to the BPKC number step.
 */
export function ApproveDialog({
  open,
  onOpenChange,
  registration,
  onAssign,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  registration: AdminRegistration;
  onAssign: (bpkcId: string) => void;
}) {
  const [step, setStep] = React.useState<"approved" | "assign">("approved");
  const [bpkc, setBpkc] = React.useState(
    `BPKC-${registration.number.slice(-6)}`,
  );
  const [error, setError] = React.useState("");

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o);
        if (!o) setStep("approved");
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="gap-6 p-6 sm:max-w-[709px]"
      >
        {step === "approved" ? (
          <>
            <ModalHeader title="Registration Approved" />
            <div className="flex flex-col items-center gap-3 text-center">
              <Image
                src="/check.png"
                alt=""
                width={74}
                height={74}
                className="size-[74px]"
              />
              <p className="text-xl font-semibold text-[#0f172a]">
                Registration Approved!
              </p>
              <DialogDescription className="max-w-[330px] text-sm text-[#64748b]">
                The application has been reviewed and approved. Now assign a
                certificate number to continue.
              </DialogDescription>
            </div>
            <button
              type="button"
              onClick={() => setStep("assign")}
              className="h-[41px] w-full rounded-lg bg-brand text-xs font-medium text-white hover:bg-brand-hover"
            >
              Assign BPKC Number
            </button>
          </>
        ) : (
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (!/^BPKC-\d{4,}$/i.test(bpkc.trim()))
                return setError("Use the format BPKC-000123");
              onAssign(bpkc.trim().toUpperCase());
            }}
          >
            <ModalHeader title="Assign BPKC Number" />
            <DialogDescription className="sr-only">
              Confirm the BPKC number for this registration.
            </DialogDescription>
            <div>
              <p className="text-xs font-medium tracking-wide text-[#64748b] uppercase">
                Certificate Number
              </p>
              <p className="mt-1 text-base font-semibold text-[#0f172a]">
                {registration.number}
              </p>
            </div>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#475569]">
                BPKC Number
              </span>
              <input
                value={bpkc}
                onChange={(e) => {
                  setBpkc(e.target.value);
                  setError("");
                }}
                className="h-[42px] w-full rounded-lg border border-[#e2e8f0] bg-white px-4 text-sm text-[#0f172a] shadow-xs outline-none focus:border-brand"
              />
              {error ? (
                <span className="text-xs text-danger">{error}</span>
              ) : null}
            </label>
            <button
              type="submit"
              className="h-9 w-full rounded-lg bg-brand text-xs font-medium text-white hover:bg-brand-hover"
            >
              Confirm &amp; Assign
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function RejectDialog({
  open,
  onOpenChange,
  onReject,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onReject: (reason: string) => void;
}) {
  const [reason, setReason] = React.useState("");
  const [error, setError] = React.useState("");
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="gap-5 p-6 sm:max-w-[560px]"
      >
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (reason.trim().length < 10)
              return setError(
                "A rejection reason of at least 10 characters is required.",
              );
            onReject(reason.trim());
          }}
        >
          <ModalHeader title="Reject Registration" />
          <DialogDescription className="text-sm text-ink-muted">
            The applicant will be notified with the reason below. This cannot be
            undone.
          </DialogDescription>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#475569]">
              Reason for rejection *
            </span>
            <textarea
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                setError("");
              }}
              rows={4}
              placeholder="e.g. The submitted paperwork belongs to a different dog."
              className="w-full resize-none rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-sm text-ink outline-none focus:border-brand"
            />
            {error ? (
              <span className="text-xs text-danger">{error}</span>
            ) : null}
          </label>
          <div className="flex justify-end gap-3">
            <DialogClose className="h-10 rounded-lg border border-[#e5e7eb] px-4 text-xs font-medium text-black hover:bg-[#f8f8f8]">
              Cancel
            </DialogClose>
            <button
              type="submit"
              className="h-10 rounded-lg bg-[#e11d48] px-5 text-xs font-medium text-white hover:bg-[#be123c]"
            >
              Reject Registration
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function ConfirmDeleteDialog({
  open,
  onOpenChange,
  title,
  description,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: string;
  description: string;
  onConfirm: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogTitle className="text-lg font-semibold text-ink">
          {title}
        </DialogTitle>
        <DialogDescription className="text-sm text-ink-muted">
          {description}
        </DialogDescription>
        <div className="flex justify-end gap-3">
          <DialogClose className="h-10 rounded-lg border border-[#e5e7eb] px-4 text-xs font-medium text-black hover:bg-[#f8f8f8]">
            Cancel
          </DialogClose>
          <button
            type="button"
            onClick={onConfirm}
            className="h-10 rounded-lg bg-[#ba1a1a] px-5 text-xs font-medium text-white hover:bg-[#a01616]"
          >
            Delete
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
