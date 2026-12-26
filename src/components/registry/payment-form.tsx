"use client";

/**
 * Payment step UI (Figma "Payment" 44089:16321 and "Checkout for full access" 44462:5651).
 * No real payment: validates the card fields and calls onPaid().
 */
import {
  ChevronLeftIcon,
  CreditCardIcon,
  LandmarkIcon,
  LockIcon,
} from "lucide-react";
import Link from "next/link";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatUsd } from "@/lib/mock/registry";
import { cn } from "@/lib/utils";
import { BackLink, FieldError, FlowHeading, FlowShell } from "./flow-ui";

type Method = "card" | "paypal" | "bank";

const formatCard = (v: string) =>
  v
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
const formatExpiry = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d;
};

const fieldInput =
  "h-[38px] rounded-md border-[#d1d5db] bg-white px-3 text-sm text-ink shadow-none placeholder:text-[#9ca3af] md:text-sm";

function Radio({ checked }: { checked: boolean }) {
  return (
    <span
      className={cn(
        "flex size-4 shrink-0 items-center justify-center rounded-full border",
        checked
          ? "border-transparent bg-[#2563eb]/15"
          : "border-[#6b7280] bg-white",
      )}
    >
      {checked && <span className="size-2.5 rounded-full bg-[#6366f1]" />}
    </span>
  );
}

function CardBrands() {
  return (
    <span className="flex items-center gap-2" aria-hidden="true">
      <span className="rounded-[3px] bg-[#1a1f71] px-1 text-[9px] leading-[18px] font-extrabold tracking-wide text-white italic">
        VISA
      </span>
      <span className="flex h-[18px] w-7 items-center justify-center rounded-[3px] bg-[#252525]">
        <span className="size-2.5 rounded-full bg-[#eb001b]" />
        <span className="-ml-1 size-2.5 rounded-full bg-[#f79e1b]/90" />
      </span>
      <span className="rounded-[3px] bg-[#2e77bc] px-1 text-[8px] leading-[18px] font-bold text-white">
        AMEX
      </span>
    </span>
  );
}

export function PaymentForm({
  amount,
  backHref,
  onPaid,
  title = "Payment",
  subtitle = "Complete your payment to submit the registration.",
  submitSuffix = " & Submit",
}: {
  amount: number;
  backHref: string;
  onPaid: () => void;
  title?: string;
  subtitle?: string;
  /** Appended to "Pay $X" on the button; pass "" for purchases that submit nothing. */
  submitSuffix?: string;
}) {
  const [method, setMethod] = useState<Method>("card");
  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvc: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof typeof card, string>>
  >({});
  const [paying, setPaying] = useState(false);

  const set = (k: keyof typeof card, v: string) => {
    setCard((c) => ({ ...c, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const pay = (e: React.FormEvent) => {
    e.preventDefault();
    if (method === "card") {
      const next: typeof errors = {};
      if (card.number.replace(/\s/g, "").length < 15)
        next.number = "Enter a valid card number.";
      if (!card.name.trim()) next.name = "Enter the name on the card.";
      const [mm, yy] = card.expiry.split(" / ");
      if (!mm || !yy || Number(mm) < 1 || Number(mm) > 12 || yy.length !== 2)
        next.expiry = "Use MM / YY.";
      if (!/^\d{3,4}$/.test(card.cvc)) next.cvc = "Enter the 3–4 digit CVC.";
      setErrors(next);
      if (Object.keys(next).length) {
        toast.error("Please check your card details.");
        return;
      }
    }
    setPaying(true);
    setTimeout(() => {
      toast.success("Payment successful");
      onPaid();
    }, 700);
  };

  const option = (
    value: Method,
    label: string,
    extra?: React.ReactNode,
    children?: React.ReactNode,
  ) => (
    <div
      className={cn(
        "rounded-lg border p-4 transition-colors",
        method === value
          ? "border-indigo-200 bg-indigo-50/30"
          : "border-[#e5e7eb] hover:bg-slate-50/60",
      )}
    >
      <button
        type="button"
        aria-pressed={method === value}
        onClick={() => setMethod(value)}
        className="flex w-full items-center gap-4 text-left"
      >
        <Radio checked={method === value} />
        <span
          className={cn(
            "flex-1 text-base leading-6",
            method === value ? "text-ink" : "text-[#374151]",
          )}
        >
          {label}
        </span>
        {extra}
      </button>
      {method === value && children && (
        <div className="mt-4 pl-0 md:pl-8">{children}</div>
      )}
    </div>
  );

  return (
    <FlowShell>
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-6">
          <BackLink href={backHref} />
          <FlowHeading title={title} size="xl" />
        </div>
        <p className="text-sm leading-5 text-ink-muted">{subtitle}</p>
      </div>

      <form onSubmit={pay} noValidate className="mt-6 flex flex-col gap-6">
        <div className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white">
          <div className="border-b border-[#e5e7eb] px-6 py-4">
            <h2 className="text-base leading-6 font-bold text-[#1f2937]">
              Select Payment Method
            </h2>
          </div>
          <div className="flex flex-col gap-4 p-4 md:p-6">
            {option(
              "card",
              "Credit / Debit Card",
              <CardBrands />,
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label
                    htmlFor="cc-number"
                    className="text-sm leading-5 text-[#374151]"
                  >
                    Card Number
                  </label>
                  <div className="relative">
                    <Input
                      id="cc-number"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      placeholder="1234 5678 9012 3456"
                      className={cn(fieldInput, "pr-10")}
                      value={card.number}
                      onChange={(e) =>
                        set("number", formatCard(e.target.value))
                      }
                      aria-invalid={!!errors.number}
                    />
                    <CreditCardIcon className="absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#9ca3af]" />
                  </div>
                  <FieldError message={errors.number} />
                </div>
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label
                    htmlFor="cc-name"
                    className="text-sm leading-5 text-[#374151]"
                  >
                    Name on Card
                  </label>
                  <Input
                    id="cc-name"
                    autoComplete="cc-name"
                    placeholder="John Doe"
                    className={fieldInput}
                    value={card.name}
                    onChange={(e) => set("name", e.target.value)}
                    aria-invalid={!!errors.name}
                  />
                  <FieldError message={errors.name} />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="cc-exp"
                    className="text-sm leading-5 text-[#374151]"
                  >
                    Expiry Date
                  </label>
                  <Input
                    id="cc-exp"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    placeholder="MM / YY"
                    className={fieldInput}
                    value={card.expiry}
                    onChange={(e) =>
                      set("expiry", formatExpiry(e.target.value))
                    }
                    aria-invalid={!!errors.expiry}
                  />
                  <FieldError message={errors.expiry} />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="cc-cvc"
                    className="text-sm leading-5 text-[#374151]"
                  >
                    CVC
                  </label>
                  <div className="relative">
                    <Input
                      id="cc-cvc"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      placeholder="123"
                      className={cn(fieldInput, "pr-10")}
                      value={card.cvc}
                      onChange={(e) =>
                        set(
                          "cvc",
                          e.target.value.replace(/\D/g, "").slice(0, 4),
                        )
                      }
                      aria-invalid={!!errors.cvc}
                    />
                    <LockIcon className="absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-[#9ca3af]" />
                  </div>
                  <FieldError message={errors.cvc} />
                </div>
              </div>,
            )}
            {option(
              "paypal",
              "PayPal",
              <span className="text-sm font-extrabold text-[#003087] italic">
                Pay<span className="text-[#009cde]">Pal</span>
              </span>,
              <p className="text-sm text-ink-muted">
                You will be redirected to PayPal to complete the payment.
              </p>,
            )}
            {option(
              "bank",
              "Bank Transfer",
              <LandmarkIcon className="size-5 text-ink-muted" />,
              <p className="text-sm text-ink-muted">
                Bank details are emailed after you submit. Your registration is
                processed once the transfer clears.
              </p>,
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            asChild
            variant="outline"
            className="h-[42px] rounded-lg border-[#d1d5db] px-5 text-sm font-normal text-[#374151]"
          >
            <Link href={backHref}>
              <ChevronLeftIcon className="size-4" /> Previous
            </Link>
          </Button>
          <Button
            type="submit"
            disabled={paying}
            className="h-10 rounded-lg px-5 text-sm font-medium"
          >
            <LockIcon className="size-3.5" />
            {paying ? "Processing…" : `Pay ${formatUsd(amount)}${submitSuffix}`}
          </Button>
        </div>
      </form>
    </FlowShell>
  );
}
