"use client";

import { useState } from "react";
import { toast } from "sonner";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import type { Listing } from "@/lib/mock/marketplace";
import { cn } from "@/lib/utils";
import { FormModal } from "./form-modal";
import { ListingSummary } from "./listing-summary";

const REASONS = [
  {
    value: "scam",
    title: "Fake listing / scam",
    description: "Unverified breeder, fraudulent photos, or wire fraud",
  },
  {
    value: "inappropriate",
    title: "Inappropriate content",
    description: "Explicit imagery, offensive language, or harassment",
  },
  {
    value: "misleading",
    title: "Misleading information",
    description: "Inaccurate pedigree, falsified registry tags, or age",
  },
  { value: "other", title: "Other", description: "Issue not covered above" },
];
const MAX = 500;

/** "Report" listing modal (Figma 44386:43791). */
export function ReportModal({
  listing,
  onClose,
}: {
  listing: Listing;
  onClose: (sent: boolean) => void;
}) {
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (!reason) {
      setError("Please choose a reason for the report.");
      return;
    }
    if (reason === "other" && details.trim().length < 10) {
      setError("Please describe the issue in the additional details.");
      return;
    }
    toast.success("Report submitted", {
      description: "Thanks — our moderation team will review this listing.",
    });
    onClose(true);
  };

  return (
    <FormModal
      open
      onClose={() => onClose(false)}
      title="Report"
      submitLabel="Submit"
      onSubmit={submit}
    >
      <div className="flex flex-col gap-4">
        <ListingSummary listing={listing} />
        <div className="flex items-center justify-between">
          <p className="text-[17px] font-semibold text-ink">
            Reason for report
          </p>
          <span className="text-[11px] font-medium text-[#ba1a1a]">
            * Required
          </span>
        </div>
        <RadioGroup
          value={reason}
          onValueChange={(v) => {
            setReason(v);
            setError("");
          }}
          className="gap-3"
        >
          {REASONS.map((r) => (
            <label
              key={r.value}
              htmlFor={`reason-${r.value}`}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-4 rounded-[10px] border bg-white px-3 py-3 transition-colors",
                reason === r.value
                  ? "border-brand bg-lavender-soft"
                  : "border-[#e5e7eb] hover:border-brand/40",
              )}
            >
              <span>
                <span className="block text-sm font-semibold text-ink">
                  {r.title}
                </span>
                <span className="mt-0.5 block text-[13px] leading-[18px] text-[#464555]">
                  {r.description}
                </span>
              </span>
              <RadioGroupItem
                id={`reason-${r.value}`}
                value={r.value}
                className="size-5 border-[#c7c2f0] bg-[#e2e7ff]"
              />
            </label>
          ))}
        </RadioGroup>
        {error && <p className="-mt-1 text-xs text-danger">{error}</p>}
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="report-details"
              className="text-xs font-semibold text-ink"
            >
              Additional details (optional)
            </label>
            <span className="text-xs text-[#777587]">
              {details.length}/{MAX}
            </span>
          </div>
          <Textarea
            id="report-details"
            value={details}
            maxLength={MAX}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Tell us more about the issue, unlisted payment demands, or inconsistencies you noticed..."
            className="mt-2 min-h-[108px] rounded-[8px] border-[#e2e8f0] px-3 py-3 text-sm shadow-[0_1px_2px_rgba(16,24,40,0.05)]"
          />
          <p className="mt-3 text-[13px] text-ink-muted">
            Please avoid sharing sensitive personal contact credentials in this
            report.
          </p>
        </div>
      </div>
    </FormModal>
  );
}
