"use client";

import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BREEDER_PLANS, type BreederPlan } from "@/lib/mock/marketplace";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { BackToMarketplace } from "./listing-detail";
import { SignInGate } from "./sign-in-gate";

function PlanCard({
  plan,
  current,
  onBuy,
}: {
  plan: BreederPlan;
  current: boolean;
  onBuy: () => void;
}) {
  const premium = plan.id === "premium";
  return (
    <div
      className={cn(
        "relative flex w-full flex-col justify-between rounded-[24px] px-9 pt-8 pb-9 text-white sm:max-w-[385px]",
        premium ? "bg-[#040415]" : "bg-brand",
        "min-h-[282px]",
      )}
    >
      {current && (
        <span className="absolute top-5 right-5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
          Current Plan
        </span>
      )}
      <div>
        <p className="flex items-end gap-1.5">
          <span className="text-4xl leading-10 font-bold">${plan.price}</span>
          <span className="pb-0.5 text-sm text-white/90">/ month</span>
        </p>
        <h2 className="mt-5 text-xl font-semibold">{plan.name}</h2>
        {plan.features.length > 0 && (
          <ul className="mt-3 flex flex-col gap-2">
            {plan.features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-base">
                <Check className="size-4" strokeWidth={3} />
                {f}
              </li>
            ))}
          </ul>
        )}
      </div>
      {current ? (
        <Link
          href="/marketplace/dashboard/subscription"
          className={cn(
            "mt-8 flex h-14 items-center justify-center gap-2 rounded-full text-lg font-semibold transition-opacity hover:opacity-90",
            premium ? "bg-[#5436f6]" : "bg-[#040415]",
          )}
        >
          Manage Subscription
        </Link>
      ) : (
        <button
          type="button"
          onClick={onBuy}
          className={cn(
            "mt-8 flex h-14 items-center justify-center gap-2 rounded-full text-[20px] font-medium transition-opacity hover:opacity-90",
            premium ? "bg-[#5436f6]" : "bg-[#040415]",
          )}
        >
          Buy Subscription <ArrowUpRight className="size-[22px]" />
        </button>
      )}
    </div>
  );
}

/** Breeder plans (Figma 44386:42718 "Breeder Plans (Entitlement State)"). */
export function BreederPlans() {
  const { user } = useSession();
  const router = useRouter();
  const [gateOpen, setGateOpen] = useState(false);
  // Breeders without a stored plan (demo accounts) count as Premium subscribers.
  const currentPlan =
    user?.role === "breeder" ? (user.breederPlan ?? "premium") : null;

  return (
    <main className="container-site pt-24 pb-20 md:pt-[136px] lg:pb-[64px]">
      <div className="border-b border-[#eef0f4]">
        <BackToMarketplace />
      </div>
      <div className="flex flex-col items-center pt-6 text-center">
        <span className="inline-flex h-[25px] items-center rounded-full bg-[#ede9fe] px-3 text-[11px] font-semibold tracking-[0.08em] text-brand">
          BREEDER PLANS
        </span>
        <h1 className="mt-4 text-[30px] leading-[40px] font-bold tracking-[-0.5px] text-ink sm:text-[36px]">
          Choose plan
          <br />
          for your breeding business
        </h1>
        <p className="mt-3 max-w-[540px] text-base leading-6 text-ink-muted">
          List your dogs, connect with interested buyers, and unlock additional
          marketplace visibility.
        </p>
        <div className="mt-6 flex w-full flex-col items-center gap-6 text-left sm:flex-row sm:items-stretch sm:justify-center sm:gap-[33px]">
          {BREEDER_PLANS.map((p) => (
            <PlanCard
              key={p.id}
              plan={p}
              current={currentPlan === p.id}
              onBuy={() =>
                user
                  ? router.push(`/marketplace/plans/checkout?plan=${p.id}`)
                  : setGateOpen(true)
              }
            />
          ))}
        </div>
      </div>
      <SignInGate
        message="You need a free account to choose a breeder plan"
        open={gateOpen}
        onOpenChange={setGateOpen}
        backLabel="Back to pricing"
      />
    </main>
  );
}
