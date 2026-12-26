"use client";

import Link from "next/link";
import { NOTIFICATIONS } from "@/lib/mock/account";
import { AccountHeading } from "./account-shell";

/** Notifications (Figma 44403:6559, website PDF p.328). */
export function NotificationsPanel() {
  return (
    <div>
      <AccountHeading>Notifications</AccountHeading>

      <ul className="mt-4 space-y-3">
        {NOTIFICATIONS.map((n) => (
          <li key={n.id} className="rounded-xl bg-white p-3.5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <p className="text-sm font-semibold tracking-[0.2px] text-[#090a0a]">
                {n.title}
              </p>
              <p className="shrink-0 text-xs tracking-[0.2px] text-[#45464d]">
                {n.time}
              </p>
            </div>
            <p className="mt-3 text-sm leading-4 text-[#6c7072]">{n.body}</p>
            {n.action && (
              <Link
                href={n.action.href}
                className="mt-2.5 inline-flex h-[38px] items-center rounded-lg border border-[#f2f2f2] bg-[#d9c5ee]/25 px-5 text-xs leading-5 font-medium text-brand transition-colors hover:bg-[#d9c5ee]/45"
              >
                {n.action.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
