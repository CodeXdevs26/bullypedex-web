"use client";

import Link from "next/link";

import { Panel, StatusPill } from "@/components/admin/ui";
import { formatUSD, TRANSACTIONS } from "@/lib/mock/admin";
import { cn } from "@/lib/utils";

import { MissingRecord } from "./missing-record";
import { useAdminUsers, useRegistrations } from "./store";
import { BackLink, RegistryPill } from "./table-kit";
import { UserIdentity, UserInfoRows, useToggleSuspend } from "./users";

export function UserDetail({ id }: { id: string }) {
  const { list } = useAdminUsers();
  const { list: regs } = useRegistrations();
  const toggle = useToggleSuspend();
  const user = list.find((u) => u.id === id);

  if (!user)
    return (
      <MissingRecord
        what="User"
        back={{ href: "/admin/users", label: "Back to Users" }}
      />
    );

  const userRegs = regs.filter((r) => r.ownerEmail === user.email);
  const payments = TRANSACTIONS.filter(
    (t) => t.customerEmail === user.email,
  ).slice(0, 5);

  return (
    <div className="space-y-6">
      <BackLink href="/admin/users" label="Back to Users" />

      <section className="flex flex-col gap-5 rounded-xl border border-[#eef0f4] bg-white p-6 md:flex-row md:items-center md:justify-between">
        <UserIdentity user={user} size={72} />
        <div className="flex items-center gap-3">
          <RegistryPill status={user.status} />
          <button
            type="button"
            onClick={() => toggle(user)}
            className={cn(
              "h-10 rounded-lg px-5 text-sm font-medium text-white",
              user.status === "Active"
                ? "bg-[#dc143c] hover:bg-[#c01236]"
                : "bg-[#157a07] hover:bg-[#126606]",
            )}
          >
            {user.status === "Active" ? "Suspend" : "Unsuspend"}
          </button>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <Panel title="User details">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-[#94a3b8] uppercase">Joined</p>
                <p className="font-medium text-ink">{user.joined}</p>
              </div>
              <div>
                <p className="text-xs text-[#94a3b8] uppercase">Kennel</p>
                <p className="font-medium text-ink">{user.kennel ?? "—"}</p>
              </div>
            </div>
            <UserInfoRows user={user} />
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel
            title="Registrations"
            action={
              <span className="text-xs text-ink-muted">
                {userRegs.length} total
              </span>
            }
          >
            {userRegs.length ? (
              <ul className="divide-y divide-[#eef0f4]">
                {userRegs.map((r) => (
                  <li key={r.id}>
                    <Link
                      href={`/admin/registrations/${r.id}`}
                      className="flex items-center justify-between gap-3 py-3 hover:text-brand"
                    >
                      <span>
                        <span className="block text-sm font-medium text-ink">
                          {r.dogName}
                        </span>
                        <span className="text-xs text-ink-muted">
                          {r.type} · {r.submitted}
                        </span>
                      </span>
                      <StatusPill status={r.status} />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ink-muted">No registrations yet.</p>
            )}
          </Panel>
          <Panel title="Recent Payments">
            {payments.length ? (
              <ul className="divide-y divide-[#eef0f4]">
                {payments.map((t) => (
                  <li key={t.id}>
                    <Link
                      href={`/admin/payments/${t.id}`}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <span>
                        <span className="block text-sm font-medium text-brand">
                          #{t.id}
                        </span>
                        <span className="text-xs text-ink-muted">
                          {t.type} · {t.date}
                        </span>
                      </span>
                      <span className="text-sm font-semibold text-ink">
                        {formatUSD(t.amount)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ink-muted">No payments yet.</p>
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}
