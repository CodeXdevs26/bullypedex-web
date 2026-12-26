"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { PaymentForm } from "@/components/registry/payment-form";
import { PROMOTION_FEE } from "@/lib/mock/events";
import { useSession } from "@/lib/session";
import { usePromotionDraft, usePromotionRequests } from "./events-store";
import { PromotionAccountGate } from "./promotion-request-form";

/** /events/request/payment — promotion fee (Figma "Payment", events flow). */
export function PromotionPaymentRoute() {
  const router = useRouter();
  const { user, ready } = useSession();
  const { draft, commit } = usePromotionDraft();

  if (!ready) return <div className="min-h-[70vh] pt-28" aria-busy="true" />;
  if (!user) return <PromotionAccountGate />;
  if (!draft)
    return (
      <main className="container-site flex min-h-[60vh] flex-col items-center justify-center pt-28 pb-16 text-center">
        <p className="text-sm font-bold tracking-[0.2em] text-brand">
          EVENT PROMOTION
        </p>
        <h1 className="mt-3 text-3xl font-bold text-ink">
          No promotion request to pay for
        </h1>
        <p className="mt-2 text-ink-muted">
          Fill in the request form first, then complete the payment.
        </p>
        <Link
          href="/events/request"
          className="mt-6 rounded-[10px] bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-hover"
        >
          Request Event Promotion
        </Link>
      </main>
    );

  return (
    <PaymentForm
      amount={PROMOTION_FEE}
      backHref="/events/request"
      subtitle="Complete your payment to submit your promotion request."
      onPaid={() => {
        commit();
        router.push("/events/request/success");
      }}
    />
  );
}

/** /events/request/success — "Payment Successful" (Figma events flow). */
export function PromotionPaymentSuccess() {
  const router = useRouter();
  const { user, ready } = useSession();
  const { lastPaid } = usePromotionDraft();
  const { find } = usePromotionRequests();
  const request = lastPaid ? find(lastPaid) : undefined;
  const missing = ready && (!user || !request);

  // Opened without a paid request: back to the request form.
  useEffect(() => {
    if (missing) router.replace("/events/request");
  }, [missing, router]);

  if (!ready || !request)
    return <div className="min-h-[70vh] pt-28" aria-busy="true" />;

  return (
    <main className="container-site flex flex-col items-center pt-32 pb-24 text-center md:pt-[150px] lg:pb-[110px]">
      <Image
        src="/check.png"
        alt=""
        width={102}
        height={102}
        className="size-[102px]"
        priority
      />
      <h1 className="mt-7 text-[32px] leading-[44px] font-bold text-ink sm:text-[40px] sm:leading-[48px]">
        Payment Successful
      </h1>
      <p className="mt-3 text-base leading-6 text-ink-muted">
        Your payment has been received and “{request.title}” was submitted for
        review.
      </p>
      <Link
        href={`/events/my-promotions/${request.id}`}
        className="mt-6 flex h-[52px] w-full max-w-[614px] items-center justify-center rounded-[6px] bg-brand text-base font-medium text-white transition-colors hover:bg-brand-hover"
      >
        View Request Status
      </Link>
    </main>
  );
}
