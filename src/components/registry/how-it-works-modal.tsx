"use client";

/** "How … Registration Works" modal (Figma 44926:5099 / 44926:6071 / 44926:6793). */
import { CheckIcon, XIcon } from "lucide-react";
import Link from "next/link";
import type React from "react";
import { Button } from "@/components/ui/button";
import { HOW_IT_WORKS, type RegistrationSlug } from "@/lib/mock/registry";
import { BpModal, ModalClose } from "./modal";
import { flowHref } from "./registration-store";

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-3 text-[15px] leading-[21px] text-slate-700 md:text-base"
        >
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-lavender">
            <CheckIcon className="size-3 text-brand" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-base leading-[22px] font-semibold text-ink">
      {children}
    </h3>
  );
}

export function HowItWorksModal({
  slug,
  open,
  onOpenChange,
}: {
  slug: RegistrationSlug;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const info = HOW_IT_WORKS[slug];
  return (
    <BpModal
      open={open}
      onOpenChange={onOpenChange}
      title={info.title}
      description={info.subtitle}
      className="max-w-[819px] px-6 py-7"
    >
      <div className="flex flex-col">
        <div className="flex flex-col pb-7">
          <div className="flex items-start justify-between gap-4 pb-3">
            <h2 className="text-xl leading-7 font-bold tracking-[-0.5px] text-ink md:text-2xl">
              {info.title}
            </h2>
            <ModalClose
              className="flex size-7 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-slate-100 hover:text-ink"
              aria-label="Close modal"
            >
              <XIcon className="size-4" />
            </ModalClose>
          </div>
          <p className="max-w-[390px] text-base leading-[22.75px] text-ink-muted">
            {info.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-3.5 py-1">
          <SectionHeading>What you&apos;ll need</SectionHeading>
          <CheckList items={info.needs} />
        </div>
        <div className="flex flex-col gap-3.5 pt-2 pb-4">
          <SectionHeading>How it works</SectionHeading>
          <CheckList items={info.steps} />
        </div>
        {info.extra?.map((section) => (
          <div key={section.heading} className="flex flex-col gap-3 py-2">
            <SectionHeading>{section.heading}</SectionHeading>
            {section.body.map((p) => (
              <p
                key={p}
                className="text-[15px] leading-[21px] text-slate-700 md:text-base"
              >
                {p}
              </p>
            ))}
          </div>
        ))}

        <div className="pt-4">
          <Button
            asChild
            className="h-[47px] w-full rounded-3xl text-[15px] font-semibold"
          >
            <Link href={flowHref("/registry/apply", slug)}>Got It</Link>
          </Button>
        </div>
      </div>
    </BpModal>
  );
}
