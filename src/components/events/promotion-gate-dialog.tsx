"use client";

import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Dialog, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useSession } from "@/lib/session";
import { DimDialogContent } from "./dim-dialog";
import { useIsDesktop } from "./events-store";

/**
 * "Request Event Promotion" entry point. Members go to the form; signed-out visitors
 * get the account gate — a modal at 1440 (Figma 44403:24653) and the
 * /events/request gate page at 1024/768.
 */
export function RequestPromotionButton({
  className,
  children = "Request Event Promotion",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const { user } = useSession();
  const isDesktop = useIsDesktop();
  const [gateOpen, setGateOpen] = React.useState(false);

  if (user || !isDesktop)
    return (
      <Link href="/events/request" className={className}>
        {children}
      </Link>
    );
  return (
    <>
      <button
        type="button"
        onClick={() => setGateOpen(true)}
        className={className}
      >
        {children}
      </button>
      <PromotionGateDialog open={gateOpen} onOpenChange={setGateOpen} />
    </>
  );
}

/** Signed-out /events/request at 1024/768 (Figma responsive "Request Event Promotion"). */
export function RequestGatePage() {
  return (
    <main className="container-site pt-24 pb-20 md:pt-[110px] lg:px-9 lg:pb-[95px]">
      <Link
        href="/events/guidelines"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
      >
        <ArrowLeftIcon className="size-3.5" />
        Promotion Guidelines
      </Link>
      <div className="mx-auto mt-10 max-w-[598px] lg:mt-[37px]">
        <h1 className="text-[32px] leading-tight font-bold text-[#11121a]">
          Request Event Promotion
        </h1>
        <p className="mt-[15px] text-base leading-[23px] text-[#646474]">
          An organizer account is required to submit or manage requests. Public
          discovery remains open.
        </p>
        <section className="mt-8 rounded-[10px] bg-lavender px-[23px] pt-5 pb-10">
          <h2 className="text-[22px] font-semibold text-brand">
            Sign in as an Organizer
          </h2>
          <p className="mt-6 text-[15px] leading-6 text-ink">
            Once authenticated, open My Promotions to submit official details
            and marketing materials for review. A promotion is not published
            until an administrator approves it.
          </p>
          <p className="mt-[50px] text-sm leading-[22px] text-[#646474]">
            Bully Pedex does not organize external events, collect entry fees,
            or process event registrations.
          </p>
        </section>
        <div className="mt-6 grid grid-cols-2 gap-[18px]">
          <Link
            href="/auth/signin?next=%2Fevents%2Frequest"
            className="flex h-12 items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            Sign In
          </Link>
          <Link
            href="/auth/signup?next=%2Fevents%2Frequest"
            className="flex h-12 items-center justify-center rounded-lg border border-[#d6d8e1] bg-white text-sm font-semibold text-brand transition-colors hover:bg-lavender-soft"
          >
            Create Account
          </Link>
        </div>
        <p className="mt-[30px] rounded-[10px] border border-[#d6d8e1] px-4 py-4 text-sm leading-[21px] text-[#646474]">
          Account verification applies only to promotion submission and
          management, not public Events browsing or sharing.
        </p>
      </div>
    </main>
  );
}

/** "Sign in for event promotion" account gate (Figma 44403:24653). */
export function PromotionGateDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DimDialogContent className="max-w-[721px] rounded-xl">
        <div className="flex h-[69px] items-center justify-center border-b border-[#e0e3e5]">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="flex items-center gap-2 text-sm leading-5 font-medium text-ink-muted hover:text-ink"
          >
            <ArrowLeftIcon className="size-4" />
            Back to Events
          </button>
        </div>
        <div className="p-6 sm:p-8">
          <div className="text-center">
            <DialogTitle className="text-[23px] leading-10 font-semibold tracking-[-0.3px] text-[#191c1e]">
              Sign in for event promotion
            </DialogTitle>
            <DialogDescription className="mt-2 text-base leading-6 text-ink-muted">
              Account required to request event promotion.
            </DialogDescription>
          </div>
          <div className="mt-8 flex flex-col gap-[13px] py-4">
            <Link
              href="/auth/signup?next=%2Fevents%2Frequest"
              className="flex h-11 items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-brand-hover"
            >
              Create Account
            </Link>
            <Link
              href="/auth/signin?next=%2Fevents%2Frequest"
              className="flex h-[46px] items-center justify-center rounded-lg border border-[#c9c4d7] bg-lavender text-sm font-semibold text-ink transition-colors hover:bg-[#e4defc]"
            >
              Log In
            </Link>
          </div>
        </div>
        <div className="flex justify-center gap-6 border-t border-[#e0e3e5] bg-[#f2f4f6] px-8 py-4 text-xs leading-4 font-semibold tracking-[0.6px] text-ink-muted">
          <Link href="/privacy" className="hover:text-ink">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-ink">
            Terms of Service
          </Link>
        </div>
      </DimDialogContent>
    </Dialog>
  );
}
