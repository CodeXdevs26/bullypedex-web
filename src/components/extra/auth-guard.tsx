"use client";

import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Slot } from "radix-ui";
import type React from "react";
import { DownloadAppDialog } from "@/components/site/download-app-dialog";
import { useSession } from "@/lib/session";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

type AuthGuardProps = {
  children: React.ReactNode;
  /** Also offer the "Download App" button (Figma 44916:5033). */
  withApp?: boolean;
  /** Where to go when the visitor is already signed in. Without it, the child renders untouched. */
  href?: string;
  /** Back-link label at the top of the dialog. */
  backLabel?: string;
  title?: string;
  description?: string;
};

/**
 * Wrap a single trigger element (usually a <Button>). Signed-out visitors get the
 * "Sign in to continue or Download App" dialog; signed-in users pass straight through.
 */
export default function AuthGuard({
  children,
  withApp,
  href,
  backLabel = "Back to pricing",
  title = "Sign in to continue or Download App",
  description = "You need a free account to register a dog",
}: AuthGuardProps) {
  const { user } = useSession();
  const router = useRouter();

  if (user) {
    if (!href) return <>{children}</>;
    return <Slot.Root onClick={() => router.push(href)}>{children}</Slot.Root>;
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className="gap-0 overflow-hidden p-0 sm:max-w-[721px]"
        showCloseButton={false}
      >
        <div className="flex h-[69px] items-center justify-center border-b border-[#eceef2] px-6">
          <DialogClose className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink">
            <ArrowLeftIcon className="size-3.5" />
            {backLabel}
          </DialogClose>
        </div>
        <div className="flex flex-col gap-8 px-6 py-8 sm:px-8">
          <div className="flex flex-col items-center gap-2 text-center">
            <DialogTitle className="text-2xl font-semibold text-[#191c1e] sm:text-[32px] sm:leading-10">
              {title}
            </DialogTitle>
            <DialogDescription className="text-base text-ink-muted">
              {description}
            </DialogDescription>
          </div>
          <div className="flex flex-col gap-3">
            {withApp && (
              <DownloadAppDialog>
                <button
                  type="button"
                  className="h-11 w-full rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                >
                  Download App
                </button>
              </DownloadAppDialog>
            )}
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/auth/signup"
                className="flex h-11 items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Create Account
              </Link>
              <Link
                href="/auth/signin"
                className="flex h-11 items-center justify-center rounded-lg bg-lavender text-sm font-semibold text-ink transition-colors hover:bg-[#e2dcff]"
              >
                Log In
              </Link>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-6 bg-[#f2f4f6] px-6 py-4">
          <Link
            href="/privacy"
            className="text-xs text-ink-muted hover:text-ink"
          >
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-xs text-ink-muted hover:text-ink">
            Terms of Service
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}
