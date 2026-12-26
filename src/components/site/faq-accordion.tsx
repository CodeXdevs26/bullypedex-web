"use client";

import { MinusIcon, PlusIcon } from "lucide-react";
import React from "react";
import type { Faq } from "@/lib/mock/site";
import { cn } from "@/lib/utils";

type FaqItemProps = {
  faq: Faq;
  open: boolean;
  onToggle: () => void;
  size?: "md" | "lg";
};

/** One FAQ card. Open state = brand-filled card with white text (Figma "faq"). */
export function FaqItem({ faq, open, onToggle, size = "lg" }: FaqItemProps) {
  const panelId = `faq-${faq.id}-panel`;
  const buttonId = `faq-${faq.id}-button`;
  return (
    <div
      className={cn(
        "rounded-2xl transition-all duration-300 ease-out",
        size === "lg"
          ? "px-5 py-5 md:px-9 md:py-8"
          : "px-4 py-4 md:px-[18px] md:py-[18px]",
        open
          ? "bg-brand text-white shadow-[0_18px_40px_-12px_rgba(67,37,245,0.55)]"
          : "bg-white text-[#170f49] shadow-[0_5px_16px_rgba(8,15,52,0.06)] ring-1 ring-[#eff0f6]",
      )}
    >
      <button
        id={buttonId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand/40 rounded-lg"
      >
        <span
          className={cn(
            "font-medium leading-tight tracking-tight",
            size === "lg" ? "text-lg md:text-2xl" : "text-lg md:text-[22px]",
          )}
        >
          {faq.question}
        </span>
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors md:size-[42px]",
            open ? "bg-[#f4ecfc] text-brand" : "bg-lavender text-brand",
          )}
        >
          {open ? (
            <MinusIcon className="size-[18px]" strokeWidth={2.5} />
          ) : (
            <PlusIcon className="size-[18px]" strokeWidth={2.5} />
          )}
        </span>
      </button>
      <section
        id={panelId}
        aria-labelledby={buttonId}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="pt-4 pr-2 text-[15px] leading-[1.75] text-white/90 md:pr-14 md:text-base">
            {faq.answer}
          </p>
        </div>
      </section>
    </div>
  );
}

/** Single-open accordion laid out in columns. */
export function FaqAccordion({
  faqs,
  columns = 2,
  size = "lg",
  defaultOpenId = null,
  className,
}: {
  faqs: Faq[];
  columns?: 2 | 3;
  size?: "md" | "lg";
  defaultOpenId?: string | null;
  className?: string;
}) {
  const [openId, setOpenId] = React.useState<string | null>(defaultOpenId);
  // Distribute items into independent columns so opening one card doesn't stretch its row neighbours.
  const cols = Array.from({ length: columns }, (_, c) =>
    faqs.filter((_, i) => i % columns === c),
  );
  return (
    <div
      className={cn(
        "grid items-start gap-5 md:gap-7",
        columns === 3 ? "md:grid-cols-3" : "lg:grid-cols-[571fr_669fr]",
        className,
      )}
    >
      {cols.map((col, c) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: columns are positional
        <div key={c} className="flex flex-col gap-5 md:gap-7">
          {col.map((faq) => (
            <FaqItem
              key={faq.id}
              faq={faq}
              size={size}
              open={openId === faq.id}
              onToggle={() =>
                setOpenId((cur) => (cur === faq.id ? null : faq.id))
              }
            />
          ))}
        </div>
      ))}
    </div>
  );
}
