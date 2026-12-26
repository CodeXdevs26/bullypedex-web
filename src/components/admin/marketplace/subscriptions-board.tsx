"use client";

import { PencilIcon } from "lucide-react";
import React from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { MP_PLANS } from "@/lib/mock/admin-marketplace";
import { formatMoney } from "@/lib/mock/core";

import { setPremiumPrice, usePremiumPrice } from "./store";

/** Subscriptions (44556:73902): Basic and Premium Breeder plan cards with "Edit Price". */
export function SubscriptionsBoard() {
  const price = usePremiumPrice();
  const [editing, setEditing] = React.useState(false);

  return (
    <div className="mx-auto max-w-[1121px]">
      <h1 className="text-2xl font-semibold text-ink">Subscriptions</h1>

      <div className="mt-4 grid gap-6 lg:grid-cols-[538fr_559fr]">
        <section className="rounded-xl bg-white p-6 shadow-xs">
          <h2 className="text-xl font-semibold text-ink">
            {MP_PLANS.basic.name}
          </h2>
          <div className="mt-8 rounded-lg bg-[#f2f4f6] p-4">
            <div className="flex flex-wrap items-center gap-x-16 gap-y-2">
              <p className="text-[11px] font-semibold tracking-wide text-ink-muted">
                BILLING RATE
              </p>
              <span className="rounded-md bg-[#eceef0] px-2.5 py-1 text-[13px] font-semibold text-ink-muted">
                {MP_PLANS.basic.note}
              </span>
            </div>
            <p className="mt-1 text-[32px] leading-10 font-bold text-[#191c1e]">
              $0{" "}
              <span className="text-sm font-normal text-[#777587]">
                / month
              </span>
            </p>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-xl bg-white p-6 shadow-xs">
          <span className="pointer-events-none absolute -top-24 -right-20 size-56 rounded-full bg-[#e2dfff] opacity-70 blur-2xl" />
          <h2 className="relative text-xl font-semibold text-ink">
            {MP_PLANS.premium.name}
          </h2>
          <div className="relative mt-8 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#f2f4f6] p-4">
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-ink-muted">
                MARKETPLACE PRICE
              </p>
              <p className="mt-1 text-[32px] leading-10 font-bold text-brand">
                {formatMoney(price)}{" "}
                <span className="text-sm font-normal text-ink-muted">
                  / month
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="inline-flex h-[34px] items-center gap-1.5 rounded-sm bg-brand px-4 text-[13px] font-semibold text-white hover:bg-brand-hover"
            >
              <PencilIcon className="size-3.5" /> Edit Price
            </button>
          </div>
        </section>
      </div>

      <EditPriceDialog
        open={editing}
        onOpenChange={setEditing}
        price={price}
        onSave={(p) => {
          setPremiumPrice(p);
          setEditing(false);
          toast.success(
            `Premium Breeder Plan price updated to ${formatMoney(p)} / month.`,
          );
        }}
      />
    </div>
  );
}

function EditPriceDialog({
  open,
  onOpenChange,
  price,
  onSave,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  price: number;
  onSave: (p: number) => void;
}) {
  const [value, setValue] = React.useState(String(price));
  const [error, setError] = React.useState("");
  React.useEffect(() => {
    if (open) {
      setValue(String(price));
      setError("");
    }
  }, [open, price]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl sm:max-w-[440px]">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const n = Number(value);
            if (!value.trim() || Number.isNaN(n) || n < 1 || n > 999)
              return setError("Enter a monthly price between $1 and $999.");
            onSave(Math.round(n * 100) / 100);
          }}
        >
          <div className="space-y-1">
            <DialogTitle className="text-xl font-semibold text-ink">
              Edit Premium Price
            </DialogTitle>
            <DialogDescription className="text-sm text-ink-muted">
              Applies to new subscriptions and the next renewal of existing
              ones.
            </DialogDescription>
          </div>
          <label className="block space-y-1.5 text-sm font-medium text-ink">
            Monthly price (USD) *
            <span className="flex h-11 items-center rounded-lg bg-[#f2f4f6] px-3.5 focus-within:ring-2 focus-within:ring-brand/30">
              <span className="text-ink-muted">$</span>
              <input
                inputMode="decimal"
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  setError("");
                }}
                aria-invalid={!!error}
                className="w-full bg-transparent px-1.5 outline-none"
              />
              <span className="text-ink-muted">/ month</span>
            </span>
          </label>
          {error ? <p className="text-xs text-danger">{error}</p> : null}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="h-10 rounded-lg px-4 text-sm font-medium text-ink-muted hover:bg-[#f2f4f6]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-10 rounded-lg bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Save Price
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
