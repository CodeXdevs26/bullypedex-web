"use client";

/**
 * Full-access / limited-access UI shared by the database and the account "Limited Access" pages
 * (website PDF p.190 limit access, p.195 full access, p.336–343 access states).
 */
import {
  ArchiveIcon,
  BellIcon,
  CalendarDaysIcon,
  CheckIcon,
  ChevronRightIcon,
  CircleCheckIcon,
  CreditCardIcon,
  CrownIcon,
  RefreshCwIcon,
} from "lucide-react";
import Link from "next/link";
import type React from "react";
import { Button } from "@/components/ui/button";
import { FULL_ACCESS } from "@/lib/mock/registry";
import { cn } from "@/lib/utils";

const cardShadow =
  "shadow-[0_1.5px_4.75px_rgba(0,0,0,0.02),0_3px_15.85px_rgba(0,0,0,0.04)]";

/** Where the access CTAs lead. */
export const ACCESS_LINKS = {
  /** choose a registration package (p.191) → registry flow */
  register: "/database/upgrade",
  /** pay $59.99 for a year of Full Access (p.192 → p.195) */
  buy: "/database/upgrade/checkout",
  /** restore purchase screen (p.342) */
  restore: "/account/access/restore",
  /** checkout that ends on "Access Restored!" (p.343) */
  restoreCheckout: "/database/upgrade/checkout?next=restored",
};

function ActionCard({
  href,
  icon,
  title,
  text,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex items-center justify-between gap-5 rounded-[32px] border-[1.5px] border-slate-100 bg-white p-5 transition-colors hover:border-brand/30 md:p-[25px]",
        cardShadow,
      )}
    >
      <div className="flex items-center gap-[22px]">
        <span className="flex size-[63px] shrink-0 items-center justify-center rounded-[19px] bg-lavender text-brand">
          {icon}
        </span>
        <div className="flex flex-col gap-0.5">
          <h3 className="text-[19px] leading-6 font-bold text-ink">{title}</h3>
          <p className="max-w-[283px] text-base leading-6 text-ink-muted md:text-[17.4px]">
            {text}
          </p>
        </div>
      </div>
      <ChevronRightIcon className="size-5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

/** "Limit Access" panel: Register a Dog / Full Access $59.99 (p.190, p.336). */
export function LimitAccessPanel({ className }: { className?: string }) {
  return (
    <section className={cn("flex flex-col gap-6", className)}>
      <h2 className="text-2xl leading-9 font-extrabold text-ink">
        Limit Access
      </h2>
      <div className="grid grid-cols-1 gap-[25px] md:grid-cols-2">
        <ActionCard
          href={ACCESS_LINKS.register}
          icon={<CreditCardIcon className="size-5" strokeWidth={2.4} />}
          title="Register a Dog"
          text="Get 12 months of Full Access after your registration is approved."
        />
        <ActionCard
          href={ACCESS_LINKS.buy}
          icon={<RefreshCwIcon className="size-5" strokeWidth={2.6} />}
          title="Full Access"
          text={`$${FULL_ACCESS.price} / year`}
        />
      </div>
    </section>
  );
}

/** Purple "FULL ACCESS" card (p.336/337 small, p.195 large). */
export function FullAccessCard({
  size = "sm",
  through = FULL_ACCESS.through,
  href,
}: {
  size?: "sm" | "lg";
  through?: string;
  /** makes the card a link (account overview → access details) */
  href?: string;
}) {
  const lg = size === "lg";
  const body = (
    <>
      <div className={cn("flex", lg ? "gap-[22px]" : "gap-3.5")}>
        <span
          className={cn(
            "flex shrink-0 items-center justify-center rounded-full bg-white/20",
            lg ? "size-[62px]" : "size-10",
          )}
        >
          <CrownIcon className={lg ? "size-6" : "size-4"} fill="currentColor" />
        </span>
        <div className="flex flex-col gap-1">
          <p
            className={cn(
              "font-extrabold tracking-[0.3px]",
              lg ? "text-lg leading-[25px]" : "text-xs leading-4",
            )}
          >
            FULL ACCESS
          </p>
          <p
            className={cn(
              "text-purple-100",
              lg
                ? "max-w-[283px] text-lg leading-[26px]"
                : "max-w-[190px] text-xs leading-4",
            )}
          >
            You have complete access to all applicable Bully Pedex features.
          </p>
        </div>
      </div>
      <div
        className={cn(
          "flex items-center justify-between border-t border-white/15",
          lg ? "py-[18px]" : "pt-3",
        )}
      >
        <div className="flex flex-col">
          <span
            className={cn(
              "text-purple-200",
              lg ? "text-base leading-[25px]" : "text-[10px] leading-4",
            )}
          >
            Full Access Through
          </span>
          <span
            className={cn(
              "font-semibold",
              lg ? "text-lg leading-[25px]" : "text-xs leading-4",
            )}
          >
            {through}
          </span>
        </div>
        {href && <ChevronRightIcon className="size-4 text-purple-200" />}
      </div>
    </>
  );
  const cls = cn(
    "flex flex-col bg-brand text-white shadow-[0_4px_6px_rgba(67,37,245,0.2),0_10px_15px_rgba(67,37,245,0.2)]",
    lg ? "gap-6 rounded-[31px] p-6 md:p-[31px]" : "gap-4 rounded-[20px] p-5",
  );
  return href ? (
    <Link
      href={href}
      aria-label="View app access details"
      className={cn(cls, "transition-opacity hover:opacity-95")}
    >
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/** "APP ACCESS DETAILS" list (p.195 large, p.337/338 table, p.339 stacked). */
export function AccessDetails({
  rows,
  size = "sm",
  variant = "table",
}: {
  rows: [string, string][];
  size?: "sm" | "lg";
  variant?: "table" | "stacked";
}) {
  const lg = size === "lg";
  if (variant === "stacked")
    return (
      <section className="flex flex-col gap-2">
        <h3 className="text-xs leading-4 font-bold text-ink">
          App Access Details
        </h3>
        <div className="flex flex-col rounded-xl border border-slate-200/80 bg-slate-50 px-3.5">
          {rows.map(([k, v], i) => (
            <div
              key={k}
              className={cn(
                "flex flex-col gap-0.5 py-3",
                i > 0 && "border-t border-slate-200/80",
              )}
            >
              <span className="text-[10px] leading-4 font-medium tracking-[0.3px] text-slate-400 uppercase">
                {k}
              </span>
              <span className="text-xs leading-4 font-semibold text-ink">
                {v}
              </span>
            </div>
          ))}
        </div>
      </section>
    );
  return (
    <section className={cn("flex flex-col", lg ? "gap-4" : "gap-2")}>
      <h3
        className={cn(
          "font-bold tracking-[0.3px] text-slate-700 uppercase",
          lg ? "text-lg leading-[25px]" : "text-xs leading-4",
        )}
      >
        App Access Details
      </h3>
      <div
        className={cn(
          "flex flex-col border-slate-100 bg-white",
          lg
            ? "gap-[18px] rounded-[25px] border-[1.5px] p-6"
            : "gap-2.5 rounded-2xl border p-4",
          cardShadow,
        )}
      >
        {rows.map(([k, v], i) => (
          <div key={k} className="flex flex-col gap-2.5">
            {i > 0 && (
              <span
                className={cn("block bg-slate-100", lg ? "h-0.5" : "h-px")}
              />
            )}
            <div className="flex items-center justify-between gap-4">
              <span
                className={cn(
                  "font-medium text-slate-400",
                  lg ? "text-base md:text-lg" : "text-xs",
                )}
              >
                {k}
              </span>
              <span
                className={cn(
                  "text-right text-ink",
                  lg
                    ? "text-base font-bold md:text-lg"
                    : "text-xs font-semibold",
                )}
              >
                {v}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** "Reminder Schedule" card (p.337). */
export function ReminderSchedule({
  reminders = FULL_ACCESS.reminders,
}: {
  reminders?: string[];
}) {
  return (
    <section
      className={cn(
        "flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-4",
        cardShadow,
      )}
    >
      <h3 className="flex items-center gap-2.5 text-sm leading-5 font-bold text-ink">
        <BellIcon className="size-4 text-brand" fill="currentColor" />
        Reminder Schedule
      </h3>
      <ul className="flex flex-col gap-2.5">
        {reminders.map((r) => (
          <li
            key={r}
            className="flex items-center gap-2.5 text-[13px] leading-5 text-ink-muted"
          >
            <CircleCheckIcon className="size-4 text-brand" strokeWidth={1.8} />
            {r}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** "FULL ACCESS — EXPIRING SOON" card (p.338 left-aligned, p.339/340 centered). */
export function ExpiringAccessCard({
  daysLeft,
  variant = "left",
}: {
  daysLeft: number;
  variant?: "left" | "center";
}) {
  const center = variant === "center";
  const days = `${daysLeft} ${daysLeft === 1 ? "day." : "days."}`;
  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-[20px] border p-4",
        center
          ? "items-stretch border-violet-100 bg-[#f6f5ff] text-center"
          : "border-slate-100 bg-white",
        !center && cardShadow,
      )}
    >
      <p className="text-[11px] leading-[17px] font-extrabold tracking-[0.3px] text-brand">
        FULL ACCESS — EXPIRING SOON
      </p>
      {center ? (
        <div className="flex flex-col items-center gap-1">
          <p className="text-xs leading-5 text-ink-muted">
            Your free Full Access expires in
          </p>
          <p className="text-2xl leading-8 font-extrabold text-ink">{days}</p>
        </div>
      ) : (
        <p className="max-w-[260px] pt-2 text-sm leading-6 font-medium text-ink-muted">
          Your free Full Access expires in{" "}
          <span className="text-base font-bold text-ink">{days}</span>
        </p>
      )}
      <p
        className={cn(
          "max-w-[280px] text-xs leading-5 text-ink-muted",
          center && "mx-auto",
        )}
      >
        Register a qualifying dog to receive another 12 months of Full Access.
      </p>
      <div className="flex flex-col gap-2 py-2">
        <Button
          asChild
          className="h-10 rounded-xl text-xs font-bold shadow-[0_2px_4px_rgba(67,37,245,0.2),0_4px_6px_rgba(67,37,245,0.2)]"
        >
          <Link href={ACCESS_LINKS.register}>Register a Dog</Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-[38px] rounded-xl border-[#e5e7eb] bg-white text-xs font-bold text-brand hover:text-brand"
        >
          <Link href={ACCESS_LINKS.buy}>
            Renew App Access — ${FULL_ACCESS.price}/year
          </Link>
        </Button>
      </div>
    </div>
  );
}

/** "Your Full Access Has Ended" — two ways to get Full Access back (p.341). */
export function AccessOptions() {
  const option =
    "flex flex-col gap-[15px] rounded-[20px] border-[1.3px] border-slate-200 bg-white p-[18px] shadow-xs";
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-xl leading-[26px] font-extrabold text-ink">
          Your Full Access Has Ended
        </h1>
        <p className="max-w-[400px] text-sm leading-5 text-ink-muted">
          You can still access your Bully Pedex account, but some app features
          are now limited.
        </p>
      </div>
      <div className={option}>
        <div className="flex gap-[15px]">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#f4f2ff] text-brand">
            <ArchiveIcon className="size-5" strokeWidth={2.4} />
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="text-[13px] leading-5 font-bold text-slate-400">
              REGISTER A DOG
            </span>
            <span className="text-[15px] leading-[21px] font-bold text-ink">
              Restore FREE Full Access
            </span>
            <span className="max-w-[318px] text-sm leading-5 text-ink-muted">
              Register a qualifying dog and receive 12 months of Full Access
              after approval.
            </span>
          </div>
        </div>
        <Button
          asChild
          className="h-[41px] rounded-[15px] bg-[#4c35de] text-[15px] font-semibold"
        >
          <Link href={ACCESS_LINKS.register}>Register a Dog</Link>
        </Button>
      </div>
      <div className={option}>
        <div className="flex gap-[15px]">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#f4f2ff] text-brand">
            <CreditCardIcon className="size-5" strokeWidth={2.4} />
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="text-[13px] leading-5 font-bold text-slate-400">
              RESTORE FULL ACCESS
            </span>
            <span className="text-[15px] leading-[21px] font-bold text-ink">
              ${FULL_ACCESS.price} / year
            </span>
            <span className="max-w-[318px] text-sm leading-5 text-ink-muted">
              No dog to register? Restore Full Access with an annual in-app
              purchase.
            </span>
          </div>
        </div>
        <Button
          asChild
          variant="outline"
          className="h-11 rounded-[15px] border-[#5a46e5] text-[15px] font-semibold text-[#4c35de] hover:bg-lavender-soft hover:text-[#4c35de]"
        >
          <Link href={ACCESS_LINKS.restore}>Restore Full Access</Link>
        </Button>
      </div>
    </section>
  );
}

/** "Restore Full Access" purchase card (p.342). */
export function RestoreAccessCard() {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col items-center gap-2 rounded-3xl bg-brand p-6 text-center text-white shadow-[0_2px_4px_rgba(0,0,0,0.1),0_4px_6px_rgba(0,0,0,0.1)]">
        <span className="flex size-14 items-center justify-center rounded-full bg-white/15 backdrop-blur-[4px]">
          <CrownIcon className="size-6" fill="currentColor" />
        </span>
        <h1 className="pt-2 text-lg leading-7 font-extrabold tracking-[-0.45px]">
          Restore Full Access
        </h1>
        <p className="max-w-[210px] text-xs leading-5 text-[#ebe6ff]">
          Get 12 months of Full Access to the Bully Pedex mobile app.
        </p>
        <p className="pt-3 tracking-[-0.45px]">
          <span className="text-lg leading-7 font-extrabold">
            ${FULL_ACCESS.price}{" "}
          </span>
          <span className="text-xs text-[#d7ccff]">/ year</span>
        </p>
      </div>
      <div className="flex flex-col gap-2.5 py-1">
        <h2 className="text-xs leading-4 font-bold text-ink">
          What&apos;s included
        </h2>
        <ul className="flex flex-col gap-2.5">
          {FULL_ACCESS.included.map((f) => (
            <li
              key={f}
              className="flex items-center gap-2.5 text-xs leading-4 text-slate-700"
            >
              <span className="flex size-4 items-center justify-center rounded-full bg-emerald-100">
                <CheckIcon
                  className="size-3 text-emerald-600"
                  strokeWidth={3}
                />
              </span>
              {f}
            </li>
          ))}
        </ul>
      </div>
      <Button
        asChild
        className="h-10 rounded-xl text-xs font-bold shadow-[0_2px_4px_rgba(0,0,0,0.1),0_4px_6px_rgba(0,0,0,0.1)]"
      >
        <Link href={ACCESS_LINKS.restoreCheckout}>Continue to Purchase</Link>
      </Button>
    </section>
  );
}

/** "Valid until" card used on the access-restored screen (p.343). */
export function ValidUntilCard({ date }: { date: string }) {
  return (
    <div className="flex w-full max-w-[474px] flex-col items-center gap-1 rounded-3xl border-[1.5px] border-slate-100 bg-slate-50/80 p-6 shadow-xs">
      <CalendarDaysIcon className="size-5 text-brand" />
      <span className="pt-2 text-lg text-slate-400">Valid Until</span>
      <span className="text-[21px] font-bold text-ink">{date}</span>
    </div>
  );
}
