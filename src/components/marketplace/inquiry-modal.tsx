"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";
import type { Listing, Seller } from "@/lib/mock/marketplace";
import { FormModal } from "./form-modal";
import { ListingSummary } from "./listing-summary";

const PROMPTS = [
  {
    label: "Availability?",
    text: "Is this dog still available, and when could we arrange a visit or pickup?",
  },
  {
    label: "DNA / Health tests?",
    text: "Could you share the DNA and health test results for this dog?",
  },
  {
    label: "Contract terms?",
    text: "Could you please share your contract terms?",
  },
];
const MAX = 500;

/** "Send Inquiry" modal (Figma 44386:43516). */
export function InquiryModal({
  listing,
  seller,
  onClose,
}: {
  listing: Listing;
  seller?: Seller;
  onClose: (sent: boolean) => void;
}) {
  const router = useRouter();
  const first = seller?.owner.split(" ")[0] ?? "there";
  const [message, setMessage] = useState(
    listing.type === "Stud"
      ? `Hi ${first}, I am interested in booking ${listing.name} for an upcoming breeding cycle in November. Could you please share your contract terms and availability?`
      : `Hi ${first}, I am interested in ${listing.name}. Could you please share your contract terms and availability?`,
  );
  const [error, setError] = useState("");

  const addPrompt = (text: string) => {
    setError("");
    setMessage((m) =>
      (m.includes(text)
        ? m
        : `${m}${m && !m.endsWith(" ") ? " " : ""}${text}`
      ).slice(0, MAX),
    );
  };

  const submit = () => {
    if (message.trim().length < 10) {
      setError("Please write a message of at least 10 characters.");
      return;
    }
    toast.success("Inquiry sent", {
      description: `${seller?.kennel ?? "The breeder"} will reply in your messages.`,
      action: {
        label: "View inquiries",
        onClick: () => router.push("/marketplace/dashboard/inquiries"),
      },
    });
    onClose(true);
  };

  return (
    <FormModal
      open
      onClose={() => onClose(false)}
      title="Send Inquiry"
      submitLabel="Send Inquiry"
      onSubmit={submit}
    >
      <div className="flex flex-col gap-5">
        <ListingSummary listing={listing} />
        <div>
          <p className="text-xs font-semibold text-ink">Quick Prompts</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {PROMPTS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => addPrompt(p.text)}
                className="h-7 rounded-full border border-[#e2e8f0] bg-white px-3 text-xs text-ink transition-colors hover:border-brand hover:text-brand"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="inquiry-message"
              className="text-xs font-semibold text-ink"
            >
              Your Message
            </label>
            <span className="text-[11px] text-[#9ca3af]">
              {message.length}/{MAX}
            </span>
          </div>
          <Textarea
            id="inquiry-message"
            value={message}
            maxLength={MAX}
            aria-invalid={!!error}
            onChange={(e) => {
              setMessage(e.target.value);
              if (error) setError("");
            }}
            placeholder={`Hi ${first}, I am interested in ${listing.name}…`}
            className="mt-2 min-h-[109px] rounded-[8px] border-[#e2e8f0] px-3 py-3 text-sm"
          />
          {error && <p className="mt-1.5 text-xs text-danger">{error}</p>}
        </div>
      </div>
    </FormModal>
  );
}
