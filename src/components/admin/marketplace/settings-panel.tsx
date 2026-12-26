"use client";

import { UploadIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

import { MP_LEGAL } from "@/lib/mock/admin-marketplace";
import { DEMO_ADMIN } from "@/lib/session";
import { cn } from "@/lib/utils";

import { createMockStore } from "./kit";

type LegalKind = "terms" | "privacy";

const LEGAL_TABS: { value: LegalKind; label: string; href: string }[] = [
  {
    value: "terms",
    label: "Terms and Conditions",
    href: "/admin/marketplace/settings",
  },
  {
    value: "privacy",
    label: "Privacy Policy",
    href: "/admin/marketplace/settings/privacy",
  },
];

/** Saved legal copy, kept for the session so switching tabs doesn't lose edits. */
const legal = createMockStore({
  terms: { text: MP_LEGAL.terms, updated: MP_LEGAL.updated },
  privacy: { text: MP_LEGAL.privacy, updated: MP_LEGAL.updated },
});

function PageTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <>
      <h1 className="text-[30px] leading-9 font-bold text-ink">{title}</h1>
      <p className="mt-2 text-base text-ink-muted">{subtitle}</p>
    </>
  );
}

/**
 * Marketplace Settings: Terms and Conditions (44554:61287) / Privacy Policy (44554:61389).
 * The document body is edited in place and saved with "Save changes".
 */
export function LegalSettings({ kind }: { kind: LegalKind }) {
  const saved = legal.useStore()[kind];
  const [draft, setDraft] = React.useState(saved.text);
  const title = kind === "terms" ? "Terms and Conditions" : "Privacy Policy";

  return (
    <div className="mx-auto max-w-[1121px]">
      <PageTitle
        title="Settings"
        subtitle="Privacy Policy and Terms and Conditions"
      />

      <nav className="mt-4 flex overflow-x-auto" aria-label="Legal pages">
        {LEGAL_TABS.map((t) => (
          <Link
            key={t.value}
            href={t.href}
            aria-current={t.value === kind ? "page" : undefined}
            className={cn(
              "h-10 shrink-0 border-b px-6 pt-2.5 text-sm whitespace-nowrap transition-colors",
              t.value === kind
                ? "border-[#252c32] text-ink"
                : "border-[#dde2e4] text-ink hover:text-brand",
            )}
          >
            {t.label}
          </Link>
        ))}
      </nav>

      <form
        className="mt-10"
        onSubmit={(e) => {
          e.preventDefault();
          if (draft.trim().length < 20) {
            toast.error(`${title} is too short.`);
            return;
          }
          const updated = new Date().toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          });
          legal.set((s) => ({
            ...s,
            [kind]: { text: draft.trim(), updated },
          }));
          toast.success(`${title} saved.`);
        }}
      >
        <div className="border-b border-[#e5e7eb] pb-5">
          <h2 className="text-xl font-semibold text-black">{title}</h2>
          <p className="mt-1 text-sm text-ink-muted">{saved.updated}</p>
        </div>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label={`${title} content`}
          className="mt-6 field-sizing-content min-h-[220px] w-full resize-none rounded-lg bg-transparent font-jakarta text-base leading-snug font-light text-ink-muted outline-none focus:bg-white focus:ring-2 focus:ring-brand/20 sm:text-lg"
        />
        <button
          type="submit"
          className="mt-4 h-[52px] w-full rounded-full bg-brand text-base font-medium text-white shadow-[0_4px_0_#3a22c7] hover:bg-brand-hover"
        >
          Save changes
        </button>
      </form>
    </div>
  );
}

/** Marketplace admin "Profile Manage" (44554:61007). */
export function ProfileManage() {
  const [saved, setSaved] = React.useState({
    name: DEMO_ADMIN.name,
    email: DEMO_ADMIN.email,
    phone: "+1 (404) 555-0139",
    avatar: DEMO_ADMIN.avatar,
  });
  const [name, setName] = React.useState(saved.name);
  const [email, setEmail] = React.useState(saved.email);
  const [phone, setPhone] = React.useState(saved.phone);
  const [avatar, setAvatar] = React.useState(saved.avatar);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const file = React.useRef<HTMLInputElement>(null);

  return (
    <form
      className="mx-auto max-w-[1121px]"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const errs: Record<string, string> = {};
        if (!name.trim()) errs.name = "Full name is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
          errs.email = "Enter a valid email address.";
        if (phone.replace(/\D/g, "").length < 7)
          errs.phone = "Enter a valid phone number.";
        setErrors(errs);
        if (Object.keys(errs).length) return;
        setSaved({ name: name.trim(), email, phone, avatar });
        toast.success("Profile updated.");
      }}
    >
      <PageTitle title="Profile Manage" subtitle="Manage your Profile" />

      <div className="mt-5 flex flex-wrap items-center gap-x-14 gap-y-4">
        <div className="flex items-center gap-4">
          {avatar.startsWith("blob:") ? (
            // biome-ignore lint/performance/noImgElement: local object URL preview
            <img
              src={avatar}
              alt={saved.name}
              className="size-[74px] rounded-full object-cover"
            />
          ) : (
            <Image
              src={avatar}
              alt={saved.name}
              width={74}
              height={74}
              className="size-[74px] rounded-full object-cover"
            />
          )}
          <div>
            <p className="text-2xl font-semibold text-[#040d2a]">
              {saved.name}
            </p>
            <p className="text-lg text-[#a4a3a3]">{saved.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => file.current?.click()}
          className="inline-flex h-9 items-center gap-2 rounded-full bg-brand px-4 text-[13px] font-semibold text-white hover:bg-brand-hover"
        >
          <UploadIcon className="size-4" /> Upload Image
        </button>
        <input
          ref={file}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) {
              setAvatar(URL.createObjectURL(f));
              toast.success("Profile photo ready — save to apply.");
            }
          }}
        />
      </div>

      <div className="mt-6 space-y-3">
        <Field
          id="mp-full-name"
          label="Full Name"
          value={name}
          onChange={setName}
          error={errors.name}
        />
        <Field
          id="mp-email"
          label="Email Address"
          type="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
        />
        <Field
          id="mp-phone"
          label="Phone Number"
          type="tel"
          value={phone}
          onChange={setPhone}
          error={errors.phone}
        />
      </div>

      <button
        type="submit"
        className="mt-6 h-[52px] w-full rounded-full bg-brand text-base font-medium text-white shadow-[0_4px_0_#3a22c7] hover:bg-brand-hover"
      >
        Save changes
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-[10px] font-semibold tracking-wider text-[#45464d] uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className={cn(
          "h-[45px] w-full rounded-lg border border-[#e5e7eb] bg-[#f1f1f1] px-4 text-xs text-ink outline-none focus:border-brand focus:bg-white",
          error && "border-danger",
        )}
      />
      {error ? <p className="text-xs text-danger">{error}</p> : null}
    </div>
  );
}
