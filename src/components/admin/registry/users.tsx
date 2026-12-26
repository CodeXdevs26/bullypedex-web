"use client";

import { MailIcon, PhoneIcon, XIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

import { DataTable, Td, Tr } from "@/components/admin/ui";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { AdminUser } from "@/lib/mock/admin";
import { cn } from "@/lib/utils";

import { useAdminUsers } from "./store";
import {
  EmptyRow,
  FilterTabs,
  RegistryPill,
  SearchField,
  TableCard,
  TablePager,
  usePaged,
} from "./table-kit";

type Tab = "all" | "Active" | "Suspended";

export function useToggleSuspend() {
  const { update } = useAdminUsers();
  return (u: AdminUser) => {
    const next = u.status === "Active" ? "Suspended" : "Active";
    update(u.id, { status: next });
    toast.success(
      next === "Suspended"
        ? `${u.name} has been suspended`
        : `${u.name} has been reactivated`,
    );
  };
}

export function UsersTable() {
  const { list } = useAdminUsers();
  const toggle = useToggleSuspend();
  const [tab, setTab] = React.useState<Tab>("all");
  const [q, setQ] = React.useState("");
  const [viewing, setViewing] = React.useState<string | null>(null);

  const filtered = list.filter((u) => {
    if (tab !== "all" && u.status !== tab) return false;
    const s = q.trim().toLowerCase();
    return (
      !s || [u.name, u.email, u.phone].some((v) => v.toLowerCase().includes(s))
    );
  });
  const paged = usePaged(filtered);
  const count = (s?: string) =>
    list.filter((u) => !s || u.status === s).length.toLocaleString();
  const viewingUser = list.find((u) => u.id === viewing) ?? null;

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <FilterTabs
          value={tab}
          onChange={setTab}
          tabs={[
            { value: "all", label: `All (${count()})` },
            { value: "Active", label: `Active (${count("Active")})` },
            { value: "Suspended", label: `Suspended (${count("Suspended")})` },
          ]}
        />
        <SearchField
          value={q}
          onChange={setQ}
          placeholder="Search users..."
          className="sm:w-[408px]"
        />
      </div>

      <TableCard>
        <DataTable className="[&_table]:min-w-[860px]">
          <thead className="bg-[#fcfdfe] text-sm text-[#94a3b8]">
            <tr className="border-b border-[#eef0f4]">
              {["User", "Email", "Phone", "Status", "Join Date", "Actions"].map(
                (h) => (
                  <th key={h} className="px-5 py-3.5 font-normal">
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {paged.pageItems.map((u) => (
              <Tr key={u.id}>
                <Td className="py-[18px]">
                  <Link
                    href={`/admin/users/${u.id}`}
                    className="flex items-center gap-3 font-medium text-ink hover:text-brand"
                  >
                    <Image
                      src={u.avatar}
                      alt=""
                      width={32}
                      height={32}
                      className="size-8 rounded-full object-cover"
                    />
                    <span className="whitespace-nowrap">{u.name}</span>
                  </Link>
                </Td>
                <Td>{u.email}</Td>
                <Td className="whitespace-nowrap">{u.phone}</Td>
                <Td>
                  <RegistryPill status={u.status} />
                </Td>
                <Td className="whitespace-nowrap">{u.joined}</Td>
                <Td>
                  <div className="flex items-center gap-4 text-sm font-medium">
                    <button
                      type="button"
                      onClick={() => setViewing(u.id)}
                      className="text-brand hover:underline"
                    >
                      View
                    </button>
                    <button
                      type="button"
                      onClick={() => toggle(u)}
                      className={cn(
                        "hover:underline",
                        u.status === "Active"
                          ? "text-[#ba1a1a]"
                          : "text-[#157a07]",
                      )}
                    >
                      {u.status === "Active" ? "Suspend" : "Unsuspend"}
                    </button>
                  </div>
                </Td>
              </Tr>
            ))}
            {paged.pageItems.length === 0 ? <EmptyRow colSpan={6} /> : null}
          </tbody>
        </DataTable>
        <TablePager {...paged} />
      </TableCard>

      <UserDetailsDialog
        user={viewingUser}
        onOpenChange={(o) => !o && setViewing(null)}
      />
    </>
  );
}

export function UserInfoRows({ user }: { user: AdminUser }) {
  const rows: [string, string][] = [
    ["Address", user.address],
    ["State", user.state],
    ["City", user.city],
    ["Mailing Address", user.mailingAddress],
  ];
  return (
    <dl className="divide-y divide-[#f1f1f1] rounded-xl border border-[#f1f1f1]">
      {rows.map(([k, v]) => (
        <div
          key={k}
          className="grid grid-cols-[120px_1fr] gap-4 px-4 py-3 text-sm text-[#202236]"
        >
          <dt className="text-ink-muted">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function UserIdentity({
  user,
  size = 65,
}: {
  user: AdminUser;
  size?: number;
}) {
  return (
    <div className="flex items-center gap-4">
      <Image
        src={user.avatar}
        alt={user.name}
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size }}
      />
      <div className="min-w-0 space-y-1.5">
        <p className="text-xl font-semibold text-black">{user.name}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#667085]">
          <span className="inline-flex items-center gap-1.5">
            <MailIcon className="size-4" />
            {user.email}
          </span>
          <span className="hidden size-0.5 rounded-full bg-black sm:block" />
          <span className="inline-flex items-center gap-1.5">
            <PhoneIcon className="size-4" />
            {user.phone}
          </span>
        </div>
      </div>
    </div>
  );
}

/** Figma "User details" modal (44533:945). */
export function UserDetailsDialog({
  user,
  onOpenChange,
}: {
  user: AdminUser | null;
  onOpenChange: (open: boolean) => void;
}) {
  const toggle = useToggleSuspend();
  return (
    <Dialog open={!!user} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="gap-5 p-6 sm:max-w-[530px]"
      >
        {user ? (
          <>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-base font-semibold text-[#261f1d]">
                User details
              </DialogTitle>
              <DialogClose
                className="grid size-[39px] place-items-center rounded-full bg-[#f8f8f8] hover:bg-[#eee]"
                aria-label="Close"
              >
                <XIcon className="size-5" />
              </DialogClose>
            </div>
            <DialogDescription className="sr-only">
              Contact and address details for {user.name}
            </DialogDescription>
            <UserIdentity user={user} />
            <UserInfoRows user={user} />
            <div className="flex justify-end gap-3">
              <DialogClose className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#e5e7eb] px-4 text-xs font-medium text-black hover:bg-[#f8f8f8]">
                <XIcon className="size-4" />
                Cancel
              </DialogClose>
              <button
                type="button"
                onClick={() => {
                  toggle(user);
                  onOpenChange(false);
                }}
                className={cn(
                  "h-10 min-w-[102px] rounded-lg px-4 text-xs font-medium text-white",
                  user.status === "Active"
                    ? "bg-[#dc143c] hover:bg-[#c01236]"
                    : "bg-[#157a07] hover:bg-[#126606]",
                )}
              >
                {user.status === "Active" ? "Suspend" : "Unsuspend"}
              </button>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
