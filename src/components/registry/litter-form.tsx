"use client";

/** Litter registration form, two steps (Figma 44327:6030 and 44327:6213). */
import {
  CameraIcon,
  CheckCircle2Icon,
  ClipboardListIcon,
  Trash2Icon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { BREEDS } from "@/lib/mock/core";
import { cn } from "@/lib/utils";
import { DashedAddButton, FilePreviewItem, useFilePicker } from "./file-fields";
import {
  BackLink,
  ContinueButton,
  FieldError,
  FlowHeading,
  FlowShell,
  PillInput,
  PillSelectTrigger,
  RequiredMark,
} from "./flow-ui";
import {
  flowHref,
  type LitterInfo,
  type ParentInfo,
  type Puppy,
  useRegistration,
} from "./registration-store";

const inputCls =
  "h-[50px] rounded-3xl border-slate-200 px-4 font-medium text-ink";
const label = "text-sm leading-4 font-semibold text-slate-800";

function SectionTitle({
  children,
  aside,
}: {
  children: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-xs leading-4 font-bold text-ink-muted uppercase">
        {children}
      </h2>
      {aside}
    </div>
  );
}

function ParentCard({
  kind,
  value,
  onChange,
  errors,
}: {
  kind: "sire" | "dam";
  value: ParentInfo;
  onChange: (v: ParentInfo) => void;
  errors: { name?: string; reg?: string };
}) {
  const isSire = kind === "sire";
  const title = isSire ? "Sire" : "Dam";
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 p-4">
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "size-2.5 rounded-full",
            isSire ? "bg-[#3b82f6]" : "bg-[#ec4899]",
          )}
        />
        <span className="text-xs leading-4 font-bold text-slate-700 uppercase">
          {title} information ({isSire ? "Father" : "Mother"})
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <label
          className="text-sm font-semibold text-ink-muted"
          htmlFor={`${kind}-name`}
        >
          {title}&apos;s Registered Name *
        </label>
        <PillInput
          id={`${kind}-name`}
          className="h-[46px] border-slate-200 font-medium text-ink"
          placeholder={
            isSire
              ? "GRCH Ironclad's Titan Blue Storm"
              : "CH Dynasty Bullys Bella Bellatrix"
          }
          value={value.name}
          onChange={(e) => onChange({ ...value, name: e.target.value })}
          aria-invalid={!!errors.name}
        />
        <FieldError message={errors.name} />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            className="text-sm font-semibold text-ink-muted"
            htmlFor={`${kind}-reg`}
          >
            BPKC / Registry # *
          </label>
          <PillInput
            id={`${kind}-reg`}
            className="h-[46px] border-slate-200 font-medium text-ink"
            placeholder={isSire ? "BPKC-94821-AB" : "BPKC-88349-AB"}
            value={value.reg}
            onChange={(e) => onChange({ ...value, reg: e.target.value })}
            aria-invalid={!!errors.reg}
          />
          <FieldError message={errors.reg} />
        </div>
        <div className="flex flex-col gap-2">
          <label
            className="text-sm font-semibold text-ink-muted"
            htmlFor={`${kind}-color`}
          >
            {title} Color / Variety
          </label>
          <PillInput
            id={`${kind}-color`}
            className="h-[46px] border-slate-200 font-medium text-ink"
            placeholder={isSire ? "Blue Tri / Pocket" : "Lilac Tri / Standard"}
            value={value.color}
            onChange={(e) => onChange({ ...value, color: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}

export function LitterForm({ step }: { step: 1 | 2 }) {
  const router = useRouter();
  const { state, update } = useRegistration();
  const [litter, setLitter] = useState<LitterInfo>(state.litter);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const photoPicker = useFilePicker(
    (f) => setLitter((l) => ({ ...l, groupPhoto: f })),
    "image/*",
  );

  const patch = (p: Partial<LitterInfo>) => setLitter((l) => ({ ...l, ...p }));
  const setPuppy = (id: string, p: Partial<Puppy>) =>
    setLitter((l) => ({
      ...l,
      puppies: l.puppies.map((x) => (x.id === id ? { ...x, ...p } : x)),
    }));

  const males = litter.puppies.filter((p) => p.sex === "Male").length;
  const females = litter.puppies.length - males;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (step === 1) {
      if (!litter.breed) next.breed = "Select a breed.";
      if (!litter.dob) next.dob = "Enter the date of whelping.";
      if (!litter.sire.name.trim()) next.sireName = "Required.";
      if (!litter.sire.reg.trim()) next.sireReg = "Required.";
      if (!litter.dam.name.trim()) next.damName = "Required.";
      if (!litter.dam.reg.trim()) next.damReg = "Required.";
    } else {
      if (!litter.puppies.length) next.puppies = "Add at least one puppy.";
      litter.puppies.forEach((p) => {
        if (!p.name.trim()) next[`pup-${p.id}`] = "Enter a name or collar ID.";
      });
      if (!litter.groupPhoto)
        next.photo = "Attach the litter verification photo.";
    }
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please complete the required fields.");
      return;
    }
    update({ litter });
    router.push(
      step === 1
        ? "/registry/apply?type=litter&step=2"
        : flowHref("/registry/apply/review", "litter"),
    );
  };

  return (
    <FlowShell>
      <div className="flex flex-col gap-6">
        <BackLink
          href={
            step === 1
              ? "/registry/how-it-works/litter"
              : "/registry/apply?type=litter"
          }
        />
        <FlowHeading
          title="Upload Registration Paperwork"
          subtitle="Fill in the details for the dog"
        />
      </div>

      <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-6">
        {step === 1 ? (
          <div className="flex flex-col gap-3">
            <div className="flex rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
              <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#5850ec]">
                <ClipboardListIcon className="size-4 text-white" />
              </span>
              <div className="px-3">
                <p className="text-xs leading-5 font-semibold text-ink">
                  Litter Registration Package
                </p>
                <p className="max-w-[290px] text-xs leading-5 text-ink-muted">
                  Register your full litter to generate official pedigree
                  registration certificates for each puppy before whelping
                  paperwork deadline.
                </p>
              </div>
            </div>

            <section className="flex flex-col gap-4 py-2">
              <SectionTitle
                aside={
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                    <CheckCircle2Icon className="size-3.5" /> Eligible Breed
                    Check
                  </span>
                }
              >
                1. Breed &amp; Litter Basics
              </SectionTitle>
              <div className="flex flex-col gap-2">
                <span className={label}>
                  <RequiredMark>Breed Selection *</RequiredMark>
                </span>
                <Select
                  value={litter.breed}
                  onValueChange={(v) => patch({ breed: v })}
                >
                  <PillSelectTrigger
                    className={cn(inputCls, "h-[50px]!")}
                    aria-label="Breed selection"
                  >
                    <SelectValue placeholder="Select breed" />
                  </PillSelectTrigger>
                  <SelectContent>
                    {BREEDS.map((b) => (
                      <SelectItem key={b} value={b}>
                        {b === "American Bully"
                          ? "American Bully (Standard / Pocket / XL)"
                          : b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError message={errors.breed} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="litter-dob" className={label}>
                  <RequiredMark>Date of Whelping / Birth *</RequiredMark>
                </label>
                <PillInput
                  id="litter-dob"
                  type="date"
                  className={inputCls}
                  value={litter.dob}
                  max={new Date().toISOString().slice(0, 10)}
                  onChange={(e) => patch({ dob: e.target.value })}
                  aria-invalid={!!errors.dob}
                />
                <FieldError message={errors.dob} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="litter-id" className={cn(label, "text-ink")}>
                  Litter Identifier or Kennel Prefix
                </label>
                <PillInput
                  id="litter-id"
                  className={inputCls}
                  placeholder="Ironclad Bullys Spring 2024"
                  value={litter.identifier}
                  onChange={(e) => patch({ identifier: e.target.value })}
                />
              </div>
            </section>

            <section className="flex flex-col gap-4 border-t border-slate-100 py-4">
              <SectionTitle>2. Sire &amp; Dam (Parentage)</SectionTitle>
              <ParentCard
                kind="sire"
                value={litter.sire}
                onChange={(sire) => patch({ sire })}
                errors={{ name: errors.sireName, reg: errors.sireReg }}
              />
              <ParentCard
                kind="dam"
                value={litter.dam}
                onChange={(dam) => patch({ dam })}
                errors={{ name: errors.damName, reg: errors.damReg }}
              />
            </section>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <section className="flex flex-col gap-4 border-t border-slate-100 py-2">
              <SectionTitle
                aside={
                  <span className="rounded-full bg-lavender px-2.5 py-0.5 text-xs leading-4 font-bold text-[#5850ec]">
                    Total: {litter.puppies.length}{" "}
                    {litter.puppies.length === 1 ? "Puppy" : "Puppies"}
                  </span>
                }
              >
                3. Number of Puppies &amp; Roster
              </SectionTitle>
              <div className="flex gap-2.5">
                {[
                  {
                    label: "Total",
                    value: litter.puppies.length,
                    cls: "border-slate-200 bg-white",
                    text: "text-ink-muted",
                    num: "text-ink",
                  },
                  {
                    label: "Males (M)",
                    value: males,
                    cls: "border-blue-100 bg-blue-50/50",
                    text: "text-blue-600",
                    num: "text-blue-700",
                  },
                  {
                    label: "Females (F)",
                    value: females,
                    cls: "border-pink-100 bg-pink-50/50",
                    text: "text-pink-600",
                    num: "text-pink-700",
                  },
                ].map((c) => (
                  <div
                    key={c.label}
                    className={cn(
                      "flex w-[109px] flex-col items-center rounded-xl border p-3",
                      c.cls,
                    )}
                  >
                    <span
                      className={cn(
                        "text-[11px] leading-[17px] font-semibold",
                        c.text,
                      )}
                    >
                      {c.label}
                    </span>
                    <span className={cn("text-lg leading-7 font-bold", c.num)}>
                      {c.value}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                {litter.puppies.map((p, i) => (
                  <div
                    key={p.id}
                    className="flex flex-col gap-2 rounded-xl border border-slate-200/90 bg-slate-50 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="flex size-5 items-center justify-center rounded-full bg-slate-200 text-[11px] font-bold text-slate-700">
                          {i + 1}
                        </span>
                        <span className="text-xs leading-4 font-bold text-ink">
                          Puppy #{i + 1}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex rounded-lg bg-slate-200/80 p-0.5">
                          {(["Male", "Female"] as const).map((s) => (
                            <button
                              key={s}
                              type="button"
                              aria-pressed={p.sex === s}
                              onClick={() => setPuppy(p.id, { sex: s })}
                              className={cn(
                                "rounded-md px-2.5 py-0.5 text-[11px] leading-[17px] font-semibold transition-colors",
                                p.sex === s
                                  ? cn(
                                      "bg-white",
                                      s === "Male"
                                        ? "text-blue-700"
                                        : "text-pink-700",
                                    )
                                  : "text-ink-muted",
                              )}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                        {litter.puppies.length > 1 && (
                          <button
                            type="button"
                            aria-label={`Remove puppy ${i + 1}`}
                            onClick={() =>
                              patch({
                                puppies: litter.puppies.filter(
                                  (x) => x.id !== p.id,
                                ),
                              })
                            }
                            className="rounded-md p-1 text-ink-muted hover:bg-white hover:text-danger"
                          >
                            <Trash2Icon className="size-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <PillInput
                        aria-label={`Puppy ${i + 1} name or collar`}
                        className="h-[34px] border-slate-200 px-2.5 text-xs font-medium text-ink md:text-xs"
                        placeholder={`Blue Collar - ${p.sex} ${i + 1}`}
                        value={p.name}
                        onChange={(e) =>
                          setPuppy(p.id, { name: e.target.value })
                        }
                        aria-invalid={!!errors[`pup-${p.id}`]}
                      />
                      <PillInput
                        aria-label={`Puppy ${i + 1} color`}
                        className="h-[34px] border-slate-200 px-2.5 text-xs font-medium text-ink md:text-xs"
                        placeholder="Blue Tri"
                        value={p.color}
                        onChange={(e) =>
                          setPuppy(p.id, { color: e.target.value })
                        }
                      />
                    </div>
                    <FieldError message={errors[`pup-${p.id}`]} />
                  </div>
                ))}
                <DashedAddButton
                  tone="muted"
                  onClick={() =>
                    patch({
                      puppies: [
                        ...litter.puppies,
                        {
                          id: `p${Date.now()}`,
                          name: "",
                          color: "",
                          sex: "Male",
                        },
                      ],
                    })
                  }
                >
                  Add Another Puppy
                </DashedAddButton>
                <FieldError message={errors.puppies} />
              </div>
            </section>

            <section className="flex flex-col gap-3 border-t border-slate-100 py-2">
              <SectionTitle>4. Required Photographs / Documents</SectionTitle>
              <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs leading-4 font-bold text-slate-800">
                      <RequiredMark>Litter Verification Photo *</RequiredMark>
                    </p>
                    <p className="mt-1.5 max-w-[220px] text-[11px] leading-[17px] text-ink-muted">
                      Clear photo showing the dam nursing or grouped with all
                      puppies.
                    </p>
                  </div>
                  <span className="rounded bg-[#e7d9f7] px-2 py-0.5 text-[10px] leading-[15px] font-semibold text-brand">
                    Required
                  </span>
                </div>
                {litter.groupPhoto ? (
                  <FilePreviewItem
                    file={litter.groupPhoto}
                    onRemove={() => patch({ groupPhoto: undefined })}
                  />
                ) : (
                  <div
                    className={cn(
                      "flex flex-col items-center gap-0.5 rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 p-4 text-center",
                      errors.photo && "border-danger/50",
                    )}
                  >
                    <span className="flex size-10 items-center justify-center rounded-full bg-white">
                      <CameraIcon className="size-5 text-brand" />
                    </span>
                    <p className="pt-1.5 text-xs font-semibold text-slate-700">
                      Attach Group Litter Photo
                    </p>
                    <p className="text-[11px] text-slate-400">
                      JPG, PNG, or HEIC up to 15MB
                    </p>
                    <div className="mt-3 flex flex-wrap justify-center gap-2">
                      <button
                        type="button"
                        onClick={photoPicker.openCamera}
                        className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <CameraIcon className="size-3.5" /> Take Photo
                      </button>
                      <button
                        type="button"
                        onClick={photoPicker.open}
                        className="rounded-lg bg-[#5850ec] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#4b43d6]"
                      >
                        Choose from Phone
                      </button>
                    </div>
                  </div>
                )}
                <FieldError message={errors.photo} />
                {photoPicker.inputs}
              </div>
            </section>
          </div>
        )}

        <div className="flex">
          <ContinueButton type="submit" />
        </div>
      </form>
    </FlowShell>
  );
}
