"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { BREEDER_PLANS, findPlan } from "@/lib/mock/marketplace";
import { useSession } from "@/lib/session";
import { PLAN_PAID_KEY } from "./plan-checkout";

/** Payment successful (Figma 44386:43061). Upgrades the mock session to a breeder. */
export function PlanSuccess() {
  const params = useSearchParams();
  const { user, ready, update } = useSession();
  const plan = findPlan(params.get("plan")) ?? BREEDER_PLANS[1];
  const planWord = plan.name.replace(" Breeder", "");

  const router = useRouter();
  const [confirmed, setConfirmed] = useState(false);

  // Only a plan that went through checkout is activated; anything else goes back to the plans.
  useEffect(() => {
    if (!ready) return;
    const paid = window.sessionStorage.getItem(PLAN_PAID_KEY) === plan.id;
    if (!user || !paid) {
      router.replace("/marketplace/plans");
      return;
    }
    setConfirmed(true);
    if (user.role === "admin") return;
    if (user.role !== "breeder" || user.breederPlan !== plan.id)
      update({ role: "breeder", breederPlan: plan.id });
  }, [ready, user, update, plan.id, router]);

  if (!confirmed) return <main className="min-h-[70vh]" />;

  return (
    <main className="container-site flex flex-col items-center pt-32 pb-24 text-center md:pt-40 lg:pt-[170px] lg:pb-[120px]">
      <Image
        src="/check.png"
        alt=""
        width={102}
        height={102}
        className="size-[102px]"
        priority
      />
      <h1 className="mt-6 text-[32px] font-bold leading-[44px] text-ink sm:text-[40px] sm:leading-[48px]">
        You&apos;re now a {planWord}
        <br />
        Breeder!
      </h1>
      <p className="mt-3 max-w-[400px] text-base leading-6 text-ink-muted">
        Your subscription has been activated. You can now enjoy all the benefits
        of the {planWord} plan.
      </p>
      <Link
        href="/marketplace/dashboard"
        className="mt-6 flex h-12 w-full max-w-[614px] items-center justify-center rounded-[8px] bg-brand text-base font-semibold text-white transition-colors hover:bg-brand-hover"
      >
        Go to Dashboard
      </Link>
    </main>
  );
}
