"use client";

import {
  Award,
  ChevronLeft,
  CloudUpload,
  Dog,
  Info,
  MapPin,
  PawPrint,
  Play,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { BREEDS } from "@/lib/mock/core";
import {
  type ListingCategory,
  type MyListing,
  PLAN_LIMITS,
} from "@/lib/mock/marketplace-dashboard";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { DASH, sellerTier } from "./shell";
import { useDashboard } from "./store";
import { DCard, EmptyState } from "./ui";

const TYPES: {
  value: ListingCategory;
  label: string;
  icon: React.ElementType;
}[] = [
  { value: "Dog", label: "Dog", icon: Dog },
  { value: "Puppy", label: "Puppy", icon: PawPrint },
  { value: "Stud Service", label: "Stud Service", icon: Award },
];
const GENDERS = ["Male (Stud)", "Male", "Female"];
const AGES = [
  "8 weeks",
  "3 months",
  "6 months",
  "1 year",
  "2 years",
  "3 years",
  "4 years",
  "5+ years",
];
const AVAILABILITY = [
  "Available for booking",
  "Available now",
  "Reserved",
  "Coming soon",
];
const DESCRIPTION_MAX = 1000;

type Photo = { id: string; url: string; name: string };
type Doc = { id: string; name: string; size: string };

type Form = {
  category: ListingCategory;
  name: string;
  breed: string;
  gender: string;
  age: string;
  location: string;
  price: string;
  availability: string;
  description: string;
};

const EMPTY: Form = {
  category: "Stud Service",
  name: "",
  breed: "",
  gender: "",
  age: "",
  location: "",
  price: "",
  availability: "",
  description: "",
};

type Errors = Partial<Record<keyof Form | "photos", string>>;

function validate(f: Form, photos: Photo[]): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Enter the dog's name";
  if (!f.breed) e.breed = "Select a breed";
  if (!f.gender) e.gender = "Select a gender";
  if (!f.age) e.age = "Select an age";
  if (!f.location.trim()) e.location = "Enter a location";
  const price = Number(f.price.replace(/,/g, ""));
  if (!f.price.trim() || Number.isNaN(price) || price <= 0)
    e.price = "Enter a valid price";
  if (!f.availability) e.availability = "Select availability";
  if (f.description.trim().length < 20)
    e.description = "Describe the dog in at least 20 characters";
  if (photos.length === 0) e.photos = "Add at least one photo";
  return e;
}

const fileSize = (bytes: number) =>
  bytes > 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-xs leading-4 font-semibold tracking-wide text-slate-700 uppercase"
    >
      {children}
    </label>
  );
}

function FieldError({ msg }: { msg?: string }) {
  return msg ? <p className="mt-1 text-xs text-danger">{msg}</p> : null;
}

const inputCls =
  "h-[42px] w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-ink outline-none placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/15 aria-invalid:border-danger";

function SelectField({
  id,
  value,
  onChange,
  options,
  placeholder,
  invalid,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  placeholder: string;
  invalid?: boolean;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        id={id}
        aria-invalid={invalid || undefined}
        className="h-[42px]! w-full rounded-lg border-slate-200 bg-slate-50 px-4 text-sm text-ink shadow-none"
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function Dropzone({
  label,
  onFiles,
  accept,
  multiple,
  disabled,
  onDisabledClick,
}: {
  label: string;
  onFiles: (files: FileList) => void;
  accept: string;
  multiple?: boolean;
  disabled?: boolean;
  onDisabledClick?: () => void;
}) {
  const ref = React.useRef<HTMLInputElement>(null);
  const [over, setOver] = React.useState(false);
  return (
    <button
      type="button"
      onClick={() => (disabled ? onDisabledClick?.() : ref.current?.click())}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        if (disabled) onDisabledClick?.();
        else if (e.dataTransfer.files.length) onFiles(e.dataTransfer.files);
      }}
      className={cn(
        "flex h-[98px] w-full items-center justify-center rounded-xl border-2 border-dashed bg-lavender text-xs font-semibold text-brand transition-colors",
        over ? "border-brand" : "border-brand/30",
        disabled && "cursor-not-allowed opacity-60",
      )}
    >
      <span className="text-base leading-4">+</span>
      <span className="ml-1">{label}</span>
      <input
        ref={ref}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) onFiles(e.target.files);
          e.target.value = "";
        }}
      />
    </button>
  );
}

export function CreateListingForm() {
  const router = useRouter();
  const params = useSearchParams();
  const editId = params.get("edit");
  const { user } = useSession();
  const { listings, addListing, updateListing } = useDashboard();
  const editing = editId ? listings.find((l) => l.id === editId) : undefined;

  const tier = sellerTier(user);
  const limits = PLAN_LIMITS[tier];

  const [form, setForm] = React.useState<Form>(() =>
    editing
      ? {
          category: editing.category,
          name: editing.name,
          breed: (BREEDS as readonly string[]).includes(editing.breed)
            ? editing.breed
            : "",
          gender:
            editing.category === "Stud Service" ? "Male (Stud)" : editing.sex,
          age: editing.age,
          location: editing.location,
          price: editing.price.toLocaleString("en-US"),
          availability: editing.availability,
          description: editing.description.join("\n\n"),
        }
      : EMPTY,
  );
  const [photos, setPhotos] = React.useState<Photo[]>(() =>
    editing
      ? editing.photos.map((url, i) => ({
          id: `p${i}`,
          url,
          name: `Photo ${i + 1}`,
        }))
      : [],
  );
  const [video, setVideo] = React.useState<string | null>(null);
  const [docs, setDocs] = React.useState<Doc[]>(() =>
    editing
      ? editing.healthReports.map((r, i) => ({
          id: `d${i}`,
          name: r.name,
          size: r.meta.split(" • ")[0],
        }))
      : [],
  );
  const [errors, setErrors] = React.useState<Errors>({});
  const [submitted, setSubmitted] = React.useState(false);
  const docInput = React.useRef<HTMLInputElement>(null);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    const next = { ...form, [key]: value };
    setForm(next);
    if (submitted) setErrors(validate(next, photos));
  };

  const limitReached = photos.length >= limits.photos;
  const ageOptions =
    form.age && !AGES.includes(form.age) ? [form.age, ...AGES] : AGES;

  const addPhotos = (files: FileList) => {
    const room = limits.photos - photos.length;
    const images = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (room <= 0) {
      toast.error(
        `You've reached the ${limits.photos}-photo limit for the ${tier} plan.`,
      );
      return;
    }
    if (images.length > room)
      toast.warning(
        `Only ${room} more photo${room === 1 ? "" : "s"} allowed on the ${tier} plan.`,
      );
    const added = images.slice(0, room).map((f) => ({
      id: `${f.name}-${f.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
      url: URL.createObjectURL(f),
      name: f.name,
    }));
    const next = [...photos, ...added];
    setPhotos(next);
    if (submitted) setErrors(validate(form, next));
  };

  const removePhoto = (id: string) => {
    const next = photos.filter((p) => p.id !== id);
    setPhotos(next);
    if (submitted) setErrors(validate(form, next));
  };

  const addDocs = (files: FileList) => {
    const valid = Array.from(files).filter((f) => f.size <= 10 * 1024 * 1024);
    if (valid.length < files.length)
      toast.error("Some files are larger than 10 MB and were skipped.");
    setDocs((prev) => [
      ...prev,
      ...valid.map((f) => ({
        id: `${f.name}-${f.lastModified}`,
        name: f.name,
        size: fileSize(f.size),
      })),
    ]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(form, photos);
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast.error("Please complete the required fields.");
      return;
    }
    const price = Number(form.price.replace(/,/g, ""));
    const sex = form.gender.startsWith("Male") ? "Male" : "Female";
    const reports = docs.map((d) => ({
      name: d.name,
      issuer: "Uploaded by you",
      meta: `${d.size} • Pending verification`,
    }));
    const shared = {
      name: form.name.trim(),
      category: form.category,
      breed: form.breed,
      variety: form.breed,
      sex: sex as "Male" | "Female",
      location: form.location.trim(),
      price,
      priceLabel:
        form.category === "Stud Service" ? "STUD FEE" : "LISTING PRICE",
      availability: form.availability,
      description: form.description
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean),
      photos: photos.map((p) => p.url),
      healthReports: reports,
    };
    if (editing) {
      updateListing(editing.id, {
        ...shared,
        age: form.age || editing.age,
        status:
          editing.status === "Rejected" ? "Pending Approval" : editing.status,
      });
      toast.success(`${shared.name} updated`);
      router.push(`${DASH}/listings/${editing.id}`);
      return;
    }
    const listing: MyListing = {
      ...shared,
      id: `${shared.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`,
      status: "Pending Approval",
      color: "—",
      pattern: "—",
      age: form.age,
      dateOfBirth: "—",
      bpkcId: `BPKC-${String(Math.floor(Math.random() * 900000) + 100000)}`,
      views: 0,
      viewsTrend: 0,
      inquiries: 0,
      unreadInquiries: 0,
      saves: 0,
      verifiedStud: false,
      visible: false,
      featured: false,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    addListing(listing);
    toast.success("Listing submitted for review", {
      description: "Status: Pending Approval",
    });
    router.push(`${DASH}/listings`);
  };

  const backToListings = (
    <Button asChild className="bg-brand hover:bg-brand-hover">
      <Link href={`${DASH}/listings`}>Back to My Listings</Link>
    </Button>
  );
  if (editId && !editing)
    return (
      <EmptyState
        title="Listing not found"
        body="This listing no longer exists or the link is out of date."
        action={backToListings}
      />
    );
  const activeCount = listings.filter((l) => l.status === "Active").length;
  if (!editing && activeCount >= limits.listings)
    return (
      <EmptyState
        title={`You've reached the ${limits.listings}-listing limit of the ${tier} plan`}
        body="Archive an active listing or upgrade your plan to add another one."
        action={
          <div className="flex flex-wrap justify-center gap-2">
            <Button asChild variant="outline">
              <Link href={`${DASH}/listings`}>Back to My Listings</Link>
            </Button>
            <Button asChild className="bg-brand hover:bg-brand-hover">
              <Link href={`${DASH}/subscription`}>View Plans</Link>
            </Button>
          </div>
        }
      />
    );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div>
        <h1 className="text-2xl leading-8 font-semibold text-ink">
          {editing ? `Edit ${editing.name}` : "Create New Listing"}
        </h1>
        <p className="mt-1 text-xs text-ink-muted">
          List your puppy, adult dog, or stud service to reach thousands of
          verified enthusiasts &amp; buyers.
        </p>
      </div>

      {/* Section 1: listing type */}
      <DCard className="space-y-4 p-6">
        <p className="text-sm font-semibold text-ink">
          Listing Category &amp; Type{" "}
          <span className="ml-1 text-xs font-normal text-slate-400">
            (Select what you are offering)
          </span>
        </p>
        <fieldset
          aria-label="Listing type"
          className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1.5"
        >
          {TYPES.map((t) => {
            const active = form.category === t.value;
            const Icon = t.icon;
            return (
              <button
                key={t.value}
                type="button"
                aria-pressed={active}
                onClick={() => set("category", t.value)}
                className={cn(
                  "flex h-10 items-center justify-center gap-2 rounded-lg text-xs font-semibold transition-colors",
                  active
                    ? "bg-white text-brand shadow-sm"
                    : "text-ink-muted hover:text-ink",
                )}
              >
                <Icon
                  className={cn(
                    "size-3.5",
                    active ? "text-brand" : "text-slate-600",
                  )}
                />
                {t.label}
              </button>
            );
          })}
        </fieldset>
      </DCard>

      {/* Section 2: photos & video */}
      <DCard className="space-y-5 p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-ink">
              Photos &amp; Visual Showcase
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              High-resolution photos increase buyer confidence by over 74%.
            </p>
          </div>
          <p className="text-xs font-medium text-ink-muted">
            {photos.length} of {limits.photos} uploaded
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <div>
              <p className="text-sm font-semibold text-gray-900">Photos</p>
              <p className="text-xs text-gray-500">
                Upload up to 15 photos (Premium) or 5 photos (Basic).
              </p>
            </div>
            <Dropzone
              label="Add Photos"
              accept="image/*"
              multiple
              onFiles={addPhotos}
              disabled={limitReached}
              onDisabledClick={() =>
                toast.error(
                  `You've reached the ${limits.photos}-photo limit for the ${tier} plan.`,
                )
              }
            />
            <FieldError msg={errors.photos} />
            {photos.length ? (
              <ul className="flex flex-wrap gap-2">
                {photos.map((p, i) => (
                  <li
                    key={p.id}
                    className="group relative size-[102px] overflow-hidden rounded-lg bg-slate-100"
                  >
                    {/* biome-ignore lint/performance/noImgElement: local blob preview of a selected file */}
                    <img
                      src={p.url}
                      alt={p.name}
                      className="size-full object-cover"
                    />
                    {i === 0 ? (
                      <span className="absolute bottom-1 left-1 rounded bg-brand px-1.5 py-0.5 text-[9px] font-semibold text-white">
                        Cover
                      </span>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => removePhoto(p.id)}
                      aria-label={`Remove ${p.name}`}
                      className="absolute top-1 right-1 flex size-6 items-center justify-center rounded-full bg-black/60 text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <X className="size-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-sm font-semibold text-ink">Video</p>
              <p className="text-xs text-ink-muted">Add 1 video (Premium).</p>
            </div>
            <Dropzone
              label="Add Video"
              accept="video/*"
              disabled={limits.video === 0}
              onDisabledClick={() =>
                toast.error("Videos are available on the Premium plan.")
              }
              onFiles={(files) => {
                setVideo(files[0].name);
                toast.success("Video added");
              }}
            />
            {video ? (
              <div className="flex items-center gap-3">
                <span className="flex h-[100px] w-[116px] items-center justify-center rounded-xl border border-brand/10 bg-lavender text-[#474554]">
                  <Play className="size-6" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-ink">
                    {video}
                  </p>
                  <button
                    type="button"
                    onClick={() => setVideo(null)}
                    className="mt-1 text-xs font-medium text-rose-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
        {tier === "Basic" && limitReached ? (
          <div className="flex flex-col gap-3 rounded-xl border border-brand/15 bg-lavender p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 size-4 shrink-0 text-brand" />
              <div className="text-xs leading-5">
                <p className="font-semibold text-gray-800">
                  You&apos;ve reached your Basic plan&apos;s 5-image limit.
                </p>
                <p className="text-brand">
                  Upgrade to Premium to add up to 15 images and 1 video.
                </p>
              </div>
            </div>
            <Button
              asChild
              size="sm"
              className="h-8 rounded-lg bg-brand text-xs hover:bg-brand-hover"
            >
              <Link href={`${DASH}/subscription`}>Upgrade to Premium</Link>
            </Button>
          </div>
        ) : null}
      </DCard>

      {/* Section 3: core info */}
      <DCard className="space-y-5 p-6">
        <h2 className="text-sm font-semibold text-ink">
          Primary Pedigree Information
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <FieldLabel htmlFor="name">Stud / Dog Name</FieldLabel>
            <input
              id="name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Kingston"
              aria-invalid={!!errors.name || undefined}
              className={inputCls}
            />
            <FieldError msg={errors.name} />
          </div>
          <div>
            <FieldLabel htmlFor="breed">Breed Selection</FieldLabel>
            <SelectField
              id="breed"
              value={form.breed}
              onChange={(v) => set("breed", v)}
              options={BREEDS}
              placeholder="Select breed"
              invalid={!!errors.breed}
            />
            <FieldError msg={errors.breed} />
          </div>
          <div>
            <FieldLabel htmlFor="gender">Gender</FieldLabel>
            <SelectField
              id="gender"
              value={form.gender}
              onChange={(v) => set("gender", v)}
              options={GENDERS}
              placeholder="Select gender"
              invalid={!!errors.gender}
            />
            <FieldError msg={errors.gender} />
          </div>
          <div>
            <FieldLabel htmlFor="age">Age / Age Group</FieldLabel>
            <SelectField
              id="age"
              value={form.age}
              onChange={(v) => set("age", v)}
              options={ageOptions}
              placeholder="Select age"
              invalid={!!errors.age}
            />
            <FieldError msg={errors.age} />
          </div>
          <div>
            <FieldLabel htmlFor="location">Location</FieldLabel>
            <div className="relative">
              <MapPin className="pointer-events-none absolute top-1/2 left-4 size-3.5 -translate-y-1/2 text-slate-400" />
              <input
                id="location"
                value={form.location}
                onChange={(e) => set("location", e.target.value)}
                placeholder="Los Angeles, CA"
                aria-invalid={!!errors.location || undefined}
                className={cn(inputCls, "pl-9")}
              />
            </div>
            <FieldError msg={errors.location} />
          </div>
          <div>
            <FieldLabel htmlFor="price">Stud Fee / Adoption Price</FieldLabel>
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sm text-slate-400">
                $
              </span>
              <input
                id="price"
                inputMode="decimal"
                value={form.price}
                onChange={(e) =>
                  set("price", e.target.value.replace(/[^\d.,]/g, ""))
                }
                placeholder="1,500"
                aria-invalid={!!errors.price || undefined}
                className={cn(inputCls, "pl-8")}
              />
            </div>
            <FieldError msg={errors.price} />
          </div>
          <div className="md:col-span-2">
            <FieldLabel htmlFor="availability">
              Listing Availability State
            </FieldLabel>
            <SelectField
              id="availability"
              value={form.availability}
              onChange={(v) => set("availability", v)}
              options={AVAILABILITY}
              placeholder="Select availability"
              invalid={!!errors.availability}
            />
            <FieldError msg={errors.availability} />
          </div>
          <div className="md:col-span-2">
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="description">
                About &amp; Bloodline Description
              </FieldLabel>
              <span className="mb-2 text-[11px] text-slate-400">
                {form.description.length} characters
              </span>
            </div>
            <Textarea
              id="description"
              value={form.description}
              maxLength={DESCRIPTION_MAX}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Describe temperament, structure, bloodline and health testing…"
              aria-invalid={!!errors.description || undefined}
              className="min-h-[121px] rounded-lg border-slate-200 bg-slate-50 px-4 py-3 text-sm shadow-none"
            />
            <FieldError msg={errors.description} />
          </div>
        </div>
      </DCard>

      {/* Section 4: documents */}
      <DCard className="space-y-5 p-6">
        <div>
          <h2 className="text-sm font-semibold text-ink">
            Upload Health Report &amp; Pedigree Certificate
          </h2>
          <p className="mt-0.5 max-w-md text-xs leading-4 text-slate-400">
            Embark DNA, OFA clearances, and ABKC registration papers boost
            placement speed.
          </p>
        </div>
        <button
          type="button"
          onClick={() => docInput.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files.length) addDocs(e.dataTransfer.files);
          }}
          className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-brand/20 bg-[#faf5ff] px-4 py-8 text-center"
        >
          <span className="flex size-12 items-center justify-center rounded-full bg-white text-brand shadow-sm">
            <CloudUpload className="size-5" />
          </span>
          <span className="mt-3 text-sm font-semibold text-ink">
            Upload Health Report &amp; Pedigree
          </span>
          <span className="mt-1 text-xs text-slate-500">
            Drag &amp; drop or click to browse
          </span>
          <span className="mt-1 text-[11px] text-slate-400">
            Supports JPG, PNG, PDF (Max 10 MB per file)
          </span>
          <input
            ref={docInput}
            type="file"
            multiple
            accept=".pdf,image/png,image/jpeg"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.length) addDocs(e.target.files);
              e.target.value = "";
            }}
          />
        </button>
        {docs.length ? (
          <ul className="grid gap-3 md:grid-cols-2">
            {docs.map((d) => (
              <li
                key={d.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-emerald-100 text-xs font-bold text-emerald-600">
                    {d.name.toLowerCase().endsWith(".pdf") ? "PDF" : "IMG"}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-ink">
                      {d.name}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {d.size} • Uploaded
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setDocs((prev) => prev.filter((x) => x.id !== d.id))
                  }
                  aria-label={`Delete ${d.name}`}
                  className="text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </DCard>

      <div className="flex items-center justify-between gap-3">
        <Button
          asChild
          variant="ghost"
          className="h-[42px] px-4 text-sm text-gray-700"
        >
          <Link
            href={
              editing ? `${DASH}/listings/${editing.id}` : `${DASH}/listings`
            }
          >
            <ChevronLeft className="size-4" />
            Discard
          </Link>
        </Button>
        <Button
          type="submit"
          className="h-10 rounded-lg bg-brand px-5 text-sm font-semibold hover:bg-brand-hover"
        >
          {editing ? "Save Changes" : "Submit Listing for Review"}
        </Button>
      </div>
    </form>
  );
}
