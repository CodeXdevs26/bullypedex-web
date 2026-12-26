"use client";

import { Dialog as DialogPrimitive } from "radix-ui";
import type React from "react";
import { DialogOverlay, DialogPortal } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/** Dialog content with the dimmed, blurred backdrop used by the events modals in Figma. */
export function DimDialogContent({
  className,
  children,
  onOpenAutoFocus,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <DialogPortal>
      <DialogOverlay className="bg-[#191c1e]/45 backdrop-blur-[3px]" />
      <DialogPrimitive.Content
        onOpenAutoFocus={(e) => {
          // Keep focus on the dialog itself instead of ringing the first link.
          e.preventDefault();
          (e.currentTarget as HTMLElement | null)?.focus();
          onOpenAutoFocus?.(e);
        }}
        className={cn(
          "fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto bg-white outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className,
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}
