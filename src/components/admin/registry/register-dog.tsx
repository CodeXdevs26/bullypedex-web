"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon,
  XIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AdminRegistration } from "@/lib/mock/admin";
import {
  BREEDS,
  formatMoney,
  REGISTRATION_PACKAGES,
  type RegistrationType,
} from "@/lib/mock/core";
import { cn } from "@/lib/utils";

import { MissingRecord } from "./missing-record";
import { useRegistrations } from "./store";
import { BackLink } from "./table-kit";
import { formatBytes, type PickedFile, UploadField } from "./upload-field";

const COUNTRIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "Mexico",
  "Australia",
];
const STATES = [
  "Alabama",
  "Arizona",
  "California",
  "Florida",
  "Georgia",
  "Illinois",
  "New York",
  "North Carolina",
  "Ohio",
  "Texas",
  "Washington",
];
const TYPES: RegistrationType[] = ["Single", "Permanent", "Litter"];

type DogForm = {
  type: RegistrationType;
  dogName: string;
  breed: string;
  regName: string;
  regNumber: string;
  front: PickedFile | null;
  back: PickedFile | null;
  extra: PickedFile[];
};

type OwnerForm = {
  ownerName: string;
  email: string;
  country: string;
  state: string;
  city: string;
  street: string;
  zip: string;
};

/** Step 1 inputs are 34px pills; the owner step uses 44px rounded-lg boxes (Figma p16 / p17). */
const inputCls =
  "h-[34px] w-full rounded-full border bg-white px-3 text-sm text-[#1f2937] outline-none placeholder:text-[#9ca3af] focus:border-brand";

function Label({ text, tall }: { text: string; tall?: boolean }) {
  const required = text.endsWith(" *");
  const base = required ? text.slice(0, -2) : text;
  return (
    <span
      className={cn(
        "block",
        tall
          ? "text-sm font-semibold text-ink"
          : "text-base font-medium text-[#374151]",
      )}
    >
      {base}
      {required ? (
        <span className={tall ? "text-ink" : "text-[#ef4444]"}> *</span>
      ) : null}
    </span>
  );
}

function TextField({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  tall,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  tall?: boolean;
}) {
  return (
    <label className={cn("block", tall ? "space-y-2" : "space-y-1.5")}>
      <Label text={label} tall={tall} />
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={cn(
          inputCls,
          tall && "h-11 rounded-lg px-4",
          error ? "border-danger" : "border-[#e5e7eb]",
        )}
      />
      {error ? <span className="text-xs text-danger">{error}</span> : null}
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  error,
  tall,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  error?: string;
  tall?: boolean;
}) {
  return (
    <div className={tall ? "space-y-2" : "space-y-1.5"}>
      <Label text={label} tall={tall} />
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          aria-label={label}
          aria-invalid={!!error}
          className={cn(
            "w-full bg-white text-sm",
            tall
              ? "rounded-lg px-4 data-[size=default]:h-11"
              : "rounded-full data-[size=default]:h-[34px]",
            error ? "border-danger" : "border-[#e5e7eb]",
          )}
        >
          <SelectValue placeholder="Select" />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error ? <span className="text-xs text-danger">{error}</span> : null}
    </div>
  );
}

function Shell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h1 className="text-3xl font-bold text-[#0a2540] sm:text-4xl sm:leading-[44px]">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-2 text-base text-[#6b7280]">{subtitle}</p>
      ) : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

const primaryBtn =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-brand pr-3 pl-[18px] text-base font-medium text-white hover:bg-brand-hover";

function validateDog(f: DogForm & { askName: boolean }) {
  const e: Record<string, string> = {};
  if (f.askName && !f.dogName.trim()) e.dogName = "Dog name is required";
  if (f.askName && !f.breed) e.breed = "Select a breed";
  if (!f.regName.trim()) e.regName = "Current registration name is required";
  if (!f.regNumber.trim())
    e.regNumber = "Current registration number is required";
  if (!f.front) e.front = "Upload the front of the paperwork";
  return e;
}

/** Step 1 (Figma 44638:6951) and the "Edit Dog" screen (44638:9356). */
function DogStep({
  form,
  setForm,
  errors,
  showTypeTabs,
}: {
  form: DogForm;
  setForm: React.Dispatch<React.SetStateAction<DogForm>>;
  errors: Record<string, string>;
  showTypeTabs: boolean;
}) {
  const set = <K extends keyof DogForm>(k: K, v: DogForm[K]) =>
    setForm((f) => ({ ...f, [k]: v }));
  const extraRef = React.useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-3.5">
      {showTypeTabs ? (
        <div
          className="mb-6 flex gap-1"
          role="tablist"
          aria-label="Registration type"
        >
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={form.type === t}
              onClick={() => set("type", t)}
              className={cn(
                "h-7 rounded-full px-3.5 text-xs font-medium",
                form.type === t
                  ? "bg-brand text-white"
                  : "text-[#4b5563] hover:text-ink",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      ) : null}
      {showTypeTabs ? (
        <div className="grid gap-3.5 md:grid-cols-2">
          <TextField
            label="Registered Dog Name *"
            value={form.dogName}
            onChange={(v) => set("dogName", v)}
            error={errors.dogName}
            placeholder="e.g. Ironclads King Titan"
          />
          <SelectField
            label="Breed *"
            value={form.breed}
            onChange={(v) => set("breed", v)}
            options={BREEDS}
            error={errors.breed}
          />
        </div>
      ) : null}
      <TextField
        label="Current Registration Name *"
        value={form.regName}
        onChange={(v) => set("regName", v)}
        error={errors.regName}
        placeholder="ABKC (American Bully Kennel Club)"
      />
      <TextField
        label="Current Registration Number *"
        value={form.regNumber}
        onChange={(v) => set("regNumber", v)}
        error={errors.regNumber}
        placeholder="ABKC-2024-88492X"
      />
      <UploadField
        label="Front of Paperwork"
        required
        value={form.front}
        onChange={(f) => set("front", f)}
        error={errors.front}
      />
      <UploadField
        label="Back of Paperwork (If applicable)"
        value={form.back}
        onChange={(f) => set("back", f)}
      />

      <div className="space-y-2">
        <p className="text-base text-[#374151]">
          <span className="font-medium">Additional Documents</span> (Optional)
        </p>
        <p className="-mt-1 text-xs text-[#4b5563]">
          Upload any supporting documents required for this dog&apos;s
          registration.
        </p>
        {form.extra.length ? (
          <ul className="space-y-2">
            {form.extra.map((d, i) => (
              <li
                key={`${d.name}-${i}`}
                className="flex items-center justify-between rounded-lg border border-[#e5e7eb] px-3 py-2 text-sm"
              >
                <span className="truncate text-ink">
                  {d.name}{" "}
                  <span className="text-xs text-ink-muted">· {d.size}</span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    set(
                      "extra",
                      form.extra.filter((_, j) => j !== i),
                    )
                  }
                  className="grid size-7 place-items-center rounded-full text-ink-muted hover:bg-[#f1f5f9]"
                  aria-label={`Remove ${d.name}`}
                >
                  <XIcon className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <button
          type="button"
          onClick={() => extraRef.current?.click()}
          className="flex h-[34px] w-full items-center justify-center gap-2 rounded-lg border border-[#c7d2fe] bg-[#eef2ff] text-xs font-medium text-brand hover:bg-lavender"
        >
          <PlusIcon className="size-4" />
          Add Document
        </button>
        <input
          ref={extraRef}
          type="file"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f)
              set("extra", [
                ...form.extra,
                { name: f.name, size: formatBytes(f.size) },
              ]);
            e.target.value = "";
          }}
        />
      </div>
    </div>
  );
}

export function RegisterDogFlow({ editId }: { editId?: string }) {
  const router = useRouter();
  const { list, add, update } = useRegistrations();
  const editing = editId ? list.find((r) => r.id === editId) : undefined;

  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [created, setCreated] = React.useState<AdminRegistration | null>(null);
  const [dog, setDog] = React.useState<DogForm>(() => ({
    type: editing?.type ?? "Single",
    dogName: editing?.dogName ?? "",
    breed: editing?.breed ?? "",
    regName: editing ? "ABKC (American Bully Kennel Club)" : "",
    regNumber: editing ? "ABKC-2024-88492X" : "",
    front: editing
      ? { name: `ABKC_Front_${editing.callName}.pdf`, size: "2.4 MB" }
      : null,
    back: editing
      ? { name: `ABKC_Back_${editing.callName}.pdf`, size: "2.1 MB" }
      : null,
    extra: [],
  }));
  const [owner, setOwner] = React.useState<OwnerForm>({
    ownerName: "",
    email: "",
    country: "United States",
    state: "",
    city: "",
    street: "",
    zip: "",
  });

  if (editId && !editing)
    return (
      <MissingRecord
        what="Registration"
        back={{ href: "/admin/registrations", label: "Back to Registrations" }}
      />
    );

  const pkg =
    REGISTRATION_PACKAGES.find((p) => p.type === dog.type) ??
    REGISTRATION_PACKAGES[0];

  const submitDog = (e: React.FormEvent) => {
    e.preventDefault();
    const next = validateDog({ ...dog, askName: !editing });
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please fill in the required fields");
      return;
    }
    if (editing) {
      update(editing.id, { type: dog.type });
      toast.success("Changes saved");
      router.push(`/admin/registrations/${editing.id}`);
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0 });
  };

  const submitOwner = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!owner.ownerName.trim()) next.ownerName = "Owner name is required";
    if (!/^\S+@\S+\.\S+$/.test(owner.email)) next.email = "Enter a valid email";
    if (!owner.country) next.country = "Select a country";
    if (!owner.state) next.state = "Select a state / province";
    if (!owner.city.trim()) next.city = "City is required";
    if (!owner.street.trim()) next.street = "Street address is required";
    if (!/^[A-Za-z0-9 -]{3,10}$/.test(owner.zip.trim()))
      next.zip = "Enter a valid ZIP / postal code";
    setErrors(next);
    if (Object.keys(next).length) return;

    const n = list.length + 1;
    const reg: AdminRegistration = {
      id: `reg_new_${Date.now().toString(36)}`,
      number: `BP-2026-${String(9000 + n).padStart(6, "0")}`,
      bpkcId: `BPKC-00${2000 + n}`,
      dogName: dog.dogName.trim(),
      callName: dog.dogName.trim().split(" ")[0],
      breed: dog.breed,
      sex: "Male",
      dateOfBirth: "—",
      color: "—",
      microchip: "—",
      photo: "/doggo-1.jpg",
      ownerName: owner.ownerName.trim(),
      ownerEmail: owner.email.trim(),
      ownerPhone: "—",
      mailingAddress: `${owner.street}, ${owner.city}, ${owner.state} ${owner.zip}, ${owner.country}`,
      type: dog.type,
      amount: pkg.price,
      paid: true,
      submitted: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      status: "Added by Admin",
      documents: [dog.front, dog.back, ...dog.extra]
        .filter((d): d is PickedFile => !!d)
        .map((d) => ({
          name: d.name,
          label: "Paperwork",
          kind: d.name.toLowerCase().endsWith(".pdf") ? "PDF" : "JPG",
          size: d.size,
        })),
      photos: [
        {
          src: "/doggo-1.jpg",
          title: "Front Photo",
          caption: "Direct Front View",
        },
        {
          src: "/doggo-2.jpg",
          title: "Full Side Profile",
          caption: "Standing Side View",
        },
        {
          src: "/doggo-3.jpg",
          title: "Rear Photo",
          caption: "Direct Rear / Hocks",
        },
      ],
      progress: 2,
    };
    add(reg);
    setCreated(reg);
    setStep(3);
    toast.success(`${reg.dogName} registered`);
    window.scrollTo({ top: 0 });
  };

  if (editing) {
    return (
      <div className="space-y-6">
        <BackLink
          href={`/admin/registrations/${editing.id}`}
          label="Back to Registrations"
        />
        <form onSubmit={submitDog} noValidate className="mt-2">
          <Shell title="Edit Dog" subtitle="Fill in the details for the dog">
            <DogStep
              form={dog}
              setForm={setDog}
              errors={errors}
              showTypeTabs={false}
            />
            <div className="mt-6">
              <button type="submit" className={primaryBtn}>
                Save Changes
                <ChevronRightIcon className="size-4" />
              </button>
            </div>
          </Shell>
        </form>
      </div>
    );
  }

  if (step === 3 && created) {
    return (
      <div>
        <Link
          href="/admin/registrations"
          className="-mt-2 flex w-fit items-center gap-2 text-sm text-[#4b5563] hover:text-brand"
        >
          <ChevronLeftIcon className="size-4" />
          Back
        </Link>
        <section className="mx-auto mt-[58px] max-w-[614px] text-center">
          <Image
            src="/check.png"
            alt=""
            width={112}
            height={112}
            className="mx-auto -my-1.5 size-28"
          />
          <h1 className="mt-6 text-3xl font-bold text-[#0a0a0a] sm:text-[40px] sm:leading-[48px]">
            Payment Successful
          </h1>
          <p className="mt-3 text-base text-[#4b5563]">
            Your payment has been received.
          </p>
          <div className="mt-6 space-y-4 text-left">
            <div className="flex items-center gap-2 rounded-xl border border-[#eef0f4] bg-white px-3.5 py-3.5">
              <Image
                src={created.photo}
                alt=""
                width={72}
                height={65}
                className="h-[65px] w-[72px] rounded-lg object-cover"
              />
              <div>
                <p className="text-lg leading-6 text-ink">{created.dogName}</p>
                <p className="text-xs text-[#4b5563]">
                  {created.type} Registration
                </p>
              </div>
            </div>
            <dl className="overflow-hidden rounded-xl border border-[#eef0f4] bg-white text-sm">
              <div className="flex items-center justify-between gap-4 bg-[#f9fafb] px-5 pt-7 pb-4">
                <dt className="text-[#6b7280]">Registration Type</dt>
                <dd className="font-semibold text-ink">{pkg.title}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[#eef0f4] px-5 py-4">
                <dt className="text-[#6b7280]">Dog</dt>
                <dd className="font-semibold text-ink">{created.dogName}</dd>
              </div>
            </dl>
            <Link
              href="/admin/registrations"
              className="mt-4 flex h-[52px] w-full items-center justify-center rounded-md bg-brand text-base font-medium text-white hover:bg-brand-hover"
            >
              Back to listing
            </Link>
          </div>
        </section>
      </div>
    );
  }

  if (step === 2) {
    const setO = <K extends keyof OwnerForm>(k: K, v: OwnerForm[K]) =>
      setOwner((o) => ({ ...o, [k]: v }));
    const photos = [dog.front, dog.back, ...dog.extra].filter(Boolean).length;
    const editLink = "text-base font-semibold text-[#6c5ce7] hover:underline";
    return (
      <form onSubmit={submitOwner} noValidate className="-mt-3">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="flex items-center gap-2 text-sm text-[#4b5563] hover:text-brand"
        >
          <ChevronLeftIcon className="size-4" />
          Back
        </button>
        <div className="mt-5">
          <Shell
            title="Registration Application"
            subtitle="Fill in the details for the dog"
          >
            <div className="divide-y divide-[#eef0f4]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5">
                <div>
                  <p className="text-sm tracking-[0.04em] text-[#6b7280] uppercase">
                    Registration Package
                  </p>
                  <p className="text-base font-semibold text-ink">
                    {pkg.title.replace("Registration", "Package")}{" "}
                    <span className="text-[#6c5ce7]">
                      {formatMoney(pkg.price)}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className={editLink}
                >
                  Edit
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 py-2.5">
                <div>
                  <p className="text-sm tracking-[0.04em] text-[#6b7280] uppercase">
                    Front Paperwork&nbsp; Photos
                  </p>
                  <p className="text-base font-semibold text-ink">
                    {photos} {photos === 1 ? "photo" : "photos"} uploaded
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className={editLink}
                >
                  Edit
                </button>
              </div>
            </div>

            <h2 className="mt-8 text-2xl font-bold text-[#0a2540]">
              Owner Information
            </h2>
            <p className="mt-2 text-sm text-[#6b7280]">
              Your contact and mailing details.
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <TextField
                tall
                label="Owner Full Name *"
                value={owner.ownerName}
                onChange={(v) => setO("ownerName", v)}
                error={errors.ownerName}
              />
              <TextField
                tall
                type="email"
                label="Email Address *"
                value={owner.email}
                onChange={(v) => setO("email", v)}
                error={errors.email}
              />
            </div>
            <p className="mt-5 text-base font-semibold text-ink">Address</p>
            <div className="mt-2 space-y-4">
              <SelectField
                tall
                label="Country *"
                value={owner.country}
                onChange={(v) => setO("country", v)}
                options={COUNTRIES}
                error={errors.country}
              />
              <SelectField
                tall
                label="State / Province *"
                value={owner.state}
                onChange={(v) => setO("state", v)}
                options={STATES}
                error={errors.state}
              />
              <TextField
                tall
                label="City *"
                value={owner.city}
                onChange={(v) => setO("city", v)}
                error={errors.city}
                placeholder="Austin"
              />
              <TextField
                tall
                label="Street Address *"
                value={owner.street}
                onChange={(v) => setO("street", v)}
                error={errors.street}
                placeholder="123 Main Street"
              />
              <TextField
                tall
                label="ZIP / Postal Code *"
                value={owner.zip}
                onChange={(v) => setO("zip", v)}
                error={errors.zip}
                placeholder="78701"
              />
            </div>
            <div className="mt-6">
              <button type="submit" className={cn(primaryBtn, "h-10")}>
                Continue
                <ChevronRightIcon className="size-4" />
              </button>
            </div>
          </Shell>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-6">
      <BackLink href="/admin/registrations" label="Back to Registrations" />
      <form onSubmit={submitDog} noValidate className="-mt-2">
        <Shell title="Register Dog" subtitle="Fill in the details for the dog">
          <DogStep form={dog} setForm={setDog} errors={errors} showTypeTabs />
          <div className="mt-6">
            <button type="submit" className={primaryBtn}>
              Continue
              <ChevronRightIcon className="size-4" />
            </button>
          </div>
        </Shell>
      </form>
    </div>
  );
}
