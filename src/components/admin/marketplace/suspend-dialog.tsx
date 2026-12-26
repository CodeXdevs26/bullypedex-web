"use client";

import { MailIcon, PhoneIcon, XIcon } from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { MpUser } from "@/lib/mock/admin-marketplace";

import { Thumb } from "./kit";
import { setUserStatus } from "./store";

/**
 * "User details" modal with Cancel / Suspend (44554:52230). Opened from the users table's
 * "View" and "Suspend" actions; for an already-suspended user the primary action unsuspends.
 */
export function SuspendUserDialog({
  user,
  onClose,
}: {
  user: MpUser | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={!!user} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="gap-0 rounded-2xl p-6 sm:max-w-[530px]"
      >
        {user ? (
          <>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-base font-semibold text-[#261f1d]">
                User details
              </DialogTitle>
              <DialogClose
                className="grid size-[39px] place-items-center rounded-full bg-[#f8f8f8]"
                aria-label="Close"
              >
                <XIcon className="size-5" />
              </DialogClose>
            </div>
            <DialogDescription className="sr-only">
              Review the user's contact details and account status.
            </DialogDescription>
            <div className="mt-5 flex items-center gap-4">
              <Thumb src={user.avatar} alt={user.name} size={65} />
              <div className="min-w-0">
                <p className="text-xl font-semibold text-black">{user.name}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#667085]">
                  <span className="inline-flex items-center gap-1">
                    <MailIcon className="size-4" /> {user.email}
                  </span>
                  <span className="size-0.5 rounded-full bg-black" />
                  <span className="inline-flex items-center gap-1">
                    <PhoneIcon className="size-4" /> {user.phone}
                  </span>
                </div>
              </div>
            </div>
            <dl className="mt-5 divide-y divide-[#eaecf0] border-t border-[#eaecf0] text-sm text-[#202236]">
              {[
                ["Address", user.address],
                ["State", user.state],
                ["City", user.city],
                ["Mailing Address", user.mailingAddress],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[120px_1fr] gap-3 py-2.5 tracking-wide"
                >
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 flex justify-end gap-3">
              <DialogClose className="inline-flex h-[41px] w-[102px] items-center justify-center gap-1.5 rounded-lg border border-[#e4e7ec] bg-white text-xs font-medium text-black hover:bg-[#fafafa]">
                <XIcon className="size-4" /> Cancel
              </DialogClose>
              {user.status === "Active" ? (
                <button
                  type="button"
                  onClick={() => {
                    setUserStatus(user.id, "Suspended");
                    toast.success(`${user.name} has been suspended.`);
                    onClose();
                  }}
                  className="inline-flex h-[41px] w-[102px] items-center justify-center rounded-lg bg-[#dc143c] text-xs font-medium text-white hover:bg-[#c01236]"
                >
                  Suspend
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setUserStatus(user.id, "Active");
                    toast.success(`${user.name} has been unsuspended.`);
                    onClose();
                  }}
                  className="inline-flex h-[41px] items-center justify-center rounded-lg bg-[#157a07] px-4 text-xs font-medium text-white hover:bg-[#116305]"
                >
                  Unsuspend
                </button>
              )}
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
