"use client";

import {
  ArrowLeft,
  BadgeCheck,
  CheckCheck,
  Download,
  FileText,
  ImageIcon,
  MoreVertical,
  Paperclip,
  Phone,
  SendHorizontal,
  ShieldCheck,
  Smile,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { findSeller } from "@/lib/mock/marketplace";
import type {
  ChatAttachment,
  Conversation,
} from "@/lib/mock/marketplace-dashboard";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { useDashboard } from "./store";
import { Avatar, DCard, EmptyState, PageHeader, SearchField } from "./ui";

function OnlineAvatar({ c, size }: { c: Conversation; size: number }) {
  return (
    <span className="relative inline-flex shrink-0">
      <Avatar
        src={c.avatar}
        initials={c.initials}
        size={size}
        className={c.avatar ? "" : "bg-[#e6e8ea]"}
      />
      {c.online ? (
        <span className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-white bg-[#006e4b]" />
      ) : null}
    </span>
  );
}

function ConversationRow({
  c,
  onOpen,
}: {
  c: Conversation;
  onOpen: () => void;
}) {
  const last = c.messages[c.messages.length - 1];
  const unread = c.unread > 0;
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex w-full items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-brand/30 hover:bg-lavender-soft"
    >
      <OnlineAvatar c={c} size={48} />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="text-base leading-6 font-semibold text-[#191c1e]">
              {c.name}
            </span>
            <span className="rounded bg-[#eceef0] px-2 text-[11px] leading-[18px] font-medium text-ink-muted">
              {c.context}
            </span>
          </div>
          <span
            className={cn(
              "shrink-0 text-[13px]",
              unread ? "font-semibold text-brand" : "text-ink-muted",
            )}
          >
            {c.lastTime}
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between gap-3">
          <p
            className={cn(
              "truncate text-sm leading-5",
              unread ? "font-medium text-[#191c1e]" : "text-ink-muted",
            )}
          >
            {last
              ? `${last.from === "me" ? "You: " : ""}“${last.text}”`
              : "No messages yet — say hello."}
          </p>
          {c.unread > 1 ? (
            <span className="inline-flex h-5 min-w-[23px] shrink-0 items-center justify-center rounded-full bg-brand px-1.5 text-[11px] font-bold text-white">
              {c.unread}
            </span>
          ) : unread ? (
            <span className="size-2.5 shrink-0 rounded-full bg-brand" />
          ) : null}
        </div>
      </div>
    </button>
  );
}

function AttachmentCard({ a }: { a: ChatAttachment }) {
  return (
    <div className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:w-[266px]">
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-lg",
          a.kind === "pdf"
            ? "bg-[#ffdad6] text-[#ba1a1a]"
            : "bg-[#dae2fd] text-brand",
        )}
      >
        <FileText className="size-[17px]" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-semibold text-[#191c1e]">
          {a.name}
        </p>
        <p className="flex items-center gap-1 text-xs text-ink-muted">
          {a.meta}
          {a.verified ? (
            <>
              <span>•</span>
              <span className="inline-flex items-center gap-0.5 font-medium text-[#005338]">
                <ShieldCheck className="size-3" />
                Verified
              </span>
            </>
          ) : null}
        </p>
      </div>
      <button
        type="button"
        onClick={() => toast.success(`Downloading ${a.name}`)}
        aria-label={`Download ${a.name}`}
        className="text-[#464555] hover:text-brand"
      >
        <Download className="size-3.5" />
      </button>
    </div>
  );
}

function Thread({ c, onBack }: { c: Conversation; onBack: () => void }) {
  const { sendMessage } = useDashboard();
  const { user } = useSession();
  const [draft, setDraft] = React.useState("");
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const count = c.messages.length;

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll whenever a message is added
  React.useEffect(() => {
    bodyRef.current?.scrollTo({
      top: bodyRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [count]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    sendMessage(c.id, text);
    setDraft("");
  };

  return (
    <DCard className="flex h-[calc(100vh-160px)] min-h-[560px] flex-col overflow-hidden lg:h-[868px]">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to conversations"
            className="flex size-[29px] shrink-0 items-center justify-center rounded-full bg-[#f2f4f6] text-[#464555] hover:text-brand"
          >
            <ArrowLeft className="size-[13px]" />
          </button>
          <OnlineAvatar c={c} size={44} />
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 truncate text-base font-semibold text-[#191c1e]">
              {c.name}
              <BadgeCheck className="size-4 shrink-0 text-brand" />
            </p>
            <p className="truncate text-xs text-ink-muted">
              {c.location} • <span className="text-[#005338]">{c.replies}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Audio call"
            onClick={() => toast("Calls are a planned feature")}
            className="flex size-9 items-center justify-center rounded-full text-[#464555] hover:bg-slate-100"
          >
            <Phone className="size-[15px]" />
          </button>
          <button
            type="button"
            aria-label="Conversation options"
            onClick={() => toast("More options coming soon")}
            className="flex size-9 items-center justify-center rounded-full text-[#464555] hover:bg-slate-100"
          >
            <MoreVertical className="size-4" />
          </button>
        </div>
      </div>

      <div
        ref={bodyRef}
        className="flex-1 space-y-6 overflow-y-auto bg-[#f7f9fb] px-4 py-6 sm:px-6"
      >
        <div className="flex justify-center">
          <span className="rounded-full bg-[#eceef0] px-3.5 py-1 text-[11px] font-semibold tracking-wide text-ink-muted shadow-sm">
            TODAY
          </span>
        </div>
        {c.messages.map((m) =>
          m.from === "them" ? (
            <div key={m.id} className="flex max-w-[576px] gap-2">
              <Avatar
                src={c.avatar}
                initials={c.initials}
                size={32}
                className="mt-5"
              />
              <div className="min-w-0 space-y-1">
                <p className="text-[11px] font-semibold text-[#191c1e]">
                  {c.name}
                </p>
                <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-3.5 text-sm leading-[23px] text-[#191c1e] shadow-sm">
                  {m.text}
                </div>
                {m.attachments?.length ? (
                  <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                    {m.attachments.map((a) => (
                      <AttachmentCard key={a.name} a={a} />
                    ))}
                  </div>
                ) : null}
                <p className="text-[11px] text-ink-muted">{m.time}</p>
              </div>
            </div>
          ) : (
            <div
              key={m.id}
              className="ml-auto flex max-w-[576px] flex-col items-end space-y-1"
            >
              <p className="text-[11px] font-semibold text-brand">
                {user?.name ?? "You"} (You)
              </p>
              <div className="rounded-2xl rounded-tr-sm bg-brand px-4 py-3.5 text-sm leading-[23px] whitespace-pre-wrap text-white shadow-sm">
                {m.text}
              </div>
              <p className="flex items-center gap-1 text-[11px] text-ink-muted">
                {m.time}
                <CheckCheck className="size-3.5 text-brand" />
              </p>
            </div>
          ),
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="border-t border-slate-100 bg-white p-4"
      >
        <div className="rounded-xl border border-slate-200 bg-[#f2f4f6] p-2">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            rows={2}
            placeholder={`Type a message to ${c.name}...`}
            aria-label="Message"
            className="w-full resize-none bg-transparent px-2 py-1.5 text-sm text-[#191c1e] outline-none placeholder:text-[#777587]"
          />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-[#464555]">
              {[
                { label: "Attach files", icon: Paperclip },
                { label: "Insert photo", icon: ImageIcon },
                { label: "Insert emoji", icon: Smile },
              ].map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  onClick={() => toast(`${label} is coming soon`)}
                  className="flex size-8 items-center justify-center rounded-lg hover:bg-white hover:text-brand"
                >
                  <Icon className="size-4" />
                </button>
              ))}
            </div>
            <Button
              type="submit"
              disabled={!draft.trim()}
              className="h-[34px] rounded-lg bg-brand px-4 text-[13px] font-semibold hover:bg-brand-hover"
            >
              Send
              <SendHorizontal className="size-3.5" />
            </Button>
          </div>
        </div>
      </form>
    </DCard>
  );
}

export function MessagesView() {
  const { conversations, inquiries, markRead, startConversation } =
    useDashboard();
  const [query, setQuery] = React.useState("");
  const [openId, setOpenId] = React.useState<string | null>(null);
  const open = conversations.find((c) => c.id === openId);

  // "Message" on a marketplace listing links here with ?seller=<id>: open that seller's thread.
  // "Message" / "Quick Chat" on an inquiry links here with ?inquiry=<id>: open that person's thread.
  const params = useSearchParams();
  const sellerId = params.get("seller");
  const inquiryId = params.get("inquiry");
  const handled = React.useRef<string | null>(null);
  React.useEffect(() => {
    if (!inquiryId || handled.current === inquiryId) return;
    const inquiry = inquiries.find((i) => i.id === inquiryId);
    if (!inquiry) return;
    handled.current = inquiryId;
    setOpenId(
      startConversation({
        name: inquiry.counterparty,
        initials: inquiry.counterparty
          .split(/\s+/)
          .map((w) => w[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
        location: inquiry.counterpartyLocation,
        context: `Inquiry · ${inquiry.listingName}`,
      }),
    );
  }, [inquiryId, inquiries, startConversation]);
  React.useEffect(() => {
    if (!sellerId || handled.current === sellerId) return;
    const seller = findSeller(sellerId);
    if (!seller) return;
    handled.current = sellerId;
    setOpenId(
      startConversation({
        name: seller.kennel,
        avatar: seller.avatar,
        initials: seller.initials,
        location: `${seller.city}, ${seller.stateName}`,
        context: "Marketplace inquiry",
      }),
    );
  }, [sellerId, startConversation]);

  if (open) return <Thread c={open} onBack={() => setOpenId(null)} />;

  const q = query.trim().toLowerCase();
  const list = conversations.filter(
    (c) =>
      !q ||
      [c.name, c.context, ...c.messages.map((m) => m.text)].some((v) =>
        v.toLowerCase().includes(q),
      ),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        size="md"
        title="Messages"
        subtitle="Direct conversations with buyers, stud clients, and breeders."
      />
      <SearchField
        value={query}
        onChange={setQuery}
        placeholder="Search conversations"
        className="md:max-w-[448px]"
      />
      {list.length === 0 ? (
        <EmptyState title="No conversations found" />
      ) : (
        <div className="space-y-3">
          {list.map((c) => (
            <ConversationRow
              key={c.id}
              c={c}
              onOpen={() => {
                setOpenId(c.id);
                markRead(c.id);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
