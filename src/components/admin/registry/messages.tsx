"use client";

import {
  CheckCircle2Icon,
  ClockIcon,
  InboxIcon,
  SendIcon,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

import { AdminPageHeader, DataTable, Tr } from "@/components/admin/ui";
import { cn } from "@/lib/utils";

import { MissingRecord } from "./missing-record";
import { useSupportMessages } from "./store";
import {
  BackLink,
  EmptyRow,
  FilterSelect,
  ListTh,
  RegistryPill,
  SearchField,
  TableCard,
  TablePager,
  usePaged,
} from "./table-kit";

/** Figma "Support Messages" (44554:62581). */
export function MessagesTable() {
  const { list } = useSupportMessages();
  const [status, setStatus] = React.useState("all");
  const [q, setQ] = React.useState("");

  const s = q.trim().toLowerCase();
  const filtered = list.filter(
    (m) =>
      (status === "all" || m.status === status) &&
      (!s ||
        [m.name, m.email, m.message].some((v) => v.toLowerCase().includes(s))),
  );
  const paged = usePaged(filtered);
  const open = list.filter((m) => m.status === "Open").length;

  const stats = [
    {
      label: "Total Messages",
      value: list.length,
      icon: InboxIcon,
      tone: "bg-[#eceef0] text-ink-muted",
    },
    {
      label: "Pending / Open",
      value: open,
      icon: ClockIcon,
      tone: "bg-[#f59e0b]/15 text-[#d97706]",
    },
    {
      label: "Resolved",
      value: list.length - open,
      icon: CheckCircle2Icon,
      tone: "bg-[#10b981]/15 text-[#059669]",
    },
  ];

  return (
    <div className="-mt-1">
      <AdminPageHeader
        size="md"
        title="Support Messages"
        description="Review customer support inquiries, breeding requests, and help desk tickets."
      />

      <div className="-mt-2 mb-5 grid gap-4 md:grid-cols-3">
        {stats.map((c) => (
          <div
            key={c.label}
            className="rounded-xl border border-[#eef0f4] bg-white px-3.5 pt-3.5 pb-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-[13px] text-ink-muted">{c.label}</p>
              <span
                className={cn(
                  "grid size-8 place-items-center rounded-lg",
                  c.tone,
                )}
              >
                <c.icon className="size-4" />
              </span>
            </div>
            <p className="mt-2 text-[28px] leading-9 font-bold text-ink">
              {c.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <FilterSelect
          value={status}
          onChange={setStatus}
          options={["Open", "Resolved"]}
        />
        <SearchField
          value={q}
          onChange={setQ}
          placeholder="Search Message..."
        />
      </div>

      <TableCard>
        <DataTable className="[&_table]:min-w-[860px]">
          <thead className="bg-[#f8fafc]">
            <tr className="border-b border-[#eef0f4]">
              <ListTh className="text-left">User</ListTh>
              <ListTh>Message</ListTh>
              <ListTh>Submitted</ListTh>
              <ListTh>Status</ListTh>
              <ListTh>Actions</ListTh>
            </tr>
          </thead>
          <tbody>
            {paged.pageItems.map((m) => (
              <Tr key={m.id}>
                <td className="px-5 py-3.5">
                  <Link
                    href={`/admin/messages/${m.id}`}
                    className="group block"
                  >
                    <span className="block text-base font-medium text-ink group-hover:text-brand">
                      {m.name}
                    </span>
                    <span className="block text-xs text-ink-muted">
                      {m.email}
                    </span>
                  </Link>
                </td>
                <td className="max-w-[200px] px-5 py-3.5 text-center">
                  <span className="block truncate text-sm font-medium text-ink">
                    &ldquo;{m.message}&rdquo;
                  </span>
                </td>
                <td className="px-5 py-3.5 text-center whitespace-nowrap">
                  <span className="block text-[13px] text-ink">{m.date}</span>
                  <span className="block text-xs text-ink-muted">{m.time}</span>
                </td>
                <td className="px-5 py-3.5 text-center">
                  <RegistryPill square status={m.status} />
                </td>
                <td className="px-5 py-3.5 text-center">
                  <Link
                    href={`/admin/messages/${m.id}`}
                    className="text-[13px] font-medium whitespace-nowrap text-brand hover:underline"
                  >
                    {m.status === "Open" ? "View & Resolve" : "View Details"}
                  </Link>
                </td>
              </Tr>
            ))}
            {paged.pageItems.length === 0 ? <EmptyRow colSpan={5} /> : null}
          </tbody>
        </DataTable>
        <TablePager {...paged} />
      </TableCard>
    </div>
  );
}

/** Figma support message detail (44554:64700) + a reply thread. */
export function MessageDetail({ id }: { id: string }) {
  const { list, update } = useSupportMessages();
  const msg = list.find((m) => m.id === id);
  if (!msg)
    return (
      <MissingRecord
        what="Message"
        back={{ href: "/admin/messages", label: "Back to Support message" }}
      />
    );

  const resolved = msg.status === "Resolved";

  return (
    <div>
      <BackLink href="/admin/messages" label="Back to Support message" />

      <section className="mt-[30px] bg-[#f2f4f6]/60 p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-1 items-center gap-2.5 rounded-lg bg-[#f2f4f6] px-2.5 py-2">
            <span className="grid size-[30px] place-items-center rounded bg-lavender text-brand">
              <UserIcon className="size-4" />
            </span>
            <div>
              <p className="text-[10px] font-semibold tracking-wider text-ink-muted">
                SENDER
              </p>
              <p className="text-base leading-5 font-medium text-ink">
                {msg.name}
              </p>
              <p className="text-xs text-ink-muted">{msg.email}</p>
            </div>
          </div>
          <p className="text-xs font-medium text-ink-muted">
            {msg.date} · {msg.time}
          </p>
        </div>
      </section>

      <div className="mt-6 rounded-md border border-[#e5e7eb] bg-[#f2f4f6]/60 px-3.5 pt-4 pb-3.5">
        <p className="text-sm text-ink-muted italic">Original Inquiry Text:</p>
        <p className="mt-2 max-w-[500px] text-base leading-[23px] text-ink">
          &ldquo;{msg.message}&rdquo;
        </p>
      </div>

      {msg.replies.length ? (
        <ul className="mt-6 space-y-3">
          {msg.replies.map((r) => (
            <li
              key={`${r.time}-${r.text}`}
              className={cn(
                "max-w-[80%] rounded-xl px-4 py-3 text-sm",
                r.from === "admin"
                  ? "ml-auto bg-brand text-white"
                  : "bg-[#f2f4f6] text-ink",
              )}
            >
              <p>{r.text}</p>
              <p
                className={cn(
                  "mt-1 text-[11px]",
                  r.from === "admin" ? "text-white/70" : "text-ink-muted",
                )}
              >
                {r.from === "admin" ? "You" : msg.name} · {r.time}
              </p>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={() => {
            update(msg.id, { status: resolved ? "Open" : "Resolved" });
            toast.success(
              resolved ? "Message reopened" : "Message marked as resolved",
            );
          }}
          className="h-11 min-w-[173px] rounded-sm bg-brand px-5 text-base font-medium text-white hover:bg-brand-hover"
        >
          {resolved ? "Reopen" : "Mark as Resolved"}
        </button>
      </div>
    </div>
  );
}
