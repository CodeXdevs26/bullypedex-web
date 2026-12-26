"use client";

import { X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import type React from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  submitLabel: string;
  onSubmit: () => void;
  children: React.ReactNode;
};

/** Shared modal layout for Send Inquiry / Report / Rate Seller (Figma 44386:43516, 43791, 44739). */
export function FormModal({
  open,
  onClose,
  title,
  submitLabel,
  onSubmit,
  children,
}: Props) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[741px] -translate-x-1/2 -translate-y-1/2 flex-col rounded-[12px] border border-[#e5e7eb] bg-white p-[18px] shadow-[0_20px_50px_rgba(16,13,37,0.18)] outline-none"
        >
          <form
            noValidate
            className="flex min-h-0 flex-col"
            onSubmit={(e) => {
              e.preventDefault();
              onSubmit();
            }}
          >
            <div className="flex items-start justify-between gap-4 pb-3">
              <DialogPrimitive.Title className="text-2xl font-semibold text-ink">
                {title}
              </DialogPrimitive.Title>
              <DialogPrimitive.Close
                type="button"
                className="mt-1.5 rounded p-0.5 text-[#474554] hover:bg-muted"
                aria-label="Close"
              >
                <X className="size-4" />
              </DialogPrimitive.Close>
            </div>
            <div className="-mx-1 min-h-0 flex-1 overflow-y-auto px-1 pb-1">
              {children}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onClose}
                className="h-[38px] rounded-[6px] bg-lavender text-sm font-medium text-ink transition-colors hover:bg-[#e2dcff]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-[38px] rounded-[6px] bg-brand text-sm font-medium text-white transition-colors hover:bg-brand-hover"
              >
                {submitLabel}
              </button>
            </div>
          </form>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
