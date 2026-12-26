"use client";

import {
  ArrowLeft,
  ChevronLeft,
  CreditCard,
  Landmark,
  Lock,
  Sparkles,
  Wallet,
} from "lucide-react";
import Image from "next/image";
import React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { formatMoney } from "@/lib/mock/core";
import {
  FEATURE_PRICE,
  type MyListing,
} from "@/lib/mock/marketplace-dashboard";
import { cn } from "@/lib/utils";
import { FilterBar, type SavedCategory } from "./favorites-view";
import { matchesCategory } from "./listings-view";
import { useDashboard } from "./store";
import {
  DCard,
  EmptyState,
  ListingThumb,
  LoadMoreButton,
  PageHeader,
} from "./ui";

type Method = "card" | "paypal" | "bank";
type CardForm = { number: string; name: string; expiry: string; cvc: string };

const formatCard = (v: string) =>
  v
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
const formatExpiry = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d;
};

function validateCard(c: CardForm) {
  const e: Partial<Record<keyof CardForm, string>> = {};
  if (c.number.replace(/\s/g, "").length < 16)
    e.number = "Enter a 16-digit card number";
  if (!c.name.trim()) e.name = "Enter the name on the card";
  if (!/^\d{2} \/ \d{2}$/.test(c.expiry)) e.expiry = "Use MM / YY";
  if (c.cvc.length < 3) e.cvc = "Enter the 3-digit CVC";
  return e;
}

const fieldCls =
  "h-[38px] w-full rounded-md border border-gray-300 bg-white px-3 text-sm text-ink outline-none placeholder:text-gray-400 focus:border-brand focus:ring-2 focus:ring-brand/15 aria-invalid:border-danger";

function Payment({
  listing,
  onBack,
  onPaid,
}: {
  listing: MyListing;
  onBack: () => void;
  onPaid: () => void;
}) {
  const [method, setMethod] = React.useState<Method>("card");
  const [card, setCard] = React.useState<CardForm>({
    number: "",
    name: "",
    expiry: "",
    cvc: "",
  });
  const [errors, setErrors] = React.useState<
    Partial<Record<keyof CardForm, string>>
  >({});
  const [paying, setPaying] = React.useState(false);

  const pay = () => {
    if (method === "card") {
      const errs = validateCard(card);
      setErrors(errs);
      if (Object.keys(errs).length) {
        toast.error("Please check your card details.");
        return;
      }
    }
    setPaying(true);
    window.setTimeout(() => {
      setPaying(false);
      onPaid();
    }, 700);
  };

  const methods: { value: Method; label: string; icon: React.ReactNode }[] = [
    {
      value: "card",
      label: "Credit / Debit Card",
      icon: <CreditCard className="size-5 text-blue-700" />,
    },
    {
      value: "paypal",
      label: "PayPal",
      icon: <Wallet className="size-5 text-[#003087]" />,
    },
    {
      value: "bank",
      label: "Bank Transfer",
      icon: <Landmark className="size-5 text-gray-400" />,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>
        <h1 className="text-[32px] leading-10 font-semibold text-ink sm:text-[40px] sm:leading-[48px]">
          Payment
        </h1>
        <p className="text-sm text-ink-muted">
          Complete your payment to feature{" "}
          <span className="font-semibold text-ink">{listing.name}</span> for 30
          days ({formatMoney(FEATURE_PRICE)}).
        </p>
      </div>

      <DCard className="overflow-hidden">
        <div className="border-b border-slate-100 px-6 py-4">
          <h3 className="text-base font-semibold text-gray-800">
            Select Payment Method
          </h3>
        </div>
        <RadioGroup
          value={method}
          onValueChange={(v) => setMethod(v as Method)}
          className="gap-3 p-6"
        >
          {methods.map((m) => (
            <div
              key={m.value}
              className={cn(
                "rounded-lg border p-4 transition-colors",
                method === m.value
                  ? "border-indigo-300 bg-[#eef2ff]"
                  : "border-slate-200 bg-white",
              )}
            >
              <label
                htmlFor={`pm-${m.value}`}
                className="flex cursor-pointer items-center gap-4"
              >
                <RadioGroupItem id={`pm-${m.value}`} value={m.value} />
                <span className="flex flex-1 items-center justify-between text-base font-medium text-gray-700">
                  {m.label}
                  {m.icon}
                </span>
              </label>
              {m.value === "card" && method === "card" ? (
                <div className="mt-4 grid gap-4 sm:ml-8 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="cc-number"
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      Card Number
                    </label>
                    <div className="relative">
                      <input
                        id="cc-number"
                        inputMode="numeric"
                        autoComplete="cc-number"
                        placeholder="1234 5678 9012 3456"
                        value={card.number}
                        onChange={(e) =>
                          setCard({
                            ...card,
                            number: formatCard(e.target.value),
                          })
                        }
                        aria-invalid={!!errors.number || undefined}
                        className={cn(fieldCls, "pr-10")}
                      />
                      <Lock className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-gray-400" />
                    </div>
                    {errors.number ? (
                      <p className="mt-1 text-xs text-danger">
                        {errors.number}
                      </p>
                    ) : null}
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="cc-name"
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      Name on Card
                    </label>
                    <input
                      id="cc-name"
                      autoComplete="cc-name"
                      placeholder="John Doe"
                      value={card.name}
                      onChange={(e) =>
                        setCard({ ...card, name: e.target.value })
                      }
                      aria-invalid={!!errors.name || undefined}
                      className={fieldCls}
                    />
                    {errors.name ? (
                      <p className="mt-1 text-xs text-danger">{errors.name}</p>
                    ) : null}
                  </div>
                  <div>
                    <label
                      htmlFor="cc-exp"
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      Expiry Date
                    </label>
                    <input
                      id="cc-exp"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      placeholder="MM / YY"
                      value={card.expiry}
                      onChange={(e) =>
                        setCard({
                          ...card,
                          expiry: formatExpiry(e.target.value),
                        })
                      }
                      aria-invalid={!!errors.expiry || undefined}
                      className={fieldCls}
                    />
                    {errors.expiry ? (
                      <p className="mt-1 text-xs text-danger">
                        {errors.expiry}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label
                      htmlFor="cc-cvc"
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      CVC
                    </label>
                    <input
                      id="cc-cvc"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      placeholder="123"
                      value={card.cvc}
                      onChange={(e) =>
                        setCard({
                          ...card,
                          cvc: e.target.value.replace(/\D/g, "").slice(0, 4),
                        })
                      }
                      aria-invalid={!!errors.cvc || undefined}
                      className={fieldCls}
                    />
                    {errors.cvc ? (
                      <p className="mt-1 text-xs text-danger">{errors.cvc}</p>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </RadioGroup>
      </DCard>

      <div className="flex items-center justify-between gap-3">
        <Button
          variant="ghost"
          onClick={onBack}
          className="h-[42px] px-4 text-sm text-gray-700"
        >
          <ChevronLeft className="size-4" />
          Previous
        </Button>
        <Button
          onClick={pay}
          disabled={paying}
          className="h-10 rounded-lg bg-brand px-5 text-sm font-semibold hover:bg-brand-hover"
        >
          <Lock className="size-3" />
          {paying ? "Processing…" : `Pay $${FEATURE_PRICE.toFixed(2)} & Submit`}
        </Button>
      </div>
    </div>
  );
}

function Success({
  listing,
  onDone,
}: {
  listing: MyListing;
  onDone: () => void;
}) {
  return (
    <DCard className="flex flex-col items-center px-6 py-14 text-center">
      <span className="relative size-[102px] overflow-hidden rounded-full">
        <Image
          src="/check.png"
          alt=""
          fill
          sizes="102px"
          className="scale-[1.18] object-cover"
        />
      </span>
      <h1 className="mt-6 text-[32px] leading-10 font-semibold text-ink sm:text-[40px] sm:leading-[48px]">
        Payment Successful
      </h1>
      <p className="mt-2 text-base text-ink-muted">
        Your payment has been received.
      </p>
      <p className="mt-1 text-sm text-ink-muted">
        <span className="font-semibold text-ink">{listing.name}</span> is now
        featured on the marketplace for 30 days.
      </p>
      <Button
        onClick={onDone}
        className="mt-8 h-[52px] w-full max-w-[614px] rounded-lg bg-brand text-base font-semibold hover:bg-brand-hover"
      >
        Back to Featured Opportunities
      </Button>
    </DCard>
  );
}

const PAGE = 4;

export function FeaturedView() {
  const { listings, updateListing } = useDashboard();
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<SavedCategory>("All");
  const [shown, setShown] = React.useState(PAGE);
  const [step, setStep] = React.useState<
    { kind: "list" } | { kind: "pay" | "done"; id: string }
  >({ kind: "list" });

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  if (step.kind !== "list") {
    const listing = listings.find((l) => l.id === step.id);
    if (listing && step.kind === "pay")
      return (
        <Payment
          listing={listing}
          onBack={() => setStep({ kind: "list" })}
          onPaid={() => {
            updateListing(listing.id, { featured: true });
            toast.success(`${listing.name} is now featured`);
            setStep({ kind: "done", id: listing.id });
            scrollTop();
          }}
        />
      );
    if (listing)
      return (
        <Success listing={listing} onDone={() => setStep({ kind: "list" })} />
      );
  }

  const q = query.trim().toLowerCase();
  const eligible = listings
    .filter((l) => l.status === "Active")
    .filter((l) => matchesCategory(category, l.category))
    .filter(
      (l) =>
        !q ||
        [l.name, l.breed, l.variety, l.bpkcId].some((v) =>
          v.toLowerCase().includes(q),
        ),
    )
    .sort((a, b) => Number(a.featured) - Number(b.featured));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Featured Opportunities"
        subtitle={`Request placement for eligible listings · ${formatMoney(FEATURE_PRICE)} for 30 days`}
      />
      <FilterBar
        query={query}
        onQuery={setQuery}
        placeholder="Search eligible listings by name, breed, or ID..."
        category={category}
        onCategory={setCategory}
      />
      {eligible.length === 0 ? (
        <EmptyState
          title="No eligible listings"
          body="Only active, approved listings can be featured."
        />
      ) : (
        <div className="space-y-4">
          {eligible.slice(0, shown).map((l) => (
            <DCard
              key={l.id}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 gap-4">
                <ListingThumb
                  src={l.photos[0]}
                  alt={l.name}
                  count={l.photos.length}
                />
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg leading-[23px] font-semibold text-ink">
                      {l.name}
                    </h3>
                    {l.featured ? (
                      <span className="inline-flex h-[19px] items-center gap-1 rounded-full bg-amber-50 px-2 text-[10px] font-semibold text-amber-700">
                        <Sparkles className="size-[11px]" />
                        Featured
                      </span>
                    ) : null}
                  </div>
                  <p className="text-xs leading-4 text-ink-muted">
                    {l.variety} • {l.sex} • {l.age} •{" "}
                    <span className="font-mono">#{l.bpkcId}</span>
                  </p>
                  <p className="text-xs text-slate-400">
                    {l.views.toLocaleString()} views · {l.inquiries} inquiries
                  </p>
                </div>
              </div>
              {l.featured ? (
                <span className="inline-flex h-8 shrink-0 items-center justify-center rounded-md bg-slate-100 px-4 text-xs font-semibold text-ink-muted">
                  Featured · 30 days
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setStep({ kind: "pay", id: l.id });
                    scrollTop();
                  }}
                  className="inline-flex h-8 shrink-0 items-center justify-center rounded-md bg-[#6c47ff] px-4 text-xs font-semibold text-white hover:bg-brand"
                >
                  Request Feature
                </button>
              )}
            </DCard>
          ))}
        </div>
      )}
      <LoadMoreButton
        hidden={shown >= eligible.length}
        onClick={() => setShown((n) => n + PAGE)}
      />
    </div>
  );
}
