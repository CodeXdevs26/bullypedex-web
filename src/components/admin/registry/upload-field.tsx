"use client";

import {
  ArrowRightLeftIcon,
  CameraIcon,
  ImageIcon,
  UploadCloudIcon,
  XIcon,
} from "lucide-react";
import Image from "next/image";
import React from "react";

import { cn } from "@/lib/utils";

export type PickedFile = { name: string; size: string };

export const formatBytes = (n: number) =>
  n > 1024 * 1024
    ? `${(n / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(n / 1024))} KB`;

const actionBtn =
  "inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-[#f1f1f4] text-xs transition-colors";

/** Figma "Front of Paperwork" upload row: preview item + Take Photo / Choose File / Replace. */
export function UploadField({
  label,
  required,
  value,
  onChange,
  error,
  accept = "image/*,application/pdf",
}: {
  label: string;
  required?: boolean;
  value: PickedFile | null;
  onChange: (f: PickedFile | null) => void;
  error?: string;
  accept?: string;
}) {
  const fileRef = React.useRef<HTMLInputElement>(null);
  const camRef = React.useRef<HTMLInputElement>(null);
  const pick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) onChange({ name: f.name, size: formatBytes(f.size) });
    e.target.value = "";
  };

  return (
    <div className="space-y-2">
      <p className="text-base font-medium text-[#374151]">
        {label}
        {required ? <span className="text-[#ef4444]"> *</span> : null}
      </p>
      <div
        className={cn(
          "rounded-lg border bg-white p-2.5",
          error ? "border-danger" : "border-[#f1f1f4]",
        )}
      >
        {value ? (
          <div className="flex items-center gap-3">
            <Image
              src="/cert2.webp"
              alt=""
              width={48}
              height={54}
              className="h-[54px] w-12 shrink-0 rounded-md bg-[#eef0f4] object-cover grayscale"
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold text-ink">
                {value.name}
              </span>
              <span className="text-xs text-ink-muted">{value.size}</span>
            </span>
            <button
              type="button"
              onClick={() => onChange(null)}
              className="grid size-8 place-items-center rounded-full text-ink-muted hover:bg-[#f1f5f9]"
              aria-label={`Remove ${value.name}`}
            >
              <XIcon className="size-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-md border border-dashed border-[#cbd5e1] text-sm text-ink-muted hover:border-brand hover:text-brand"
          >
            <UploadCloudIcon className="size-4" />
            Upload a photo or PDF of the paperwork
          </button>
        )}
      </div>
      <div className={cn("grid gap-3", value ? "grid-cols-3" : "grid-cols-2")}>
        <button
          type="button"
          onClick={() => camRef.current?.click()}
          className={cn(
            actionBtn,
            "bg-white text-[#334155] hover:bg-[#f8fafc]",
          )}
        >
          <CameraIcon className="size-3.5" />
          Take Photo
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className={cn(actionBtn, "bg-white text-ink hover:bg-[#f8fafc]")}
        >
          <ImageIcon className="size-3.5" />
          Choose File
        </button>
        {value ? (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className={cn(
              actionBtn,
              "border-[#f1f1f4] bg-[#fcf9ff] text-brand hover:bg-lavender",
            )}
          >
            <ArrowRightLeftIcon className="size-3.5" />
            Replace
          </button>
        ) : null}
      </div>
      {error ? <p className="text-xs text-danger">{error}</p> : null}
      <input
        ref={fileRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={pick}
      />
      <input
        ref={camRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={pick}
      />
    </div>
  );
}
