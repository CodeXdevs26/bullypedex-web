"use client";

import {
  ArrowLeftIcon,
  ChevronRightIcon,
  FileTextIcon,
  ShieldCheckIcon,
} from "lucide-react";
import React from "react";
import {
  LEGAL_DOCS,
  LEGAL_PARAGRAPHS,
  type LegalDocId,
} from "@/lib/mock/account";
import { AccountHeading } from "./account-shell";

/** Terms condition & Privacy Policy list (Figma 44403:6724) and document view (44403:6875). */
export function LegalDocs() {
  const [open, setOpen] = React.useState<LegalDocId | null>(null);
  const doc = LEGAL_DOCS.find((d) => d.id === open);

  if (doc) {
    return (
      <div>
        <div className="border-b border-[#f3f4f6] pb-6 sm:px-6 sm:pt-0">
          <button
            type="button"
            onClick={() => setOpen(null)}
            className="flex items-center gap-2 text-sm leading-5 font-medium text-brand hover:underline"
          >
            <ArrowLeftIcon className="size-3.5" />
            Back to Terms condition and privacy policy
          </button>
        </div>
        <div className="mt-4">
          <AccountHeading>{doc.heading}</AccountHeading>
        </div>
        <div className="mt-7 space-y-4 font-jakarta text-sm leading-[17px] text-[#3d3a4f]">
          {LEGAL_PARAGRAPHS[doc.id].map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <AccountHeading>Terms condition &amp; Privacy Policy</AccountHeading>
      <div className="mt-4 space-y-4">
        {LEGAL_DOCS.map((d) => {
          const Icon = d.id === "terms" ? FileTextIcon : ShieldCheckIcon;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => setOpen(d.id)}
              className="flex w-full items-center gap-4 rounded-2xl border border-[#f2ece4] bg-white p-4 text-left shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:border-brand"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#dcc1fc]/25 text-brand">
                <Icon className="size-6" strokeWidth={1.7} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] leading-[20.6px] font-bold text-ink">
                  {d.title}
                </span>
                <span className="mt-0.5 block max-w-[240px] text-[12.5px] leading-[18.8px] text-ink-muted">
                  {d.description}
                </span>
              </span>
              <ChevronRightIcon className="size-4 shrink-0 text-ink-muted" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
