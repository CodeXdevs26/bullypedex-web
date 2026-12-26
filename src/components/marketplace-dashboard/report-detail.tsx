"use client";

import { Check, Paperclip, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/mock/core";
import type { ListingReport } from "@/lib/mock/marketplace-dashboard";
import { cn } from "@/lib/utils";
import { HealthReportCard } from "./listing-detail";
import { ReportStatusChip } from "./reports-view";
import { DASH } from "./shell";
import { useDashboard } from "./store";
import { DCard, EmptyState } from "./ui";

const MAX = 600;

const STATUS_COPY: Record<ListingReport["status"], string> = {
  "Action Required":
    "A buyer reported an issue with this listing. Provide quick clarification or proof of pedigree below for Admin Verification",
  "Under Investigation":
    "Thanks for your response. The Bully Pedex team is reviewing your clarification and proof — you'll be notified once a decision is made.",
  Resolved:
    "This report has been reviewed and resolved by the Bully Pedex team. No further action is needed.",
  Deleted:
    "After review, the Bully Pedex team removed this listing from the marketplace. See the admin message below.",
};

function Stepper({ r }: { r: ListingReport }) {
  const final = r.status === "Deleted" ? "Listing Deleted" : "Resolved";
  const steps = ["Reported", "Your Response", "Under Investigation", final];
  const reached =
    r.status === "Action Required"
      ? 1
      : r.status === "Under Investigation"
        ? 3
        : 4;
  return (
    <ol className="grid grid-cols-4 gap-2">
      {steps.map((s, i) => {
        const done = i < reached;
        const current = i === reached - 1;
        const danger = done && i === 3 && r.status === "Deleted";
        return (
          <li key={s} className="min-w-0">
            <span
              className={cn(
                "block h-1.5 rounded-full",
                danger ? "bg-rose-500" : done ? "bg-brand" : "bg-slate-200",
              )}
            />
            <span
              className={cn(
                "mt-2 block truncate text-[11px] font-medium sm:text-xs",
                current
                  ? "text-ink"
                  : done
                    ? "text-ink-muted"
                    : "text-slate-400",
              )}
            >
              {s}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function NoteBox({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg bg-[#eff4ff] p-3">
      <p className="text-[11px] font-medium text-ink-muted">{label}</p>
      <p className="mt-1 text-sm leading-6 text-ink">{children}</p>
    </div>
  );
}

function ResponseForm({ r }: { r: ListingReport }) {
  const { respondToReport } = useDashboard();
  const [text, setText] = React.useState("");
  const [file, setFile] = React.useState<File | null>(null);
  const [error, setError] = React.useState("");
  const fileRef = React.useRef<HTMLInputElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 10) {
      setError("Please write at least 10 characters for the admin team.");
      return;
    }
    respondToReport(r.id, text.trim(), file?.name);
    toast.success("Response sent to Bully Pedex admin", {
      description: "Status: Under Investigation",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <DCard className="p-3">
      <form onSubmit={submit} className="space-y-4">
        <h3 className="text-base font-semibold text-ink">
          Your Response to Admin
        </h3>
        <div>
          <textarea
            value={text}
            maxLength={MAX}
            onChange={(e) => {
              setText(e.target.value);
              if (error) setError("");
            }}
            rows={4}
            placeholder="Type your clarification for review..."
            aria-label="Your response to admin"
            aria-invalid={!!error || undefined}
            className="w-full resize-none rounded-lg border border-transparent bg-[#eff4ff] p-3 text-sm text-ink outline-none placeholder:text-[#777587] focus:border-brand aria-invalid:border-danger"
          />
          <div className="mt-1 flex justify-between text-[11px]">
            <span className="text-danger">{error}</span>
            <span className="text-ink-muted">
              {text.length}/{MAX}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 rounded-lg bg-[#eff4ff] p-3">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex min-w-0 items-center gap-3 text-left"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#493ee5]/10 text-[#493ee5]">
              <Paperclip className="size-4" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-ink">
                {file ? file.name : "Attach Pedigree / Certificate"}
              </span>
              <span className="block text-[11px] text-ink-muted">
                Optional (PDF, JPG, PNG)
              </span>
            </span>
          </button>
          {file ? (
            <button
              type="button"
              onClick={() => setFile(null)}
              aria-label="Remove attachment"
              className="text-[#777587] hover:text-rose-600"
            >
              <X className="size-4" />
            </button>
          ) : (
            <Paperclip className="size-4 text-[#777587]" aria-hidden />
          )}
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,image/png,image/jpeg"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </div>
        <Button
          type="submit"
          className="h-[47px] w-full rounded-lg bg-brand text-base font-semibold hover:bg-brand-hover"
        >
          Submit
        </Button>
      </form>
    </DCard>
  );
}

export function ReportDetail() {
  const { id } = useParams<{ id: string }>();
  const { reports } = useDashboard();
  const r = reports.find((x) => x.id === id);

  if (!r)
    return (
      <EmptyState
        title="Report not found"
        action={
          <Button asChild className="bg-brand hover:bg-brand-hover">
            <Link href={`${DASH}/reports`}>Back to Listing Reports</Link>
          </Button>
        }
      />
    );

  return (
    <div className="space-y-4">
      <DCard className="space-y-4 p-3">
        <ReportStatusChip status={r.status} />
        <p className="text-[13px] leading-[22px] text-ink-muted">
          {STATUS_COPY[r.status]}
        </p>
        <Stepper r={r} />
      </DCard>

      <DCard className="flex items-center gap-3 p-3">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-[#e5eeff]">
          <Image
            src={r.photo}
            alt={r.listingName}
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-ink">{r.listingName}</h2>
          <p className="text-[13px] text-ink-muted">{r.listingSubtitle}</p>
          <p className="mt-0.5 text-sm font-semibold text-[#493ee5]">
            {formatMoney(r.listingPrice)}
          </p>
        </div>
      </DCard>

      <DCard className="space-y-3 p-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold tracking-wide text-ink-muted">
            REPORT REASON
          </span>
          <span className="rounded bg-[#eff4ff] px-2 py-0.5 text-[11px] font-medium text-ink">
            {r.reason}
          </span>
        </div>
        <NoteBox label="Buyer's Note:">{r.buyerNote}</NoteBox>
      </DCard>

      {r.status === "Action Required" ? (
        <ResponseForm r={r} />
      ) : (
        <DCard className="space-y-3 p-3">
          <h3 className="text-base font-semibold text-ink">
            Your Response to Admin
          </h3>
          <NoteBox label="Your Note:">{r.response}</NoteBox>
          {r.responseFile ? <HealthReportCard report={r.responseFile} /> : null}
        </DCard>
      )}

      {r.adminNote ? (
        <DCard className="space-y-3 p-3">
          <h3 className="text-base font-semibold text-ink">Admin Message</h3>
          <NoteBox label="Admin Note:">{r.adminNote}</NoteBox>
        </DCard>
      ) : null}

      <DCard className="space-y-4 p-4">
        <h3 className="text-base font-semibold text-ink">Report Timeline</h3>
        <ol className="relative space-y-4 pl-7">
          <span
            aria-hidden
            className="absolute top-1.5 bottom-1.5 left-[9px] w-0.5 bg-slate-200"
          />
          {r.timeline.map((t, i) => {
            const last = i === r.timeline.length - 1;
            const danger = last && r.status === "Deleted";
            return (
              <li key={`${t.label}-${t.date}`} className="relative">
                <span
                  className={cn(
                    "absolute top-0.5 -left-7 flex size-5 items-center justify-center rounded-full text-white",
                    danger
                      ? "bg-rose-500"
                      : last
                        ? "bg-brand"
                        : "bg-emerald-500",
                  )}
                >
                  <Check className="size-3" />
                </span>
                <p className="text-sm font-medium text-ink">{t.label}</p>
                <p className="text-xs text-ink-muted">{t.date}</p>
              </li>
            );
          })}
        </ol>
      </DCard>
    </div>
  );
}
