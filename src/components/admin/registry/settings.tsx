"use client";

import {
  ArrowUpToLineIcon,
  BellIcon,
  ChevronRightIcon,
  FileTextIcon,
  PencilIcon,
  ShieldCheckIcon,
  UserRoundIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

import { ADMIN_PROFILE, LEGAL_SECTIONS, LEGAL_UPDATED } from "@/lib/mock/admin";
import { cn } from "@/lib/utils";

function SettingsTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-ink sm:text-[30px] sm:leading-9">
        {title}
      </h1>
      <p className="mt-1 text-base text-ink-muted">{subtitle}</p>
    </div>
  );
}

/** Figma "Edit profile" (44553:49783). */
export function ProfileForm() {
  const fileRef = React.useRef<HTMLInputElement>(null);
  const [saved, setSaved] = React.useState({ ...ADMIN_PROFILE });
  const [form, setForm] = React.useState({
    name: ADMIN_PROFILE.name,
    email: ADMIN_PROFILE.email,
    phone: ADMIN_PROFILE.phone,
  });
  const [avatar, setAvatar] = React.useState<string>(ADMIN_PROFILE.avatar);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const dirty =
    form.name !== saved.name ||
    form.email !== saved.email ||
    form.phone !== saved.phone ||
    avatar !== saved.avatar;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      next.email = "Enter a valid email address";
    if (!/^[+\d][\d\s()-]{6,}$/.test(form.phone.trim()))
      next.phone = "Enter a valid phone number";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaved({ ...form, avatar });
    toast.success("Profile updated");
  };

  const field = (key: keyof typeof form, label: string, type = "text") => (
    <label className="block space-y-1.5">
      <span className="block text-[10px] font-semibold tracking-wider text-[#45464d] uppercase">
        {label}
      </span>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className={cn(
          "h-10 w-full rounded-lg border bg-[#f1f1f1] px-3 text-xs text-ink outline-none focus:border-brand focus:bg-white",
          errors[key] ? "border-danger" : "border-[#e4e4e7]",
        )}
      />
      {errors[key] ? (
        <span className="text-xs text-danger">{errors[key]}</span>
      ) : null}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate>
      <h1 className="-mt-1 text-[28px] leading-9 font-bold text-ink">
        Profile Manage
      </h1>
      <p className="mt-1.5 text-base text-ink-muted">Manage your Profile</p>
      <div className="mt-4 space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-[54px]">
          <div className="flex items-center gap-3.5">
            {avatar.startsWith("blob:") ? (
              // biome-ignore lint/performance/noImgElement: local object URL preview
              <img
                src={avatar}
                alt="Profile"
                className="size-[65px] rounded-full object-cover"
              />
            ) : (
              <Image
                src={avatar}
                alt="Profile"
                width={65}
                height={65}
                className="size-[65px] rounded-full bg-[#d9d9d9] object-cover"
              />
            )}
            <div>
              <p className="text-[22px] leading-7 font-semibold text-[#040d2a]">
                {saved.name}
              </p>
              <p className="text-lg text-[#a4a3a3]">{saved.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex h-8 items-center gap-1.5 self-start rounded-full bg-brand px-4 text-xs font-semibold text-white hover:bg-brand-hover sm:self-auto"
          >
            <ArrowUpToLineIcon className="size-3.5" />
            Upload Image
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setAvatar(URL.createObjectURL(f));
            }}
          />
        </div>
        <div className="space-y-3">
          {field("name", "Full Name")}
          {field("email", "Email Address", "email")}
          {field("phone", "Phone Number", "tel")}
        </div>
        <button
          type="submit"
          disabled={!dirty}
          className="!mt-5 flex h-[46px] w-full items-center justify-center rounded-full bg-brand text-sm font-medium text-white shadow-[0_3px_0_#2a17b8] hover:bg-brand-hover disabled:cursor-default"
        >
          Save changes
        </button>
      </div>
    </form>
  );
}

const LEGAL_TABS = [
  ["terms", "Terms and Conditions"],
  ["privacy", "Privacy Policy"],
] as const;

const legalText = () =>
  LEGAL_SECTIONS.map((s) =>
    [
      s.title,
      ...s.body.map((line) =>
        /^[a-z]\. /.test(line) || s.body.length === 1 || line.endsWith(":")
          ? line
          : `• ${line}`,
      ),
    ].join("\n"),
  ).join("\n\n");

/** Figma admin p75 / p76: Settings → Terms and Conditions / Privacy Policy tabs, inline editable. */
export function LegalView({ kind }: { kind: "terms" | "privacy" }) {
  const [tab, setTab] = React.useState<"terms" | "privacy">(kind);
  const [texts, setTexts] = React.useState(() => ({
    terms: legalText(),
    privacy: legalText(),
  }));
  const [draft, setDraft] = React.useState(texts[tab]);
  const [writing, setWriting] = React.useState(false);
  const [updated, setUpdated] = React.useState({
    terms: LEGAL_UPDATED,
    privacy: LEGAL_UPDATED,
  });
  const title = tab === "terms" ? "Terms and Conditions" : "Privacy Policy";
  const dirty = draft !== texts[tab];

  const switchTab = (next: "terms" | "privacy") => {
    if (next === tab) return;
    if (dirty) toast.message("Unsaved changes were discarded");
    setTab(next);
    setDraft(texts[next]);
    setWriting(false);
  };

  return (
    <div>
      <h1 className="-mt-1 text-[28px] leading-9 font-bold text-ink">
        Settings
      </h1>
      <p className="mt-1.5 pl-1 text-base text-ink-muted">
        Privacy Policy and Terms and Conditions
      </p>
      <div
        className="mt-5 flex gap-1 pl-3"
        role="tablist"
        aria-label="Legal pages"
      >
        {LEGAL_TABS.map(([k, label]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={k === tab}
            onClick={() => switchTab(k)}
            className={cn(
              "border-b-2 px-3 pb-2 text-sm text-ink",
              k === tab
                ? "border-[#252c32] font-medium"
                : "border-[#dde2e4] hover:border-[#9ca3af]",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <h2 className="mt-11 text-xl font-semibold text-black">{title}</h2>
      <p className="mt-1 text-sm text-ink-muted">{updated[tab]}</p>
      <div className="mt-6 border-t border-[#dde2e4] pt-5">
        {writing ? (
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={() => setWriting(false)}
            // biome-ignore lint/a11y/noAutofocus: opened by an explicit click on the text
            autoFocus
            rows={Math.max(12, draft.split("\n").length + 2)}
            aria-label={`${title} content`}
            className="w-full resize-y rounded-lg border border-[#e2e8f0] bg-white p-3 font-jakarta text-lg leading-[22px] text-[#4b5563] outline-none focus:border-brand"
          />
        ) : (
          <button
            type="button"
            onClick={() => setWriting(true)}
            aria-label={`Edit ${title}`}
            className="block w-full cursor-text text-left font-jakarta text-lg leading-[22px] text-[#4b5563]"
          >
            {draft.split(/\n{2,}/).map((block) => (
              <span key={block.slice(0, 40)} className="mb-[22px] block">
                {block.split("\n").map((line) =>
                  line.startsWith("• ") ? (
                    <span key={line} className="flex gap-2 pl-2">
                      <span aria-hidden>•</span>
                      <span>{line.slice(2)}</span>
                    </span>
                  ) : (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ),
                )}
              </span>
            ))}
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          if (draft.trim().length < 50)
            return toast.error("Content is too short");
          setTexts((t) => ({ ...t, [tab]: draft }));
          setWriting(false);
          setUpdated((u) => ({
            ...u,
            [tab]: new Date().toLocaleString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            }),
          }));
          toast.success(`${title} updated`);
        }}
        className="mt-1 flex h-[46px] w-full items-center justify-center rounded-full bg-brand text-sm font-medium text-white shadow-[0_3px_0_#2a17b8] hover:bg-brand-hover"
      >
        Save changes
      </button>
    </div>
  );
}
