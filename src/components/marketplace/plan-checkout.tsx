"use client";

import {
  ArrowLeft,
  ChevronLeft,
  CircleHelp,
  CreditCard,
  Landmark,
  Lock,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";
import { formatMoney } from "@/lib/mock/core";
import { BREEDER_PLANS, findPlan } from "@/lib/mock/marketplace";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { SignInGate } from "./sign-in-gate";

type Method = "card" | "paypal" | "bank";
type CardForm = { number: string; name: string; expiry: string; cvc: string };

function formatCardNumber(v: string) {
  return v
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
}
function formatExpiry(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d;
}

function validate(f: CardForm) {
  const e: Partial<Record<keyof CardForm, string>> = {};
  if (f.number.replace(/\s/g, "").length !== 16)
    e.number = "Enter a valid 16-digit card number";
  if (!f.name.trim()) e.name = "Name on card is required";
  const m = f.expiry.match(/^(\d{2}) \/ (\d{2})$/);
  if (!m || Number(m[1]) < 1 || Number(m[1]) > 12) e.expiry = "Use MM / YY";
  if (!/^\d{3,4}$/.test(f.cvc)) e.cvc = "3 or 4 digits";
  return e;
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: the input is passed as children
    <label className={cn("block", className)}>
      <span className="text-sm font-medium text-[#374151]">{label}</span>
      <span
        className={cn(
          "mt-1.5 flex h-[38px] items-center rounded-[6px] border bg-white px-3 focus-within:ring-2 focus-within:ring-brand/25",
          error ? "border-danger" : "border-[#d1d5db]",
        )}
      >
        {children}
      </span>
      {error && <span className="mt-1 block text-xs text-danger">{error}</span>}
    </label>
  );
}

const inputCls =
  "h-full min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-[#9ca3af]";

function CardBrands() {
  return (
    <span className="flex items-center gap-1" aria-hidden>
      <span className="flex h-[18px] w-[26px] items-center justify-center rounded-[3px] bg-[#1d4ed8] text-[7px] font-black text-white italic">
        VISA
      </span>
      <span className="relative flex h-[18px] w-[26px] items-center justify-center rounded-[3px] bg-[#111827]">
        <span className="size-2.5 rounded-full bg-[#dc2626]" />
        <span className="-ml-1 size-2.5 rounded-full bg-[#f59e0b]/90" />
      </span>
      <span className="flex h-[18px] w-[26px] items-center justify-center rounded-[3px] bg-[#60a5fa] text-[6px] font-black text-white">
        AMEX
      </span>
    </span>
  );
}

function MethodRow({
  value,
  current,
  onSelect,
  label,
  icon,
  children,
}: {
  value: Method;
  current: Method;
  onSelect: (m: Method) => void;
  label: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
}) {
  const active = current === value;
  return (
    <div
      className={cn(
        "rounded-[8px] border p-4 transition-colors sm:p-[17px]",
        active ? "border-[#a5b4fc] bg-[#eef2ff]" : "border-[#e5e7eb] bg-white",
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(value)}
        className="flex w-full items-center gap-4 text-left"
      >
        <span
          className={cn(
            "flex size-4 shrink-0 items-center justify-center rounded-full border",
            active ? "border-brand bg-brand" : "border-[#d1d5db] bg-white",
          )}
        >
          {active && <span className="size-1.5 rounded-full bg-white" />}
        </span>
        <span className="flex flex-1 items-center justify-between gap-3">
          <span
            className={cn(
              "text-base font-medium",
              active ? "text-ink" : "text-[#374151]",
            )}
          >
            {label}
          </span>
          {icon}
        </span>
      </button>
      {active && children}
    </div>
  );
}

/** Set when a plan checkout completes; read by the success page. */
export const PLAN_PAID_KEY = "bp_plan_paid";

/** Breeder plan payment (Figma 44386:42908). */
export function PlanCheckout() {
  const router = useRouter();
  const params = useSearchParams();
  const { user, ready } = useSession();
  const plan = findPlan(params.get("plan")) ?? BREEDER_PLANS[1];
  const [method, setMethod] = useState<Method>("card");
  const [form, setForm] = useState<CardForm>({
    number: "",
    name: "",
    expiry: "",
    cvc: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CardForm, string>>>(
    {},
  );
  const [paying, setPaying] = useState(false);

  if (!ready) return <div className="min-h-[70vh]" />;

  const free = plan.price === 0;
  const set = (k: keyof CardForm, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const pay = () => {
    if (!free && method === "card") {
      const e = validate(form);
      setErrors(e);
      if (Object.keys(e).length) {
        toast.error("Please check your card details");
        return;
      }
    }
    setPaying(true);
    // The success page only activates a plan that went through this checkout.
    window.sessionStorage.setItem(PLAN_PAID_KEY, plan.id);
    setTimeout(
      () => router.push(`/marketplace/plans/success?plan=${plan.id}`),
      600,
    );
  };

  return (
    <main className="container-site pt-22 pb-20 md:pt-[120px] lg:pb-[100px]">
      <Link
        href="/marketplace/plans"
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" /> Back
      </Link>
      <h1 className="mt-4 text-[32px] font-semibold leading-[48px] text-ink sm:text-[40px]">
        Payment
      </h1>
      <p className="mt-2 text-sm text-ink-muted">
        Complete your payment to activate your {plan.name} subscription (
        {formatMoney(plan.price)} / month).
      </p>

      <section className="mt-8 rounded-[12px] border border-[#e5e7eb] bg-white">
        <div className="border-b border-[#e5e7eb] px-6 py-4">
          <h2 className="text-base font-semibold text-[#1f2937]">
            Select Payment Method
          </h2>
        </div>
        {free ? (
          <p className="px-6 py-8 text-sm text-ink-muted">
            The {plan.name} plan is free — no payment details are required.
            Click below to activate it.
          </p>
        ) : (
          <div className="flex flex-col gap-4 p-4 sm:p-6">
            <MethodRow
              value="card"
              current={method}
              onSelect={setMethod}
              label="Credit / Debit Card"
              icon={<CardBrands />}
            >
              <div className="mt-5 grid gap-4 sm:ml-8 sm:grid-cols-2">
                <Field
                  label="Card Number"
                  error={errors.number}
                  className="sm:col-span-2"
                >
                  <input
                    inputMode="numeric"
                    autoComplete="cc-number"
                    value={form.number}
                    onChange={(e) =>
                      set("number", formatCardNumber(e.target.value))
                    }
                    placeholder="1234 5678 9012 3456"
                    className={inputCls}
                  />
                  <CreditCard className="size-[18px] text-[#9ca3af]" />
                </Field>
                <Field
                  label="Name on Card"
                  error={errors.name}
                  className="sm:col-span-2"
                >
                  <input
                    autoComplete="cc-name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="John Doe"
                    className={inputCls}
                  />
                </Field>
                <Field label="Expiry Date" error={errors.expiry}>
                  <input
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    value={form.expiry}
                    onChange={(e) =>
                      set("expiry", formatExpiry(e.target.value))
                    }
                    placeholder="MM / YY"
                    className={inputCls}
                  />
                </Field>
                <Field label="CVC" error={errors.cvc}>
                  <input
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    value={form.cvc}
                    onChange={(e) =>
                      set("cvc", e.target.value.replace(/\D/g, "").slice(0, 4))
                    }
                    placeholder="123"
                    className={inputCls}
                  />
                  <CircleHelp className="size-4 text-[#9ca3af]" />
                </Field>
              </div>
            </MethodRow>
            <MethodRow
              value="paypal"
              current={method}
              onSelect={setMethod}
              label="PayPal"
              icon={
                <span className="font-jakarta text-sm font-extrabold text-[#003087] italic">
                  Pay<span className="text-[#009cde]">Pal</span>
                </span>
              }
            >
              <p className="mt-3 text-sm text-ink-muted sm:ml-8">
                You will be redirected to PayPal to complete your payment.
              </p>
            </MethodRow>
            <MethodRow
              value="bank"
              current={method}
              onSelect={setMethod}
              label="Bank Transfer"
              icon={<Landmark className="size-5 text-[#9ca3af]" />}
            >
              <p className="mt-3 text-sm text-ink-muted sm:ml-8">
                Bank details will be emailed to {user?.email ?? "you"}. Your
                plan activates once the transfer clears.
              </p>
            </MethodRow>
          </div>
        )}
      </section>

      <div className="mt-6 flex items-center justify-between gap-4">
        <Link
          href="/marketplace/plans"
          className="inline-flex h-[42px] items-center gap-2 rounded-[6px] border border-[#d1d5db] px-5 text-sm font-medium text-[#374151] hover:bg-muted"
        >
          <ChevronLeft className="size-4" /> Previous
        </Link>
        <button
          type="button"
          onClick={pay}
          disabled={paying}
          className="inline-flex h-10 items-center gap-2 rounded-[6px] bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover disabled:opacity-70"
        >
          <Lock className="size-3.5" />
          {paying
            ? "Processing…"
            : free
              ? `Activate ${plan.name}`
              : `Pay $${plan.price.toFixed(2)} & Submit`}
        </button>
      </div>

      <SignInGate
        message="You need a free account to choose a breeder plan"
        open={!user}
        onOpenChange={(o) => !o && router.push("/marketplace/plans")}
        backLabel="Back to pricing"
        backHref="/marketplace/plans"
      />
    </main>
  );
}
