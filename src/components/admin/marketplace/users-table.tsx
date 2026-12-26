"use client";

import Link from "next/link";
import React from "react";
import { toast } from "sonner";

import type { MpUser } from "@/lib/mock/admin-marketplace";
import { cn } from "@/lib/utils";

import {
  EmptyRow,
  PillFilters,
  SearchField,
  TablePager,
  Thumb,
  usePaged,
} from "./kit";
import { setUserStatus, useMpUsers } from "./store";
import { SuspendUserDialog } from "./suspend-dialog";

type Filter = "all" | "Active" | "Suspended";

/** Marketplace users list (44554:51858) with the "User details → Suspend" modal (44554:52230). */
export function UsersTable() {
  const users = useMpUsers();
  const [filter, setFilter] = React.useState<Filter>("all");
  const [query, setQuery] = React.useState("");
  // Holds the id (not the object) so the modal reflects status changes made from it.
  const [viewingId, setViewingId] = React.useState<string | null>(null);
  const viewing: MpUser | null = users.find((x) => x.id === viewingId) ?? null;

  const q = query.trim().toLowerCase();
  const filtered = users.filter(
    (x) =>
      (filter === "all" || x.status === filter) &&
      (!q ||
        `${x.name} ${x.email} ${x.phone} ${x.kennel}`
          .toLowerCase()
          .includes(q)),
  );
  const paged = usePaged(filtered, 10);
  const count = (s: Filter) =>
    s === "all" ? users.length : users.filter((x) => x.status === s).length;

  return (
    <div className="mx-auto max-w-[1121px]">
      <h1 className="text-[28px] font-bold text-ink sm:text-[32px]">
        User Management
      </h1>
      <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <PillFilters
          value={filter}
          onChange={(v) => {
            setFilter(v);
            paged.setPage(1);
          }}
          options={[
            { value: "all", label: `All (${count("all")})` },
            { value: "Active", label: `Active (${count("Active")})` },
            { value: "Suspended", label: `Suspended (${count("Suspended")})` },
          ]}
        />
        <SearchField
          value={query}
          onChange={(v) => {
            setQuery(v);
            paged.setPage(1);
          }}
          placeholder="Search users..."
          className="md:w-[408px]"
        />
      </div>

      <section className="mt-5 overflow-hidden rounded-xl border border-[#eef0f4] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-left text-sm">
            <thead className="bg-[#fcfdfe] text-[#94a3b8]">
              <tr className="border-b border-[#eef0f4]">
                {[
                  "User",
                  "Email",
                  "Phone",
                  "Subscription",
                  "Status",
                  "Join Date",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className={cn(
                      "px-5 py-3.5 font-medium",
                      h === "Status" && "text-center",
                    )}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.rows.length === 0 ? <EmptyRow colSpan={7} /> : null}
              {paged.rows.map((x) => (
                <tr
                  key={x.id}
                  className="border-b border-[#f1f5f9] last:border-b-0 hover:bg-[#fafafa]"
                >
                  <td className="px-5 py-[18px]">
                    <Link
                      href={`/admin/marketplace/users/${x.id}`}
                      className="flex items-center gap-3 font-medium text-ink hover:text-brand"
                    >
                      <Thumb src={x.avatar} alt={x.name} />
                      <span className="whitespace-nowrap">{x.name}</span>
                    </Link>
                  </td>
                  <td className="px-5 py-[18px] text-ink-muted">{x.email}</td>
                  <td className="px-5 py-[18px] whitespace-nowrap text-ink-muted">
                    {x.phone}
                  </td>
                  <td className="px-5 py-[18px] text-ink-muted">
                    {x.subscription}
                  </td>
                  <td className="px-5 py-[18px] text-center">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-3 py-1.5 text-sm leading-4",
                        x.status === "Active"
                          ? "bg-[#ebfbf3] text-[#16a34a]"
                          : "bg-[#f6e9e5] text-[#ba1a1a]",
                      )}
                    >
                      {x.status}
                    </span>
                  </td>
                  <td className="px-5 py-[18px] whitespace-nowrap text-ink-muted">
                    {x.joined}
                  </td>
                  <td className="px-5 py-[18px]">
                    <div className="flex items-center gap-4 font-medium">
                      <button
                        type="button"
                        onClick={() => setViewingId(x.id)}
                        className="text-brand hover:underline"
                      >
                        View
                      </button>
                      {x.status === "Active" ? (
                        <button
                          type="button"
                          onClick={() => setViewingId(x.id)}
                          className="text-[#ba1a1a] hover:underline"
                        >
                          Suspend
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setUserStatus(x.id, "Active");
                            toast.success(`${x.name} has been unsuspended.`);
                          }}
                          className="text-[#157a07] hover:underline"
                        >
                          Unsuspend
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <TablePager {...paged} />
      </section>

      <SuspendUserDialog user={viewing} onClose={() => setViewingId(null)} />
    </div>
  );
}
