"use client";

/** Small presentational pieces shared by the registration + upgrade flows. */
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectTrigger } from "@/components/ui/select";
import { cn } from "@/lib/utils";

/** Page container: clears the fixed navbar and uses the 1264px site width. */
export function FlowShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <main className={cn("container-site pt-24 pb-14 md:pt-[142px]", className)}>
      {children}
    </main>
  );
}

export function BackLink({
  href,
  label = "Back",
  className,
}: {
  href?: string;
  label?: string;
  className?: string;
}) {
  const router = useRouter();
  const cls = cn(
    "inline-flex items-center gap-2 text-sm leading-5 text-ink-muted transition-colors hover:text-ink",
    className,
  );
  const content = (
    <>
      <ChevronLeftIcon className="size-4" />
      {label}
    </>
  );
  if (href)
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  return (
    <button type="button" onClick={() => router.back()} className={cls}>
      {content}
    </button>
  );
}

export function FlowHeading({
  title,
  subtitle,
  className,
  center,
  size = "lg",
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  className?: string;
  center?: boolean;
  size?: "lg" | "xl";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        center && "items-center text-center",
        className,
      )}
    >
      <h1
        className={cn(
          "text-ink",
          size === "lg"
            ? "text-[28px] leading-9 font-extrabold md:text-4xl"
            : "text-[30px] leading-tight font-bold md:text-[40px] md:leading-[48px]",
        )}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="text-sm leading-[22.75px] text-ink-muted md:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function FieldLabel({
  children,
  htmlFor,
  className,
}: {
  children: React.ReactNode;
  htmlFor?: string;
  className?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "block text-sm leading-5 font-medium text-[#374151]",
        className,
      )}
    >
      <RequiredMark>{children}</RequiredMark>
    </label>
  );
}

/** Renders a trailing " *" of a text label as the red required marker used in Figma. */
export function RequiredMark({ children }: { children: React.ReactNode }) {
  if (typeof children === "string" && children.endsWith(" *"))
    return (
      <>
        {children.slice(0, -2)} <span className="text-[#ef4444]">*</span>
      </>
    );
  return <>{children}</>;
}

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-danger">{message}</p>;
}

/** Rounded "pill" text input used across the registration forms. */
export function PillInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      className={cn(
        "h-[42px] rounded-full border-[#e5e7eb] bg-white px-3.5 text-sm text-[#1f2937] shadow-xs placeholder:text-[#9ca3af] md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export function PillSelectTrigger({
  className,
  ...props
}: React.ComponentProps<typeof SelectTrigger>) {
  return (
    <SelectTrigger
      className={cn(
        "h-[42px]! w-full rounded-full border-[#e5e7eb] bg-white px-3.5 text-sm text-[#1f2937] shadow-xs data-placeholder:text-[#9ca3af]",
        className,
      )}
      {...props}
    />
  );
}

export function ContinueButton({
  children = "Continue",
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      className={cn(
        "h-10 rounded-lg px-5 text-sm font-semibold shadow-xs disabled:bg-[#dcc1fc] disabled:opacity-100",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="size-4" />
    </Button>
  );
}

/** Grey description table used on order summary / payment success. */
export function SummaryTable({
  rows,
  className,
}: {
  rows: [React.ReactNode, React.ReactNode][];
  className?: string;
}) {
  return (
    <dl
      className={cn(
        "w-full overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#f9fafb] pt-5",
        className,
      )}
    >
      {rows.map(([term, detail], i) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: static rows
          key={i}
          className={cn(
            "flex items-center justify-between gap-4 px-5 py-4 text-sm leading-5",
            i > 0 && "border-t border-[#e5e7eb]",
            i % 2 === 1 && "bg-white",
          )}
        >
          <dt className="font-medium text-ink-muted">{term}</dt>
          <dd className="text-right font-semibold text-ink">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Purple check badge used on every success screen (Figma "image 12"). */
export function SuccessBadge() {
  return (
    <div className="flex justify-center py-7">
      <Image
        src="/figma/registry/success-check.webp"
        alt=""
        width={100}
        height={100}
        className="size-[100px]"
        priority
      />
    </div>
  );
}

export function PrimaryWideButton({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      className={cn(
        "h-[52px] w-full max-w-[614px] rounded-lg text-base font-medium shadow-xs",
        className,
      )}
      {...props}
    />
  );
}
