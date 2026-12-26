"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Dialog as DialogPrimitive } from "radix-ui";

type Props = {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Text + destination of the link in the header. Without href it just closes. */
  backLabel?: string;
  backHref?: string;
  message?: string;
};

/** "Sign in to continue" modal shown to signed-out visitors (Figma 46601:5917 / 46596:5512). */
export function SignInGate({
  open,
  onOpenChange,
  backLabel = "Back to Marketplace",
  backHref,
  message = "You need a free account to Browse",
}: Props) {
  const back = (
    <>
      <ArrowLeft className="size-4 text-[#565e74]" />
      {backLabel}
    </>
  );
  const backClass =
    "inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink";
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[3px] data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-[720px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[12px] bg-white shadow-2xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95">
          <div className="flex justify-center border-b border-[#e5e7eb] py-5">
            {backHref ? (
              <Link href={backHref} className={backClass}>
                {back}
              </Link>
            ) : (
              <DialogPrimitive.Close className={backClass}>
                {back}
              </DialogPrimitive.Close>
            )}
          </div>
          <div className="px-8 pt-8 pb-8 text-center">
            <DialogPrimitive.Title className="text-[26px] font-semibold text-[#191c1e] sm:text-[32px]">
              Sign in to continue
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="mt-2 text-base text-ink-muted">
              {message}
            </DialogPrimitive.Description>
            <div className="mt-12 flex flex-col gap-3.5">
              <Link
                href="/auth/signup"
                className="flex h-11 items-center justify-center rounded-[6px] bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Create Account
              </Link>
              <Link
                href="/auth/signin"
                className="flex h-11 items-center justify-center rounded-[6px] border border-[#cdc6f5] bg-lavender text-sm font-semibold text-ink transition-colors hover:bg-[#e2dcff]"
              >
                Log In
              </Link>
            </div>
          </div>
          <div className="flex justify-center gap-6 bg-[#f2f4f6] py-4 text-xs font-medium tracking-wide text-ink-muted">
            <Link href="/privacy" className="hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ink">
              Terms of Service
            </Link>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
