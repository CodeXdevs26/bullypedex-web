"use client";

import type React from "react";
import { cn } from "@/lib/utils";

/** Rounded-pill input used on the profile form (Figma 44402:24499). */
export const pillInputCls =
  "h-11 w-full rounded-3xl border border-[#e2e8f0] bg-white px-[14px] text-sm text-ink shadow-[0_1px_2px_rgba(0,0,0,0.05)] outline-none transition-colors placeholder:text-ink-muted focus:border-brand aria-invalid:border-danger";

/** Square input used on Personal Information / support forms (Figma 44403:4995). */
export const boxInputCls =
  "h-12 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 text-base text-[#191c1e] outline-none transition-colors placeholder:text-ink-muted focus:border-brand aria-invalid:border-danger";

export function FieldError({ children }: { children?: string }) {
  if (!children) return null;
  return <p className="mt-1.5 text-xs font-medium text-danger">{children}</p>;
}

export function LabeledField({
  label,
  htmlFor,
  error,
  labelClassName,
  className,
  children,
}: {
  label: React.ReactNode;
  htmlFor: string;
  error?: string;
  labelClassName?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className={cn(
          "mb-1.5 block text-xs leading-4 font-semibold text-ink",
          labelClassName,
        )}
      >
        {label}
      </label>
      {children}
      <FieldError>{error}</FieldError>
    </div>
  );
}

export function PrimaryPillButton({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      className={cn(
        "flex h-[47px] w-full items-center justify-center rounded-3xl bg-brand px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-hover disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

/** Read an image file into a data URL (kept small so it can live in the mock session). */
export function readImage(file: File, maxBytes = 1_500_000): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/"))
      return reject(new Error("Please choose an image file"));
    if (file.size > maxBytes)
      return reject(
        new Error(
          `Image must be smaller than ${(maxBytes / 1_000_000).toLocaleString("en-US")} MB`,
        ),
      );
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read the image"));
    reader.readAsDataURL(file);
  });
}
