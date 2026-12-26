"use client";

import { CheckIcon, XIcon } from "lucide-react";
import Image from "next/image";
import React from "react";
import {
  FaFacebook,
  FaFacebookMessenger,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa6";
import { toast } from "sonner";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { EventItem } from "@/lib/mock/events";
import { DimDialogContent } from "./dim-dialog";
import { useIsDesktop } from "./events-store";

function GmailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="52 42 88 66" className={className} aria-hidden="true">
      <path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
      <path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
      <path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" />
      <path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" />
      <path
        fill="#c5221f"
        d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"
      />
    </svg>
  );
}

type Channel = {
  name: string;
  icon: React.ReactNode;
  href?: (url: string, text: string) => string;
};

const BADGE = "grid size-[46px] place-items-center rounded-full";

/** Facebook, Messenger, Instagram, WhatsApp, Gmail — as in Figma 44403:24652. */
const CHANNELS: Channel[] = [
  {
    name: "Facebook",
    icon: <FaFacebook className="size-[46px] text-[#1877f2]" />,
    href: (u) => `https://www.facebook.com/sharer/sharer.php?u=${u}`,
  },
  {
    name: "Messenger",
    icon: <FaFacebookMessenger className="size-[44px] text-[#3b9cf5]" />,
    href: (u) =>
      `https://www.facebook.com/dialog/send?link=${u}&redirect_uri=${u}`,
  },
  {
    name: "Instagram",
    icon: (
      <span
        className={`${BADGE} bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fd5949_45%,#d6249f_60%,#285aeb_90%)]`}
      >
        <FaInstagram className="size-6 text-white" />
      </span>
    ),
  },
  {
    name: "WhatsApp",
    icon: (
      <span className={`${BADGE} bg-[#4caf50]`}>
        <FaWhatsapp className="size-7 text-white" />
      </span>
    ),
    href: (u, t) => `https://wa.me/?text=${t}%20${u}`,
  },
  {
    name: "Gmail",
    icon: (
      <span className={BADGE}>
        <GmailIcon className="h-[17px] w-[23px]" />
      </span>
    ),
    href: (u, t) =>
      `https://mail.google.com/mail/?view=cm&fs=1&su=${t}&body=${u}`,
  },
];

/** "Share Event" modal (Figma 44403:24652 / 46650:1661 / 46650:1783). */
export function ShareEventDialog({
  event,
  open,
  onOpenChange,
}: {
  event: EventItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const url = event.shareUrl;
  const [copied, setCopied] = React.useState(false);
  const isDesktop = useIsDesktop();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Event link copied to clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy the link. Please copy it manually.");
    }
  };

  const shareTo = (c: Channel) => {
    if (!c.href) {
      void copy();
      toast(`Paste the link in ${c.name} to share it`);
      return;
    }
    window.open(
      c.href(encodeURIComponent(url), encodeURIComponent(event.title)),
      "_blank",
      "noopener,noreferrer",
    );
  };

  if (!isDesktop)
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DimDialogContent className="max-w-[586px] rounded-[20px] border border-[#d6d8e1] p-6 shadow-[0_16px_32px_rgba(0,0,0,0.17)]">
          <DialogTitle className="text-2xl font-bold text-ink">
            Share Event
          </DialogTitle>
          <span className="mt-[19px] flex h-7 w-[200px] items-center rounded-lg bg-lavender px-2.5 text-[11px] font-bold text-brand">
            DEMO · NOT PUBLISHED
          </span>
          <DialogDescription className="mt-6 text-[15px] leading-[18px] text-[#646474]">
            This event is an illustrative marketing preview. Sharing is not
            available until its organizer information is verified and the
            promotion is published.
          </DialogDescription>
          <p className="mt-[42px] flex min-h-8 items-center rounded-lg bg-lavender px-2.5 py-1.5 text-xs font-medium break-all text-brand">
            {url.replace(/^https?:\/\//, "")}&nbsp;&nbsp;(preview only)
          </p>
          <div className="mt-3.5 flex justify-end">
            <DialogClose className="flex h-9 w-[108px] items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover">
              Close
            </DialogClose>
          </div>
        </DimDialogContent>
      </Dialog>
    );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DimDialogContent className="max-w-[600px] rounded-[18px] border border-[#d6dae3] px-5 pt-6 pb-5 font-jakarta shadow-[0_16px_32px_rgba(0,0,0,0.17)] sm:px-8">
        <div className="flex items-center justify-between gap-4 border-b border-[#d6dae3] pb-[13px]">
          <DialogTitle className="text-[23px] font-bold text-[#101828]">
            Share Event
          </DialogTitle>
          <DialogClose className="-mr-2 grid size-10 place-items-center rounded-xl bg-[#f6f4fb] text-[#4b5563] hover:bg-lavender">
            <XIcon className="size-[18px]" strokeWidth={2.2} />
            <span className="sr-only">Close</span>
          </DialogClose>
        </div>
        <DialogDescription className="sr-only">
          Share {event.title} with your network
        </DialogDescription>

        <div className="mt-[15px] flex gap-3 rounded-[13px] border border-[#d6dae3] p-[13px] sm:px-[15px]">
          <div className="relative h-[72px] w-[96px] shrink-0 overflow-hidden rounded-[10px] sm:h-[94px] sm:w-32">
            <Image
              src={event.image}
              alt=""
              fill
              sizes="128px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 pt-0.5 sm:pl-0.5">
            <p className="text-[17px] font-bold text-[#101828]">
              {event.title}
            </p>
            <p className="mt-1.5 text-[12.4px] font-medium text-[#6c7282]">
              Promoted on Bully Pedex · Independent organizer
            </p>
            <span className="mt-2.5 inline-block w-[164px] rounded-lg bg-[#f5efff] px-2 py-[5px] text-[10.7px] font-bold text-brand">
              DEMO · NOT PUBLISHED
            </span>
          </div>
        </div>

        <p className="mt-[14px] text-[15px] font-semibold text-[#101828]">
          Share this event via
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-6">
          {CHANNELS.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => shareTo(c)}
              aria-label={`Share on ${c.name}`}
              className="grid size-[46px] place-items-center rounded-full transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none"
            >
              {c.icon}
            </button>
          ))}
        </div>

        <p className="mt-5 text-[13.6px] font-semibold text-[#6c7282]">
          Event-specific link · illustrative preview
        </p>
        <div className="mt-2 flex items-center gap-3 rounded-[11px] border border-[#d6dae3] py-2.5 pr-3 pl-[13px]">
          <span className="min-w-0 flex-1 truncate text-[12.6px] font-medium text-[#6c7282]">
            {url}
          </span>
          <button
            type="button"
            onClick={copy}
            className="flex h-[33px] w-[79px] shrink-0 items-center justify-center gap-1 rounded-lg border border-[#d6dae3] bg-[#f6f4fb] text-[12.4px] font-bold text-[#6c7282] transition-colors hover:bg-lavender hover:text-brand"
          >
            {copied ? (
              <>
                <CheckIcon className="size-3.5" /> Copied
              </>
            ) : (
              "Copy"
            )}
          </button>
        </div>
        <p className="mt-4 rounded-[10px] bg-[#f5efff] px-3 py-2.5 text-xs font-medium text-brand">
          Preview link only. Enable sharing and copying after event publication.
        </p>
      </DimDialogContent>
    </Dialog>
  );
}
