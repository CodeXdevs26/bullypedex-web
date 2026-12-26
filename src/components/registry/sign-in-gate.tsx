"use client";

/**
 * "Sign in to continue" prompt (Figma 46585:4792 — Database public sign-in gate).
 * Used for signed-out users on Register / View Pedigree / Mating Simulator.
 * `downloadApp` gives the registry variant (Figma web p10: "Sign in to continue or
 * Download App", full-width Download App + side-by-side Create Account / Log In).
 */
import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { DownloadAppDialog } from "@/components/site/download-app-dialog";
import { Button } from "@/components/ui/button";
import { BpModal, ModalClose } from "./modal";

type SignInGateProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  message?: string;
  backLabel?: string;
  downloadApp?: boolean;
};

/** usePathname() is request-time data on dynamic routes, so the gate renders behind Suspense. */
export function SignInGate(props: SignInGateProps) {
  return (
    <Suspense fallback={null}>
      <SignInGateInner {...props} />
    </Suspense>
  );
}

function SignInGateInner({
  open,
  onOpenChange,
  message = "You need a free account to Browse",
  backLabel = "Back",
  downloadApp = false,
}: SignInGateProps) {
  // Come back here after signing in / creating the account.
  const next = `?next=${encodeURIComponent(usePathname())}`;
  const title = downloadApp
    ? "Sign in to continue or Download App"
    : "Sign in to continue";
  const createAccount = (
    <Button
      asChild
      className="h-11 w-full rounded-lg text-sm font-semibold shadow-xs"
    >
      <Link href={`/auth/signup${next}`}>Create Account</Link>
    </Button>
  );
  const logIn = (
    <Button
      asChild
      variant="outline"
      className="h-[46px] w-full rounded-lg border-[#c9c4d7] bg-lavender text-sm font-semibold text-ink hover:bg-lavender/70"
    >
      <Link href={`/auth/signin${next}`}>Log In</Link>
    </Button>
  );
  return (
    <BpModal
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={message}
      className="max-w-[721px] rounded-xl"
    >
      <div className="flex justify-center border-b border-[#e0e3e5] px-8 pt-8 pb-4">
        <ModalClose className="inline-flex items-center gap-2 text-sm leading-5 font-medium text-ink-muted hover:text-ink">
          <ArrowLeftIcon className="size-3" />
          {backLabel}
        </ModalClose>
      </div>
      <div className="flex flex-col gap-8 p-6 md:p-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-2xl leading-10 font-semibold tracking-[-0.32px] text-[#191c1e] md:text-[32px]">
            {title}
          </h2>
          <p className="text-base leading-6 text-ink-muted">{message}</p>
        </div>
        {downloadApp ? (
          <div className="flex flex-col gap-[13px] pb-1">
            <DownloadAppDialog>
              <Button className="h-11 w-full rounded-lg text-sm font-semibold shadow-xs">
                Download App
              </Button>
            </DownloadAppDialog>
            <div className="grid gap-[13px] sm:grid-cols-2">
              {createAccount}
              {logIn}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-[13px] py-4">
            {createAccount}
            {logIn}
          </div>
        )}
      </div>
      <div className="flex items-center justify-center gap-6 border-t border-[#e0e3e5] bg-[#f2f4f6] px-8 py-4 text-xs leading-4 font-semibold tracking-[0.6px] text-ink-muted">
        <Link href="/privacy" className="hover:text-ink">
          Privacy Policy
        </Link>
        <Link href="/terms" className="hover:text-ink">
          Terms of Service
        </Link>
      </div>
    </BpModal>
  );
}
