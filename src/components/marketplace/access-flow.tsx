"use client";

/**
 * Marketplace access for free members (website PDF p.243–246):
 * limited access → choose registration / buy Full Access → payment → Full Access active.
 */
import { ChevronRightIcon, IdCardIcon, RefreshCwIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type React from "react";
import { useEffect, useRef } from "react";
import { AccessDetails, FullAccessCard } from "@/components/database/access";
import Package from "@/components/moon/package";
import {
  FlowShell,
  PrimaryWideButton,
  SuccessBadge,
} from "@/components/registry/flow-ui";
import { PaymentForm } from "@/components/registry/payment-form";
import { RequireAuth } from "@/components/registry/require-auth";
import { FULL_ACCESS } from "@/lib/mock/registry";
import type { SessionUser } from "@/lib/session";
import { useSession } from "@/lib/session";

const fmt = (d: Date) =>
  d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

function AccessCard({
  href,
  icon,
  title,
  text,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between gap-5 rounded-[32px] border-[1.5px] border-slate-100 bg-white p-5 shadow-[0_1.5px_4.75px_rgba(0,0,0,0.02),0_3px_15.85px_rgba(0,0,0,0.04)] transition-colors hover:border-brand/30 md:px-[25px] md:py-6"
    >
      <div className="flex items-center gap-[22px]">
        <span className="flex size-[63px] shrink-0 items-center justify-center rounded-[19px] bg-lavender text-brand">
          {icon}
        </span>
        <div className="flex flex-col gap-0.5">
          <h3 className="text-[19px] leading-6 font-bold text-ink">{title}</h3>
          <p className="max-w-[300px] text-base leading-6 text-ink-muted md:text-[17.4px]">
            {text}
          </p>
        </div>
      </div>
      <ChevronRightIcon className="size-5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Signed-in members without Full Access get "Limit Access" on every marketplace page. */
export const isFreeMember = (user: SessionUser | null) =>
  user?.role === "member" && user.plan === "free";

/** `/marketplace` for signed-in free members (PDF p.243). */
export function MarketplaceLimitAccess() {
  return (
    <main className="container-site pt-24 pb-16 md:pt-[136px] lg:pt-[163px] lg:pb-[50px]">
      <span className="inline-flex h-[33px] items-center rounded-full border-[1.5px] border-brand px-4 text-xs font-semibold text-brand">
        Marketplace
      </span>
      <h1 className="mt-[34px] text-[32px] leading-10 font-bold text-ink">
        Marketplace
      </h1>
      <p className="mt-0.5 text-sm text-ink-muted md:text-[15px]">
        Find Your Next Companion
      </p>

      <section className="mt-14 flex flex-col gap-6 md:mt-[72px]">
        <h2 className="text-2xl leading-9 font-extrabold text-ink">
          Limit Access
        </h2>
        <div className="grid grid-cols-1 gap-[25px] md:grid-cols-2">
          <AccessCard
            href="/marketplace/access"
            icon={<IdCardIcon className="size-5" />}
            title="Register a Dog"
            text="Get 12 months of Full Access after your registration is approved."
          />
          <AccessCard
            href="/marketplace/access/checkout"
            icon={<RefreshCwIcon className="size-5" strokeWidth={2.5} />}
            title="Full Access"
            text={`$${FULL_ACCESS.price} / year`}
          />
        </div>
      </section>
    </main>
  );
}

/** `/marketplace/access` — "Choose the Right Registration." (PDF p.244). */
export function MarketplaceAccessPackages() {
  return (
    <main className="pt-16 md:pt-[110px]">
      <Package className="lg:pb-[100px]" />
    </main>
  );
}

/** `/marketplace/access/checkout` — Full Access payment (PDF p.245). */
export function MarketplaceAccessCheckout() {
  const router = useRouter();
  return (
    <RequireAuth message="You need a free account to Browse">
      <PaymentForm
        amount={FULL_ACCESS.price}
        backHref="/marketplace"
        subtitle="Complete your payment to activate 12 months of Full Access."
        submitSuffix=""
        onPaid={() => router.push("/marketplace/access/success")}
      />
    </RequireAuth>
  );
}

function SuccessContent() {
  const { user, update } = useSession();
  const done = useRef(false);
  const from = new Date();
  const through = new Date(from);
  through.setFullYear(from.getFullYear() + 1);

  useEffect(() => {
    if (done.current || !user) return;
    done.current = true;
    if (user.plan !== "full") update({ plan: "full" });
  }, [user, update]);

  return (
    <FlowShell className="flex flex-col items-center gap-6 md:pt-[126px]">
      <SuccessBadge />
      <div className="flex w-full max-w-[893px] flex-col gap-[18px]">
        <FullAccessCard size="lg" through={fmt(through)} />
        <AccessDetails
          size="lg"
          rows={[
            ["Access Level", "Full Access"],
            ["Full Access From", fmt(from)],
            ["Full Access Through", fmt(through)],
          ]}
        />
      </div>
      <PrimaryWideButton asChild className="mt-4 max-w-[868px]">
        <Link href="/marketplace">Continue</Link>
      </PrimaryWideButton>
    </FlowShell>
  );
}

/** `/marketplace/access/success` — Full Access active, Continue → marketplace (PDF p.246). */
export function MarketplaceAccessSuccess() {
  return (
    <RequireAuth message="You need a free account to Browse">
      <SuccessContent />
    </RequireAuth>
  );
}
