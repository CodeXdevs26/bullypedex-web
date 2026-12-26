"use client";

/**
 * Local (in-memory) state for the breeder marketplace dashboard.
 *
 * The provider lives in `app/(view)/marketplace/dashboard/layout.tsx`, so state
 * survives navigation between dashboard pages (e.g. a listing created on
 * /listings/new shows up on /listings). Replace the action bodies with API
 * calls during integration.
 */
import React from "react";
import {
  type ChatMessage,
  CONVERSATIONS,
  type Conversation,
  FAVORITES,
  INQUIRIES,
  type Inquiry,
  type InquiryEvent,
  LISTING_REPORTS,
  type ListingReport,
  MY_LISTINGS,
  type MyListing,
  type SavedListing,
} from "@/lib/mock/marketplace-dashboard";

type Ctx = {
  listings: MyListing[];
  addListing: (l: MyListing) => void;
  updateListing: (id: string, patch: Partial<MyListing>) => void;
  removeListing: (id: string) => void;

  inquiries: Inquiry[];
  respondToInquiry: (
    id: string,
    action: "accept" | "reject" | "counter",
    amount?: number,
    note?: string,
  ) => void;
  reopenInquiry: (id: string) => void;

  conversations: Conversation[];
  sendMessage: (conversationId: string, text: string) => void;
  markRead: (conversationId: string) => void;
  /** Find the conversation with this contact, or start an empty one; returns its id. */
  startConversation: (contact: {
    name: string;
    avatar?: string;
    initials: string;
    location: string;
    context: string;
  }) => string;

  favorites: SavedListing[];
  removeFavorite: (id: string) => void;
  restoreFavorite: (item: SavedListing, index: number) => void;

  reports: ListingReport[];
  respondToReport: (id: string, response: string, fileName?: string) => void;
};

const DashboardContext = React.createContext<Ctx | null>(null);

const nowLabel = () =>
  new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
const money = (n: number) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [listings, setListings] = React.useState<MyListing[]>(MY_LISTINGS);
  const [inquiries, setInquiries] = React.useState<Inquiry[]>(INQUIRIES);
  const [conversations, setConversations] =
    React.useState<Conversation[]>(CONVERSATIONS);
  const [favorites, setFavorites] = React.useState<SavedListing[]>(FAVORITES);
  const [reports, setReports] =
    React.useState<ListingReport[]>(LISTING_REPORTS);

  const value = React.useMemo<Ctx>(
    () => ({
      listings,
      addListing: (l) => setListings((prev) => [l, ...prev]),
      updateListing: (id, patch) =>
        setListings((prev) =>
          prev.map((l) => (l.id === id ? { ...l, ...patch } : l)),
        ),
      removeListing: (id) =>
        setListings((prev) => prev.filter((l) => l.id !== id)),

      inquiries,
      respondToInquiry: (id, action, amount, note) =>
        setInquiries((prev) =>
          prev.map((q) => {
            if (q.id !== id) return q;
            const date = `Today • ${nowLabel()}`;
            const theirCounter =
              q.status === "Counter Offered" && q.counterBy === "them";
            const current = theirCounter && q.counter ? q.counter : q.offer;
            if (action === "accept") {
              const ev: InquiryEvent = {
                title: "Offer Accepted",
                date,
                body: `You accepted the offer at ${money(current)}.`,
                tone: "success",
              };
              return {
                ...q,
                status: "Accepted",
                agreedPrice: current,
                time: "Accepted just now",
                history: [...q.history, ev],
              };
            }
            if (action === "reject") {
              const ev: InquiryEvent = {
                title: "Offer Declined / Inquiry Closed",
                date,
                body: note || "You declined the offer and closed this inquiry.",
                tone: "danger",
              };
              return {
                ...q,
                status: "Rejected",
                time: "Closed just now",
                history: [...q.history, ev],
              };
            }
            const value = amount ?? q.offer;
            const ev: InquiryEvent = {
              title: "Counter-Offer Sent",
              date,
              body: `You proposed ${money(value)}${note ? ` — ${note}` : "."}`,
              tone: "brand",
            };
            return {
              ...q,
              status: "Counter Offered",
              counter: value,
              counterBy: "me",
              time: `Awaiting ${q.counterparty}'s response (Expires in 48h)`,
              history: [...q.history, ev],
            };
          }),
        ),
      reopenInquiry: (id) =>
        setInquiries((prev) =>
          prev.map((q) =>
            q.id === id
              ? {
                  ...q,
                  status: "Pending",
                  time: "Re-opened just now",
                  history: [
                    ...q.history,
                    {
                      title: "Inquiry Re-opened",
                      date: `Today • ${nowLabel()}`,
                      body: "The inquiry was re-opened for negotiation.",
                      tone: "neutral",
                    },
                  ],
                }
              : q,
          ),
        ),

      conversations,
      sendMessage: (conversationId, text) =>
        setConversations((prev) =>
          prev.map((c) => {
            if (c.id !== conversationId) return c;
            const msg: ChatMessage = {
              id: `m${c.messages.length + 1}-${Date.now()}`,
              from: "me",
              text,
              time: nowLabel(),
            };
            return { ...c, messages: [...c.messages, msg], lastTime: msg.time };
          }),
        ),
      startConversation: (contact) => {
        const existing = conversations.find((c) => c.name === contact.name);
        if (existing) return existing.id;
        const id = `c-${contact.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        setConversations((prev) =>
          prev.some((c) => c.id === id)
            ? prev
            : [
                {
                  id,
                  ...contact,
                  online: true,
                  replies: "Typically replies in 1h",
                  lastTime: nowLabel(),
                  unread: 0,
                  messages: [],
                },
                ...prev,
              ],
        );
        return id;
      },
      markRead: (conversationId) =>
        setConversations((prev) =>
          prev.map((c) =>
            c.id === conversationId && c.unread ? { ...c, unread: 0 } : c,
          ),
        ),

      favorites,
      removeFavorite: (id) =>
        setFavorites((prev) => prev.filter((f) => f.id !== id)),
      restoreFavorite: (item, index) =>
        setFavorites((prev) => {
          if (prev.some((f) => f.id === item.id)) return prev;
          const next = [...prev];
          next.splice(index, 0, item);
          return next;
        }),

      reports,
      respondToReport: (id, response, fileName) =>
        setReports((prev) =>
          prev.map((r) =>
            r.id === id
              ? {
                  ...r,
                  status: "Under Investigation",
                  response,
                  responseFile: fileName
                    ? {
                        name: fileName,
                        issuer: "Uploaded by you",
                        meta: "Pending admin verification",
                      }
                    : r.responseFile,
                  timeline: [
                    ...r.timeline,
                    {
                      label: "You responded with proof",
                      date: `Today, ${nowLabel()}`,
                    },
                    {
                      label: "Admin investigation started",
                      date: `Today, ${nowLabel()}`,
                    },
                  ],
                }
              : r,
          ),
        ),
    }),
    [listings, inquiries, conversations, favorites, reports],
  );

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = React.useContext(DashboardContext);
  if (!ctx)
    throw new Error("useDashboard must be used inside <DashboardProvider>");
  return ctx;
}
