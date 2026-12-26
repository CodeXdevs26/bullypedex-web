"use client";

import {
  BellOffIcon,
  CreditCardIcon,
  FileCheck2Icon,
  FolderOpenIcon,
  MessageSquareIcon,
  Trash2Icon,
  UserPlusIcon,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

import { AdminPageHeader } from "@/components/admin/ui";
import type { AdminNotification } from "@/lib/mock/admin";
import { cn } from "@/lib/utils";

import { useAdminNotifications } from "./store";
import { FilterTabs } from "./table-kit";

const ICONS: Record<
  AdminNotification["kind"],
  React.ComponentType<{ className?: string }>
> = {
  registration: FileCheck2Icon,
  user: UserPlusIcon,
  payment: CreditCardIcon,
  message: MessageSquareIcon,
  resource: FolderOpenIcon,
};

export function NotificationsView() {
  const { list, update, markAll, remove } = useAdminNotifications();
  const [tab, setTab] = React.useState<"all" | "unread">("all");
  const unread = list.filter((n) => !n.read).length;
  const shown = tab === "all" ? list : list.filter((n) => !n.read);

  return (
    <div>
      <AdminPageHeader
        title="Notifications"
        description="Registration, payment and support activity across Bully Pedex."
        actions={
          <button
            type="button"
            disabled={!unread}
            onClick={() => {
              markAll(true);
              toast.success("All notifications marked as read");
            }}
            className="h-10 rounded-lg border border-[#d9d2ff] bg-white px-4 text-sm font-medium text-brand hover:bg-lavender-soft disabled:opacity-50"
          >
            Mark all as read
          </button>
        }
      />
      <div className="mb-4">
        <FilterTabs
          value={tab}
          onChange={setTab}
          tabs={[
            { value: "all", label: `All (${list.length})` },
            { value: "unread", label: `Unread (${unread})` },
          ]}
        />
      </div>

      <section className="overflow-hidden rounded-xl border border-[#eef0f4] bg-white">
        {shown.length ? (
          <ul className="divide-y divide-[#eef0f4]">
            {shown.map((n) => {
              const Icon = ICONS[n.kind];
              return (
                <li
                  key={n.id}
                  className={cn(
                    "group flex items-start gap-4 px-5 py-4 transition-colors",
                    n.read ? "bg-white" : "bg-lavender-soft",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-full",
                      n.read
                        ? "bg-[#f2f4f6] text-ink-muted"
                        : "bg-lavender text-brand",
                    )}
                  >
                    <Icon className="size-[18px]" />
                  </span>
                  <Link
                    href={n.href}
                    onClick={() => update(n.id, { read: true })}
                    className="min-w-0 flex-1"
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={cn(
                          "text-sm text-ink",
                          n.read ? "font-medium" : "font-semibold",
                        )}
                      >
                        {n.title}
                      </span>
                      {n.read ? null : (
                        <span
                          className="size-2 rounded-full bg-brand"
                          title="Unread"
                        >
                          <span className="sr-only">Unread</span>
                        </span>
                      )}
                    </span>
                    <span className="mt-0.5 block text-sm text-ink-muted">
                      {n.body}
                    </span>
                    <span className="mt-1 block text-xs text-[#94a3b8]">
                      {n.time}
                    </span>
                  </Link>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => update(n.id, { read: !n.read })}
                      className="rounded-md px-2 py-1 text-xs font-medium text-brand hover:bg-white"
                    >
                      {n.read ? "Mark unread" : "Mark read"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        remove(n.id);
                        toast.success("Notification removed");
                      }}
                      aria-label={`Delete notification: ${n.title}`}
                      className="grid size-8 place-items-center rounded-md text-ink-muted hover:bg-white hover:text-danger"
                    >
                      <Trash2Icon className="size-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="grid place-items-center px-6 py-16 text-center">
            <BellOffIcon className="size-8 text-[#94a3b8]" />
            <p className="mt-3 text-sm font-medium text-ink">
              You&apos;re all caught up
            </p>
            <p className="text-sm text-ink-muted">
              New notifications will show up here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
