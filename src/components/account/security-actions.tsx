"use client";

import { LogOutIcon, Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useSession } from "@/lib/session";
import { AccountHeading } from "./account-shell";

/** Sign Out and Delete Account (Figma 44403:7013). */
export function SecurityActions() {
  const router = useRouter();
  const { user, signOut } = useSession();
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [typed, setTyped] = React.useState("");

  const doSignOut = () => {
    signOut();
    toast.success("You have been signed out");
    router.push("/");
  };

  const doDelete = () => {
    setConfirmOpen(false);
    signOut();
    toast.success("Your account has been deleted");
    router.push("/");
  };

  return (
    <div>
      <AccountHeading>Sign Out and Delete Account</AccountHeading>
      <div className="mt-4 space-y-5">
        <section className="rounded-2xl border border-[#ebe8df] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="grid size-12 place-items-center rounded-xl bg-[#fff1eb] text-[#e8743b]">
            <LogOutIcon className="size-6" strokeWidth={1.8} />
          </span>
          <h2 className="mt-4 text-lg leading-7 font-bold tracking-[-0.4px] text-ink">
            Sign Out
          </h2>
          <p className="mt-1.5 max-w-[320px] text-[13px] leading-[21px] text-ink-muted">
            You&apos;ll be signed out of your account and will need to sign in
            again to access your information.
          </p>
          <button
            type="button"
            onClick={doSignOut}
            className="mt-6 flex h-[50px] w-full items-center justify-center rounded-xl border border-[#435964] text-sm font-semibold text-[#2f404d] transition-colors hover:bg-[#f4f6f7]"
          >
            Sign Out
          </button>
        </section>

        <section className="rounded-2xl border border-[#ebe8df] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="grid size-12 place-items-center rounded-xl bg-[#feecec] text-[#e02424]">
            <Trash2Icon className="size-6" strokeWidth={1.8} />
          </span>
          <h2 className="mt-4 text-lg leading-7 font-bold tracking-[-0.4px] text-ink">
            Delete Account
          </h2>
          <p className="mt-1.5 max-w-[320px] text-[13px] leading-[21px] text-ink-muted">
            This will permanently delete your account and all associated data,
            including your registered dogs, profile information and receipts.
          </p>
          <button
            type="button"
            onClick={() => {
              setTyped("");
              setConfirmOpen(true);
            }}
            className="mt-[42px] flex h-[50px] w-full items-center justify-center rounded-xl border border-[#f87171] text-sm font-semibold text-[#e02424] transition-colors hover:bg-[#fef2f2]"
          >
            Delete Account
          </button>
        </section>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <span className="grid size-12 place-items-center rounded-xl bg-[#feecec] text-[#e02424]">
              <Trash2Icon className="size-6" />
            </span>
            <DialogTitle className="mt-2 text-lg font-bold">
              Delete your account?
            </DialogTitle>
            <DialogDescription>
              This permanently removes your account, registered dogs, profile
              information and receipts. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div>
            <label
              htmlFor="confirm-delete"
              className="text-xs font-semibold text-ink"
            >
              Type <span className="font-bold">DELETE</span> to confirm
            </label>
            <input
              id="confirm-delete"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              className="mt-1.5 h-10 w-full rounded-lg border border-[#e5e7eb] px-3 text-sm outline-none focus:border-[#f87171]"
            />
            {user && (
              <p className="mt-2 text-xs text-ink-muted">
                Signed in as {user.email}
              </p>
            )}
          </div>
          <DialogFooter className="gap-2 sm:gap-2">
            <DialogClose asChild>
              <button
                type="button"
                className="h-10 rounded-lg border border-[#e5e7eb] px-4 text-sm font-semibold text-ink hover:bg-[#f9fafb]"
              >
                Cancel
              </button>
            </DialogClose>
            <button
              type="button"
              disabled={typed.trim().toUpperCase() !== "DELETE"}
              onClick={doDelete}
              className="h-10 rounded-lg bg-[#e02424] px-4 text-sm font-semibold text-white hover:bg-[#c81e1e] disabled:opacity-50"
            >
              Delete Account
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
