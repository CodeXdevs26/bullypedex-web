import type React from "react";
import { cn } from "@/lib/utils";

/** White 558px auth card (Figma: 80px horizontal / 40px vertical padding around a 398px column). */
export function AuthCard({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-full max-w-[558px] rounded-[30px] bg-white px-6 py-8 font-poppins shadow-[0_24px_60px_-28px_rgba(16,13,37,0.35)] sm:px-20 sm:py-10",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Underlined field from the Sign in / Sign up frames: small grey label above, brand underline. */
export function UnderlineField({
  id,
  label,
  error,
  ...props
}: React.ComponentProps<"input"> & {
  id: string;
  label: string;
  error?: string;
}) {
  return (
    <div className="flex flex-col">
      <label
        htmlFor={id}
        className={cn(
          "group flex flex-col gap-1 border-b pb-2 transition-colors focus-within:border-brand",
          error ? "border-danger" : "border-brand/70",
        )}
      >
        <span className="text-xs text-[#84818a]">{label}</span>
        <input
          id={id}
          aria-invalid={!!error}
          className="h-6 w-full bg-transparent text-sm text-[#202020] outline-none placeholder:text-[#b5b3bc]"
          {...props}
        />
      </label>
      {error && <p className="mt-1.5 text-xs text-danger">{error}</p>}
    </div>
  );
}

/** Boxed field with uppercase label (Figma "Change Pass" frame). */
export function BoxedField({
  id,
  label,
  error,
  trailing,
  className,
  ...props
}: React.ComponentProps<"input"> & {
  id: string;
  label: string;
  error?: string;
  trailing?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-xs font-medium tracking-[0.06em] text-[#334155] uppercase"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          aria-invalid={!!error}
          className={cn(
            "h-[52px] w-full rounded-xl border bg-white px-4 text-sm text-ink outline-none transition-colors placeholder:text-[#94a3b8] read-only:bg-[#f1f5f9] read-only:text-ink-muted focus:border-brand focus:ring-3 focus:ring-brand/15",
            error ? "border-danger" : "border-[#e2e8f0]",
            trailing ? "pr-11" : "",
            className,
          )}
          {...props}
        />
        {trailing && (
          <div className="absolute inset-y-0 right-3 flex items-center">
            {trailing}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}

export function AuthSubmit({
  children,
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      type="submit"
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(67,37,245,0.8)] transition-colors hover:bg-brand-hover disabled:opacity-70",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/** Same-site path to return to after auth (`?next=`), read on demand so pages need no Suspense. */
export function readNextParam(search?: string): string | null {
  if (typeof window === "undefined" && search === undefined) return null;
  const next = new URLSearchParams(search ?? window.location.search).get(
    "next",
  );
  return next?.startsWith("/") && !next.startsWith("//") ? next : null;
}
