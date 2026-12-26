"use client";

import Image from "next/image";
import type React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AppBadges } from "./app-badges";

/** "Download App" call-to-action: opens a dialog with a QR code and the store badges. */
export function DownloadAppDialog({ children }: { children: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="items-center text-center">
          <DialogTitle className="text-2xl font-bold text-ink">
            Get the Bully Pedex App
          </DialogTitle>
          <DialogDescription className="text-ink-muted">
            Manage your dogs, track every application and access certificates on
            the go.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center gap-5 py-2">
          <div className="rounded-2xl border border-lavender bg-lavender-soft p-4">
            <Image
              src="/qr.png"
              width={160}
              height={145}
              alt="Scan to download the Bully Pedex app"
              className="h-36 w-auto"
            />
          </div>
          <p className="text-sm text-ink-muted">
            Scan the QR code or choose your store
          </p>
          <AppBadges className="justify-center" size="sm" />
        </div>
      </DialogContent>
    </Dialog>
  );
}
