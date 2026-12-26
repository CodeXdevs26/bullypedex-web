"use client";

import {
  AlertTriangleIcon,
  ArrowRightIcon,
  BanIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleCheckIcon,
  FlagIcon,
  HourglassIcon,
  LinkIcon,
  LockIcon,
  PawPrintIcon,
  ShieldCheckIcon,
  TriangleAlertIcon,
  Unlink2Icon,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

import { findMpUser } from "@/lib/mock/admin-marketplace";
import { formatMoney } from "@/lib/mock/core";
import { cn } from "@/lib/utils";

import { initials, SearchField } from "./kit";
import {
  type ModerationState,
  moderateThread,
  setUserStatus,
  type ThreadWithState,
  useMpThreads,
} from "./store";

type Filter = "all" | "flagged" | "premium";

const isFlagged = (t: ThreadWithState) =>
  t.flag === "External Link Detected" && t.moderation === "open";

type Chip = { label: string; cls: string; icon: typeof CheckIcon };

function flagChip(t: ThreadWithState): Chip {
  if (t.moderation === "dismissed")
    return {
      label: "Clean • Flag Dismissed",
      cls: "bg-[#eceef0] text-ink-muted",
      icon: ShieldCheckIcon,
    };
  if (t.moderation === "warned")
    return {
      label: "Warning Sent",
      cls: "bg-[#fef3c7] text-[#78350f]",
      icon: AlertTriangleIcon,
    };
  if (t.moderation === "blocked")
    return {
      label: "Seller Suspended",
      cls: "bg-[#93000a] text-white",
      icon: BanIcon,
    };
  switch (t.flag) {
    case "External Link Detected":
      return {
        label: t.flag,
        cls: "bg-[#ffdad6] text-[#93000a]",
        icon: TriangleAlertIcon,
      };
    case "Under Review":
      return {
        label: t.flag,
        cls: "bg-[#fef3c7] text-[#78350f]",
        icon: HourglassIcon,
      };
    case "Clean • Verified Premium":
      return {
        label: t.flag,
        cls: "bg-[#eceef0] text-ink-muted",
        icon: CircleCheckIcon,
      };
    default:
      return {
        label: t.flag,
        cls: "bg-[#eceef0] text-ink-muted",
        icon: CheckIcon,
      };
  }
}

/**
 * Messages & Link Moderation (44556:73607). `selectedId` comes from `/admin/marketplace/messages/[id]`;
 * on the index route the first thread is shown on desktop and only the list on mobile.
 */
export function MessagesModeration({ selectedId }: { selectedId?: string }) {
  const threads = useMpThreads();
  const [filter, setFilter] = React.useState<Filter>("all");
  const [query, setQuery] = React.useState("");

  const q = query.trim().toLowerCase();
  const visible = threads.filter((t) => {
    if (filter === "flagged" && !isFlagged(t)) return false;
    if (filter === "premium" && t.sellerPlan !== "PREMIUM") return false;
    if (!q) return true;
    const seller = findMpUser(t.sellerId)?.name ?? "";
    const hay = `${seller} ${t.buyer} ${t.listing} ${t.listingSub} ${t.messages.map((m) => `${m.text} ${m.link ?? ""}`).join(" ")}`;
    return hay.toLowerCase().includes(q);
  });
  const active =
    threads.find((t) => t.id === selectedId) ??
    (selectedId ? undefined : threads[0]);
  const flaggedCount = threads.filter(isFlagged).length;

  return (
    <div className="mx-auto max-w-[1121px]">
      {selectedId ? (
        <Link
          href="/admin/marketplace/messages"
          className="mb-3 inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink lg:hidden"
        >
          <ChevronLeftIcon className="size-4" /> All conversations
        </Link>
      ) : null}
      <h1 className="text-2xl font-bold text-ink">
        Messages & Link Moderation
      </h1>

      <div className="mt-4 grid gap-4 lg:grid-cols-[384px_minmax(0,1fr)]">
        <aside
          className={cn(
            "self-start rounded-xl bg-white p-4 shadow-xs",
            selectedId && "hidden lg:block",
          )}
        >
          <SearchField
            tone="muted"
            value={query}
            onChange={setQuery}
            placeholder="Search by user, dog, keyword, or link..."
            className="h-[34px]"
          />
          <div className="mt-4 flex flex-wrap gap-2">
            <FilterBtn
              active={filter === "all"}
              onClick={() => setFilter("all")}
            >
              All Messages
            </FilterBtn>
            <FilterBtn
              active={filter === "flagged"}
              onClick={() => setFilter("flagged")}
              danger
            >
              Flagged Links ({flaggedCount})
            </FilterBtn>
            <FilterBtn
              active={filter === "premium"}
              onClick={() => setFilter("premium")}
            >
              Premium Chats
            </FilterBtn>
          </div>
          <ul className="mt-4 space-y-1">
            {visible.length === 0 ? (
              <li className="py-10 text-center text-sm text-ink-muted">
                No conversations found.
              </li>
            ) : null}
            {visible.map((t) => {
              const seller = findMpUser(t.sellerId);
              const chip = flagChip(t);
              const selected = active?.id === t.id;
              return (
                <li key={t.id}>
                  <Link
                    href={`/admin/marketplace/messages/${t.id}`}
                    aria-current={selected ? "true" : undefined}
                    className={cn(
                      "relative block overflow-hidden px-4 py-4 transition-colors",
                      selected
                        ? "rounded-xl bg-[#f3f0ff]"
                        : "border-b border-[#f1f5f9] hover:bg-[#fafafa]",
                    )}
                  >
                    {selected ? (
                      <span className="absolute inset-y-0 left-0 w-1.5 bg-brand" />
                    ) : null}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-semibold text-ink">
                          {seller?.name}
                        </span>
                        <span
                          className={cn(
                            "rounded px-1.5 py-0.5 text-[10px] font-semibold",
                            t.sellerPlan === "PREMIUM"
                              ? "bg-brand text-white"
                              : "bg-[#e6e8ea] text-ink-muted",
                          )}
                        >
                          {t.sellerPlan}
                        </span>
                      </div>
                      <span className="shrink-0 text-[11px] text-ink-muted">
                        {t.time}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#777587]">
                      {t.recipientPrefix}:{" "}
                      <span className="text-ink">{t.buyer}</span>
                    </p>
                    <p
                      className={cn(
                        "mt-1 flex items-center gap-1.5 text-xs",
                        selected ? "font-medium text-ink" : "text-ink-muted",
                      )}
                    >
                      <PawPrintIcon
                        className={cn(
                          "size-3.5 fill-current",
                          selected ? "text-brand" : "text-ink-muted",
                        )}
                      />
                      {t.listing}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                          chip.cls,
                        )}
                      >
                        <chip.icon className="size-3" />
                        {chip.label}
                      </span>
                      <ChevronRightIcon
                        className={cn(
                          "size-4",
                          selected ? "text-brand" : "text-ink-muted",
                        )}
                      />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>

        <div className={cn(!selectedId && "hidden lg:block")}>
          {active ? (
            <ThreadPane t={active} />
          ) : (
            <div className="rounded-xl bg-white p-10 text-center text-sm text-ink-muted">
              Conversation not found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterBtn({
  active,
  danger,
  onClick,
  children,
}: {
  active: boolean;
  danger?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-6 rounded-md px-2.5 text-[11px] font-semibold transition-colors",
        danger ? "bg-[#ffdad6] text-[#93000a]" : "bg-[#f2f4f6] text-ink-muted",
        active &&
          (danger
            ? "ring-1 ring-[#93000a]/50"
            : "text-ink ring-1 ring-[#c7c4d8]"),
      )}
    >
      {children}
    </button>
  );
}

function ThreadPane({ t }: { t: ThreadWithState }) {
  const seller = findMpUser(t.sellerId);
  const sellerName = seller?.name ?? "Seller";
  const flagged = isFlagged(t);
  const status: Chip = flagged
    ? {
        label: "Flagged for Admin Review",
        cls: "bg-[#ffdad6] text-[#93000a]",
        icon: FlagIcon,
      }
    : t.moderation === "open"
      ? {
          label: "No Action Required",
          cls: "bg-[#dcfce7] text-[#15803d]",
          icon: CircleCheckIcon,
        }
      : flagChip(t);
  const suspended =
    t.moderation === "blocked" || seller?.status === "Suspended";

  const act = (m: ModerationState, message: string) => {
    const prev = t.moderation;
    moderateThread(t.id, m);
    if (m === "blocked" && seller) setUserStatus(seller.id, "Suspended");
    toast.success(message, {
      action: {
        label: "Undo",
        onClick: () => {
          moderateThread(t.id, prev);
          if (m === "blocked" && seller) setUserStatus(seller.id, "Active");
        },
      },
    });
  };

  return (
    <div className="space-y-4">
      <section className="rounded-xl bg-white p-4 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-3">
            <Party
              initials={initials(sellerName)}
              name={sellerName}
              tag={`SELLER (${t.sellerPlan})`}
              sub={`Member since ${seller?.memberSince ?? "—"}`}
              href={
                seller ? `/admin/marketplace/users/${seller.id}` : undefined
              }
            />
            <Party
              initials={initials(t.buyer)}
              name={t.buyer}
              tag={t.buyerLabel}
              sub="Verified Phone & ID"
            />
          </div>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 self-start rounded-md px-3 py-1.5 text-[13px] font-semibold sm:self-center",
              status.cls,
            )}
          >
            <status.icon className="size-3.5" />
            {status.label}
          </span>
        </div>
        <div className="mt-4 rounded-lg bg-[#f2f4f6] p-3">
          <p className="text-[13px] font-semibold text-ink">
            Listing: {t.listing}
          </p>
          <p className="text-xs text-ink-muted">{t.listingSub}</p>
          <p className="mt-2 text-base font-bold text-ink">
            {formatMoney(t.price)}
          </p>
          <p className="text-[11px] font-semibold text-ink-muted">
            Deposit Required: {formatMoney(t.deposit)}
          </p>
        </div>
      </section>

      <section className="rounded-xl bg-white p-4 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold tracking-wide text-ink-muted">
            CHAT TRANSCRIPT • {t.date}
          </p>
          <p className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted">
            <LockIcon className="size-3" /> Encrypted Internal Ledger
          </p>
        </div>
        <div className="mt-5 space-y-6">
          {t.messages.map((m) => {
            const isSeller = m.from === "seller";
            const name = isSeller ? sellerName : t.buyer;
            const linkBlocked = t.moderation !== "dismissed";
            return (
              <div
                key={m.id}
                className={cn("flex gap-3", isSeller && "flex-row-reverse")}
              >
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold",
                    isSeller ? "bg-brand text-white" : "bg-[#e6e8ea] text-ink",
                  )}
                >
                  {initials(name)}
                </span>
                <div
                  className={cn(
                    "max-w-[455px] min-w-0 space-y-1.5",
                    isSeller && "items-end text-right",
                  )}
                >
                  <p
                    className={cn(
                      "flex items-center gap-2 text-[13px] font-semibold text-[#191c1e]",
                      isSeller && "flex-row-reverse",
                    )}
                  >
                    {name}{" "}
                    <span className="text-[11px] font-normal text-[#777587]">
                      {m.time}
                    </span>
                  </p>
                  <div
                    className={cn(
                      "rounded-xl px-3.5 py-3 text-left text-sm leading-6 text-ink",
                      isSeller ? "bg-[#eceef0]" : "bg-[#f2f4f6]",
                    )}
                  >
                    {m.text}
                    {m.link ? (
                      <span
                        className={cn(
                          "mx-0.5 inline-flex items-center gap-1 rounded px-1.5 font-semibold break-all",
                          linkBlocked
                            ? "bg-[#ffdad6] text-[#93000a]"
                            : "font-normal text-brand",
                        )}
                      >
                        {linkBlocked ? (
                          <Unlink2Icon className="size-3 shrink-0" />
                        ) : (
                          <LinkIcon className="size-3 shrink-0" />
                        )}
                        {m.link}
                      </span>
                    ) : null}
                    {m.after}
                  </div>
                  {m.link && t.violation && linkBlocked ? (
                    <div className="rounded-xl bg-[#ffdad6] p-4 text-left text-[#93000a]">
                      <div className="flex gap-2.5">
                        <AlertTriangleIcon className="mt-0.5 size-5 shrink-0" />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-base font-semibold">
                              External Link Detected
                            </span>
                            <span className="rounded-sm bg-[#93000a] px-2 py-0.5 text-[10px] font-semibold text-[#ffdad6]">
                              HIGH RISK
                            </span>
                          </div>
                          <p className="mt-1 text-sm leading-6">
                            {t.violation.summary} (
                            <code className="rounded bg-[#93000a]/10 px-1 font-mono text-xs">
                              {t.violation.link}
                            </code>
                            ).
                          </p>
                          <p className="mt-2 text-xs leading-4">
                            <strong>Policy Rule:</strong> {t.violation.rule}
                          </p>
                          {flagged ? (
                            <button
                              type="button"
                              onClick={() =>
                                act(
                                  "dismissed",
                                  "Flag dismissed. The conversation is marked clean.",
                                )
                              }
                              className="mt-3 text-xs font-semibold underline underline-offset-2 hover:no-underline"
                            >
                              Dismiss flag (link is safe)
                            </button>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
          <Link
            href="/admin/marketplace/messages"
            className="inline-flex h-12 items-center justify-center px-4 text-base font-semibold text-ink-muted hover:text-ink"
          >
            Cancel
          </Link>
          <button
            type="button"
            disabled={suspended}
            onClick={() =>
              act(
                "blocked",
                `${sellerName} has been suspended and the link blocked.`,
              )
            }
            className="h-12 rounded-sm bg-[#ba1a1a] px-6 text-base font-semibold text-white shadow-sm hover:bg-[#a01616] disabled:opacity-50"
          >
            {suspended ? `${sellerName} Suspended` : `Suspend ${sellerName}`}
          </button>
        </div>
      </section>
    </div>
  );
}

function Party({
  initials: ini,
  name,
  tag,
  sub,
  href,
}: {
  initials: string;
  name: string;
  tag: string;
  sub: string;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e6e8ea] text-[13px] font-semibold text-ink">
        {ini}
      </span>
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-base font-semibold text-ink">{name}</span>
          <span className="rounded bg-[#e6e8ea] px-1.5 py-0.5 text-[10px] font-semibold text-ink-muted">
            {tag}
          </span>
          {href ? (
            <Link
              href={href}
              aria-label={`Open ${name}'s profile`}
              className="text-ink-muted hover:text-brand"
            >
              <ArrowRightIcon className="size-4" />
            </Link>
          ) : null}
        </div>
        <p className="text-xs text-ink-muted">{sub}</p>
      </div>
    </div>
  );
}
