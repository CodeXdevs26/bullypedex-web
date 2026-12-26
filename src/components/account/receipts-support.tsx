"use client";

import { DownloadIcon, HeadsetIcon, MailIcon, PhoneIcon } from "lucide-react";
import React from "react";
import { toast } from "sonner";
import { RECEIPTS, type Receipt, SUPPORT_CONTACTS } from "@/lib/mock/account";
import { formatUsd as formatMoney } from "@/lib/mock/registry";
import { cn } from "@/lib/utils";
import { FieldError, PrimaryPillButton } from "./account-fields";
import { AccountHeading } from "./account-shell";

type Tab = "receipts" | "support";

function downloadReceipt(r: Receipt) {
  const text = [
    "BULLY PEDEX — RECEIPT",
    "",
    `Item:       ${r.title}`,
    `Dog:        ${r.dogName} (${r.reference})`,
    `Amount:     ${formatMoney(r.amount)}`,
    `Date:       ${r.date}`,
    `Receipt ID: ${r.id}`,
  ].join("\n");
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `bully-pedex-receipt-${r.reference}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  toast.success(`Receipt for ${r.dogName} downloaded`);
}

/** Receipts and Support (Figma 44403:6176 receipts tab · 44403:6369 support tab). */
export function ReceiptsSupport() {
  const [tab, setTab] = React.useState<Tab>("receipts");

  return (
    <div>
      <AccountHeading>Receipts and Support</AccountHeading>
      <div
        role="tablist"
        aria-label="Receipts and support"
        className="mt-4 flex gap-2"
      >
        {(
          [
            ["receipts", "Receipts"],
            ["support", "Supports"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={tab === value}
            onClick={() => setTab(value)}
            className={cn(
              "rounded-full px-2.5 py-1 text-xs leading-4 font-bold transition-colors",
              tab === value
                ? "bg-brand text-white"
                : "bg-lavender text-brand hover:bg-[#e4defc]",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "receipts" ? (
        <ReceiptsList onContact={() => setTab("support")} />
      ) : (
        <SupportForm />
      )}
    </div>
  );
}

function ReceiptsList({ onContact }: { onContact: () => void }) {
  return (
    <section className="mt-4 space-y-2.5">
      <h2 className="px-0.5 text-xs leading-4 font-bold text-[#1a211e]">
        Recent Receipts
      </h2>
      {RECEIPTS.map((r) => (
        <article
          key={r.id}
          className="rounded-2xl border border-[#f0ece4] bg-white p-4"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xs leading-4 font-bold text-[#1a211e]">
                {r.title}
              </h3>
              <p className="mt-0.5 text-[11px] leading-[16.5px] text-[#707774]">
                {r.dogName} ({r.reference})
              </p>
            </div>
            <p className="text-xs leading-4 font-bold text-[#1a211e]">
              {formatMoney(r.amount)}
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between py-1">
            <time className="text-[11px] leading-[16.5px] text-[#707774]">
              {r.date}
            </time>
            <button
              type="button"
              onClick={() => downloadReceipt(r)}
              aria-label={`Download receipt for ${r.dogName}`}
              className="rounded p-0.5 text-[#707774] transition-colors hover:text-brand"
            >
              <DownloadIcon className="size-4" />
            </button>
          </div>
        </article>
      ))}
      <div className="rounded-2xl border border-[#d5e5dc] bg-[#f9f4fe] p-3.5">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-white/80 text-brand">
            <HeadsetIcon className="size-5" />
          </span>
          <div>
            <p className="text-xs leading-[15px] font-semibold text-[#1a211e]">
              Need Help?
            </p>
            <p className="mt-0.5 text-[10px] leading-[15px] text-[#707774]">
              Our support team is here for you.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onContact}
          className="mt-3 flex h-8 w-full items-center justify-center rounded-full bg-brand text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Contact Support
        </button>
      </div>
    </section>
  );
}

const MAX = 500;

function SupportForm() {
  const [dogId, setDogId] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [error, setError] = React.useState<string>();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 10) {
      setError("Please write a message of at least 10 characters");
      return;
    }
    setError(undefined);
    setDogId("");
    setMessage("");
    toast.success("Message sent — our support team will reply within 24 hours");
  };

  return (
    <div className="mt-4 space-y-6">
      <form noValidate onSubmit={onSubmit} className="space-y-2.5">
        <div className="space-y-1">
          <h2 className="text-base leading-6 font-semibold text-black">
            We&apos;re here to help!
          </h2>
          <p className="text-base leading-6 text-black">
            Send us a message or reach out directly.
          </p>
        </div>
        <div className="space-y-1">
          <label
            htmlFor="sp-dog"
            className="block text-xs leading-5 font-semibold text-[#374151]"
          >
            Dog ID
          </label>
          <input
            id="sp-dog"
            value={dogId}
            onChange={(e) => setDogId(e.target.value)}
            placeholder="Enter"
            className="h-[38px] w-full rounded-full border border-[#e5e7eb] bg-white px-3 text-sm text-[#1f2937] shadow-[0_1px_2px_rgba(0,0,0,0.05)] outline-none placeholder:text-[#1f2937] focus:border-brand"
          />
        </div>
        <div>
          <div className="flex items-end justify-between">
            <label
              htmlFor="sp-message"
              className="text-xs leading-4 font-semibold text-ink"
            >
              Your Message
            </label>
            <span className="text-[11px] text-[#9ca3af]">
              {message.length}/{MAX}
            </span>
          </div>
          <textarea
            id="sp-message"
            value={message}
            maxLength={MAX}
            onChange={(e) => {
              setMessage(e.target.value);
              setError(undefined);
            }}
            placeholder="Describe how we can help…"
            aria-invalid={!!error}
            className="mt-1.5 h-[109px] w-full resize-y rounded-xl border border-[#e5e7eb] bg-white px-3 py-3 text-xs leading-[19.5px] text-[#374151] outline-none focus:border-brand aria-invalid:border-danger"
          />
          <FieldError>{error}</FieldError>
        </div>
        <div className="pt-2.5">
          <PrimaryPillButton type="submit">Submit</PrimaryPillButton>
        </div>
      </form>

      <section className="pt-4">
        <h2 className="px-1 text-base leading-6 font-bold tracking-[0.8px] text-black uppercase">
          Direct Contact
        </h2>
        <div className="mt-2.5 space-y-3 py-2.5">
          {SUPPORT_CONTACTS.map((c) => (
            <a
              key={c.id}
              href={c.href}
              className="flex items-center gap-3 rounded-2xl border border-[#e5e7eb] px-3.5 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:border-brand"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full text-brand">
                {c.id === "email" ? (
                  <MailIcon className="size-5" />
                ) : (
                  <PhoneIcon className="size-5" />
                )}
              </span>
              <span className="text-sm leading-6 text-black">
                <span
                  className={cn(
                    "block",
                    c.id === "email" ? "font-semibold" : "font-bold",
                  )}
                >
                  {c.title}
                </span>
                {c.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
