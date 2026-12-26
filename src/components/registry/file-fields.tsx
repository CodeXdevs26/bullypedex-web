"use client";

/** File inputs for the registration flow. Files stay local (object URL previews only). */
import {
  CameraIcon,
  FileTextIcon,
  FolderOpenIcon,
  ImagePlusIcon,
  PlusIcon,
  RefreshCwIcon,
  XIcon,
} from "lucide-react";
import type React from "react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { RequiredMark } from "./flow-ui";
import type { FileMeta } from "./registration-store";

export const formatBytes = (n: number) =>
  n >= 1024 * 1024
    ? `${(n / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(n / 1024))} KB`;

export const toFileMeta = (file: File): FileMeta => ({
  name: file.name,
  size: file.size,
  url: URL.createObjectURL(file),
});

const isImage = (f: FileMeta) =>
  /\.(png|jpe?g|webp|gif|heic|avif)$/i.test(f.name);

/** Hidden file input + imperative open(). */
export function useFilePicker(
  onFile: (meta: FileMeta) => void,
  accept = "image/*,application/pdf",
) {
  const ref = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const handle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFile(toFileMeta(file));
    e.target.value = "";
  };
  const inputs = (
    <>
      <input
        ref={ref}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handle}
      />
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handle}
      />
    </>
  );
  return {
    inputs,
    open: () => ref.current?.click(),
    openCamera: () => cameraRef.current?.click(),
  };
}

function FileThumb({ file }: { file: FileMeta }) {
  return (
    <div className="flex h-14 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-white">
      {file.url && isImage(file) ? (
        // biome-ignore lint/performance/noImgElement: local object URL preview
        <img
          src={file.url}
          alt=""
          className="size-full object-cover opacity-75"
        />
      ) : (
        <FileTextIcon className="size-5 text-slate-400" />
      )}
    </div>
  );
}

export function FilePreviewItem({
  file,
  onRemove,
}: {
  file: FileMeta;
  onRemove: () => void;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-slate-200/80 bg-white p-3">
      <FileThumb file={file} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] leading-[18px] font-semibold tracking-[0.13px] text-ink">
          {file.name}
        </p>
        <p className="pt-0.5 text-xs leading-[18px] font-medium tracking-[0.12px] text-ink-muted">
          {formatBytes(file.size)}
        </p>
      </div>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${file.name}`}
        className="flex size-8 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-slate-100 hover:text-danger"
      >
        <XIcon className="size-3.5" />
      </button>
    </div>
  );
}

const actionBtn =
  "flex h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#f2f2f2] bg-white px-2 text-xs leading-5 font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50";

/** Paperwork field: preview + Take Photo / Choose File / Replace (Figma 44090:22445). */
export function DocumentField({
  label,
  value,
  onChange,
  error,
}: {
  label: string;
  value?: FileMeta;
  onChange: (file?: FileMeta) => void;
  error?: string;
}) {
  const picker = useFilePicker((f) => onChange(f));
  return (
    <div className="flex flex-col gap-2">
      <span className="text-base leading-5 font-medium text-[#374151]">
        <RequiredMark>{label}</RequiredMark>
      </span>
      {value ? (
        <FilePreviewItem file={value} onRemove={() => onChange(undefined)} />
      ) : (
        <button
          type="button"
          onClick={picker.open}
          className={cn(
            "flex h-[82px] items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50/50 text-sm text-ink-muted transition-colors hover:border-brand/40 hover:text-brand",
            error && "border-danger/50",
          )}
        >
          <ImagePlusIcon className="size-4" /> Upload a clear photo or PDF of
          the paperwork
        </button>
      )}
      <div className="flex gap-2 py-1">
        <button type="button" onClick={picker.openCamera} className={actionBtn}>
          <CameraIcon className="size-3.5" /> Take Photo
        </button>
        <button type="button" onClick={picker.open} className={actionBtn}>
          <FolderOpenIcon className="size-3.5" /> Choose File
        </button>
        <button
          type="button"
          onClick={picker.open}
          disabled={!value}
          className={cn(
            actionBtn,
            "border-[#d2b7f0]/25 bg-[#fcf9ff] text-brand hover:bg-lavender-soft",
          )}
        >
          <RefreshCwIcon className="size-3.5" /> Replace
        </button>
      </div>
      {error && <p className="text-xs text-danger">{error}</p>}
      {picker.inputs}
    </div>
  );
}

/** Dashed "add" button (Add Document / Add Another Puppy). */
export function DashedAddButton({
  children,
  onClick,
  tone = "brand",
}: {
  children: React.ReactNode;
  onClick: () => void;
  tone?: "brand" | "muted";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-10 w-full items-center justify-center gap-1.5 rounded-xl text-xs leading-4 transition-colors",
        tone === "brand"
          ? "border border-indigo-200 bg-indigo-50/50 font-medium text-brand hover:bg-indigo-50"
          : "border-2 border-dashed border-slate-300 bg-white font-semibold text-ink-muted hover:border-brand/40 hover:text-brand",
      )}
    >
      <PlusIcon className="size-4" />
      {children}
    </button>
  );
}
