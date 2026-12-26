"use client";

import { ArrowLeft, ArrowUpRight, Crown } from "lucide-react";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";
import { SELLER_PLANS } from "@/lib/mock/marketplace-dashboard";
import { useSession } from "@/lib/session";
import { sellerTier } from "./shell";

export function SubscriptionView() {
  const { user } = useSession();
  const tier = sellerTier(user);
  const current = SELLER_PLANS.find((p) => p.id === tier) ?? SELLER_PLANS[0];
  const others = SELLER_PLANS.filter((p) => p.id !== current.id);
  const [showOptions, setShowOptions] = React.useState(false);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl leading-9 font-semibold text-ink">
        Upgrade Plan
      </h1>

      {showOptions ? (
        // "Update Subscription" swaps the current-plan card for the other plan (Figma web: Subscription (2)).
        <div className="space-y-6">
          {others.map((p) => {
            const upgrade = p.price > current.price;
            return (
              <section
                key={p.id}
                className="max-w-[944px] rounded-[40px] bg-[#040415] p-8 text-white sm:rounded-[56px] sm:px-16 sm:py-14"
              >
                <p className="flex items-baseline gap-3">
                  <span className="text-6xl leading-none font-bold sm:text-[94px]">
                    ${p.price}
                  </span>
                  <span className="text-2xl sm:text-[37px]">/ month</span>
                </p>
                <h2 className="mt-6 text-3xl font-bold sm:text-[52px] sm:leading-[74px]">
                  {p.title}
                </h2>
                <ul className="mt-3 space-y-2">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="text-2xl sm:text-[44px] sm:leading-[64px]"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                {upgrade ? (
                  <Link
                    href={`/marketplace/plans/checkout?plan=${p.id.toLowerCase()}`}
                    className="mt-8 inline-flex h-16 w-full items-center justify-center gap-4 rounded-full bg-brand px-8 text-xl font-medium text-white hover:bg-brand-hover sm:h-[99px] sm:w-[444px] sm:text-[38px]"
                  >
                    Buy Subscription
                    <ArrowUpRight className="size-8 sm:size-10" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      toast.success(
                        `Your plan will switch to ${p.title} when the current period ends.`,
                      );
                      setShowOptions(false);
                    }}
                    className="mt-8 inline-flex h-16 w-full items-center justify-center rounded-full border border-white/20 px-8 text-xl font-semibold text-white hover:bg-white/10 sm:w-[444px]"
                  >
                    Switch at Renewal
                  </button>
                )}
              </section>
            );
          })}
          <button
            type="button"
            onClick={() => setShowOptions(false)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
          >
            <ArrowLeft className="size-4" />
            Back to current plan
          </button>
        </div>
      ) : (
        <section className="flex max-w-[758px] flex-col items-center rounded-[40px] bg-brand px-6 py-12 text-center text-white sm:rounded-[56px] sm:py-14">
          <Crown
            className="size-[84px] fill-[#ffc53d] text-[#f5a623]"
            strokeWidth={1.25}
          />
          <h2 className="mt-4 text-[28px] leading-[46px] font-bold sm:text-[33px]">
            {current.title}
          </h2>
          <p className="mt-1 text-lg sm:text-xl">
            {current.daysRemaining} Days Remaining
          </p>
          <p className="mt-2 flex items-baseline gap-3">
            <span className="text-6xl leading-[82px] font-bold sm:text-[74px]">
              ${current.price}
            </span>
            <span className="text-2xl sm:text-[29px]">/ month</span>
          </p>
          <button
            type="button"
            onClick={() => setShowOptions(true)}
            className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-full bg-white px-8 text-lg font-semibold text-black transition-colors hover:bg-lavender sm:h-[71px] sm:w-[321px] sm:text-2xl"
          >
            Update Subscription
          </button>
        </section>
      )}
    </div>
  );
}
