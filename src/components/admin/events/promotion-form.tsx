"use client";

import { ArrowLeftIcon, CheckIcon, ImageIcon, XIcon } from "lucide-react";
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
import {
  PREPUBLICATION_CHECKLIST,
  PROMOTION_CATEGORIES,
  type Promotion,
  type PromotionCategory,
  PUBLISHING_STEPS,
} from "@/lib/mock/admin-events";
import { cn } from "@/lib/utils";

import { addPromotion, nextPromotionId, updatePromotion } from "./store";

type Values = {
  title: string;
  category: PromotionCategory | "";
  organizer: string;
  contactEmail: string;
  overview: string;
  activities: string;
  benefits: string;
  website: string;
  date: string;
  venue: string;
};

type Field = keyof Values;
const REQUIRED: Field[] = [
  "title",
  "category",
  "organizer",
  "contactEmail",
  "overview",
  "activities",
  "benefits",
  "website",
  "date",
  "venue",
];

function validate(v: Values, cover: string | undefined, full: boolean) {
  const e: Partial<Record<Field | "cover", string>> = {};
  if (!v.title.trim()) e.title = "Event title is required.";
  if (!full) return e;
  for (const f of REQUIRED)
    if (!String(v[f]).trim()) e[f] = "This field is required.";
  if (v.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.contactEmail))
    e.contactEmail = "Enter a valid email address.";
  if (v.website && !/^https?:\/\/\S+\.\S+/.test(v.website))
    e.website = "Enter a full URL starting with https://";
  if (!cover) e.cover = "An event cover or flyer is required.";
  return e;
}

const today = () =>
  new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

/** Create Promotion Listing (44551:41019). Pass `initial` to edit an existing draft. */
export function PromotionForm({
  initial,
  onDone,
}: {
  initial?: Promotion;
  onDone?: () => void;
}) {
  const router = useRouter();
  const [v, setV] = React.useState<Values>({
    title: initial?.title ?? "",
    category: initial?.category ?? "",
    organizer: initial?.organizer ?? "",
    contactEmail: initial?.contactEmail ?? "",
    overview: initial?.overview ?? "",
    activities: initial?.activities ?? "",
    benefits: initial?.benefits ?? "",
    website: initial?.website ?? "",
    date: initial?.date ?? "",
    venue: initial?.venue ?? "",
  });
  const [cover, setCover] = React.useState<
    { name: string; url: string } | undefined
  >(
    initial?.cover
      ? { name: initial.cover.split("/").pop() ?? "cover", url: initial.cover }
      : undefined,
  );
  const [gallery, setGallery] = React.useState<{ name: string; url: string }[]>(
    [],
  );
  const [errors, setErrors] = React.useState<ReturnType<typeof validate>>({});
  const [checks, setChecks] = React.useState<boolean[]>(
    PREPUBLICATION_CHECKLIST.map(() => false),
  );

  const set = (f: Field) => (val: string) => {
    setV((s) => ({ ...s, [f]: val }));
    if (errors[f]) setErrors((e) => ({ ...e, [f]: undefined }));
  };

  function save(submit: boolean) {
    const e = validate(v, cover?.url, submit);
    setErrors(e);
    if (Object.values(e).some(Boolean)) {
      toast.error(
        submit
          ? "Complete the required fields before sending for review."
          : "Add an event title to save a draft.",
      );
      return;
    }
    const data: Omit<Promotion, "id" | "submitted"> = {
      title: v.title.trim(),
      category: (v.category || "Dog show") as PromotionCategory,
      organizer: v.organizer.trim(),
      organizerVerified: false,
      contactEmail: v.contactEmail.trim(),
      overview: v.overview.trim(),
      activities: v.activities.trim(),
      benefits: v.benefits.trim(),
      website: v.website.trim(),
      date: v.date.trim(),
      venue: v.venue.trim(),
      cover: cover?.url,
      gallery: gallery.map((g) => g.url),
      status: submit ? "Pending Review" : "Draft",
    };
    if (initial) {
      updatePromotion(initial.id, data);
      toast.success(
        submit ? "Promotion sent to the review queue." : "Draft saved.",
      );
      onDone?.();
      return;
    }
    const id = nextPromotionId();
    addPromotion({ ...data, id, submitted: today() });
    toast.success(
      submit ? "Promotion sent to the review queue." : "Draft saved.",
    );
    router.push(submit ? "/admin/events/queue" : `/admin/events/${id}`);
  }

  return (
    <form
      className="@container mx-auto max-w-[1121px]"
      onSubmit={(e) => {
        e.preventDefault();
        save(true);
      }}
      noValidate
    >
      {initial ? (
        <button
          type="button"
          onClick={onDone}
          className="inline-flex items-center gap-2 text-[13px] font-medium text-brand hover:underline"
        >
          <ArrowLeftIcon className="size-3.5" /> Back to promotion
        </button>
      ) : (
        <Link
          href="/admin/events"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-brand hover:underline"
        >
          <ArrowLeftIcon className="size-3.5" /> Event Promotion Management
        </Link>
      )}
      <h1 className="mt-3 text-[25px] font-bold text-ink">
        {initial ? "Edit Promotion Draft" : "Create Promotion Listing"}
      </h1>
      <p className="mt-1.5 text-sm text-ink-muted">
        Prepare an organizer-provided event promotion. Publication requires an
        approved review decision.
      </p>
      <p className="mt-5 hidden rounded-lg bg-lavender-soft px-3.5 py-3 text-[13px] text-brand @5xl:block">
        Bully Pedex promotes third-party events only. It does not run events,
        process ticket payments or manage attendees.
      </p>

      {/* Container queries: desktop sidebar at ≥1024px content width, narrower tablet sidebar from 768px. */}
      <div className="mt-5 grid gap-4 @3xl:grid-cols-[minmax(0,1fr)_308px] @5xl:mt-4 @5xl:grid-cols-[minmax(0,1fr)_380px] @5xl:gap-5">
        <div className="space-y-4">
          <Card title="01  Organizer & Event Information">
            <TextField
              id="title"
              label="Event title *"
              placeholder="Enter the official event title"
              value={v.title}
              onChange={set("title")}
              error={errors.title}
            />
            <div className="space-y-2">
              <FieldLabel htmlFor="category">Category *</FieldLabel>
              <Select value={v.category} onValueChange={set("category")}>
                <SelectTrigger
                  id="category"
                  aria-invalid={!!errors.category}
                  className="w-full rounded-lg border-[#e4e2ec] bg-[#fafafc] px-3.5 text-[13px] data-[size=default]:h-11"
                >
                  <SelectValue placeholder="Select show, meetup, training or workshop" />
                </SelectTrigger>
                <SelectContent>
                  {PROMOTION_CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <ErrorText>{errors.category}</ErrorText>
            </div>
            <div className="grid gap-4 @xl:grid-cols-2 @xl:gap-x-3.5 @5xl:gap-8">
              <TextField
                id="organizer"
                label="Organizer name *"
                placeholder="Independent event organizer"
                value={v.organizer}
                onChange={set("organizer")}
                error={errors.organizer}
              />
              <TextField
                id="contactEmail"
                type="email"
                label="Organizer contact email *"
                placeholder="organizer@example.com"
                value={v.contactEmail}
                onChange={set("contactEmail")}
                error={errors.contactEmail}
              />
            </div>
          </Card>

          <Card title="02  Promotion Content">
            <TextField
              area
              id="overview"
              label="Event overview *"
              placeholder="Describe the event, purpose and audience"
              value={v.overview}
              onChange={set("overview")}
              error={errors.overview}
            />
            <TextField
              area
              id="activities"
              label="Activities & highlights *"
              placeholder="Describe the displays, meetups and planned activities"
              value={v.activities}
              onChange={set("activities")}
              error={errors.activities}
            />
            <TextField
              area
              id="benefits"
              label="Why attend? · Benefits *"
              placeholder="Explain visitor advantages and unique experiences"
              value={v.benefits}
              onChange={set("benefits")}
              error={errors.benefits}
            />
          </Card>

          <Card title="03  Organizer-Provided Details">
            <TextField
              id="website"
              type="url"
              label="Official event website *"
              placeholder="https://organizer.example/events/show"
              value={v.website}
              onChange={set("website")}
              error={errors.website}
            />
            <div className="grid gap-4 @xl:grid-cols-2 @xl:gap-x-3.5 @5xl:gap-8">
              <TextField
                id="date"
                label="Date and time *"
                placeholder="Organizer-confirmed date / time"
                value={v.date}
                onChange={set("date")}
                error={errors.date}
              />
              <TextField
                id="venue"
                label="Venue & location *"
                placeholder="Full venue and address"
                value={v.venue}
                onChange={set("venue")}
                error={errors.venue}
              />
            </div>
          </Card>

          <Card title="04  Creative Assets">
            <div className="grid gap-4 @xl:grid-cols-2 @xl:gap-x-3.5 @5xl:gap-8">
              <UploadBox
                label="Event cover or flyer *"
                files={cover ? [cover] : []}
                error={errors.cover}
                onFiles={(f) => {
                  setCover(f[0]);
                  setErrors((e) => ({ ...e, cover: undefined }));
                }}
                onRemove={() => setCover(undefined)}
              />
              <UploadBox
                label="Optional event photo gallery"
                multiple
                files={gallery}
                onFiles={(f) => setGallery((g) => [...g, ...f])}
                onRemove={(name) =>
                  setGallery((g) => g.filter((x) => x.name !== name))
                }
              />
            </div>
          </Card>
        </div>

        <aside className="flex flex-col gap-4">
          <SideCard title="Pre-publication Checklist">
            <ul className="space-y-4 @5xl:space-y-[30px]">
              {PREPUBLICATION_CHECKLIST.map((c, i) => (
                <li key={c}>
                  <CheckCircle
                    checked={checks[i]}
                    onToggle={() =>
                      setChecks((s) => s.map((x, k) => (k === i ? !x : x)))
                    }
                    label={c}
                  />
                </li>
              ))}
            </ul>
            <p className="mt-6 hidden text-[11px] text-ink-muted @5xl:block">
              These are review requirements, not completed verification results.
            </p>
          </SideCard>
          <section className="min-h-[156px] rounded-xl border border-[#e4def9] bg-lavender p-4 @5xl:min-h-[196px] @5xl:bg-lavender-soft">
            <h2 className="text-lg font-semibold text-brand">
              Organizer Responsibilities
            </h2>
            <p className="mt-4 text-[13px] leading-6 text-ink">
              The organizer hosts and operates the event, manages registration
              and fees, confirms venue/safety, and supplies accurate promotional
              materials. Bully Pedex only publishes approved promotions.
            </p>
          </section>
          <SideCard title="Approval & Publishing" className="hidden @5xl:block">
            <ol className="space-y-5 text-xs text-ink-muted">
              {PUBLISHING_STEPS.map((s, i) => (
                <li
                  key={s}
                  className={cn(i === (initial ? 0 : 1) && "text-brand")}
                >
                  {i + 1}. {s}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[10.5px] text-ink-muted">
              Only authorized admins should approve, schedule, publish, or
              expire promotions.
            </p>
          </SideCard>
          <SideCard
            title="Current Listing Status"
            className="hidden @5xl:block"
          >
            <span className="inline-flex rounded-md bg-lavender px-3 py-1.5 text-[11px] font-semibold text-brand">
              DRAFT • NOT PUBLIC
            </span>
            <p className="mt-3 text-[11.5px] leading-5 text-ink-muted">
              Nothing is published until the promotion is approved and
              scheduled. Every change is recorded in the audit log.
            </p>
          </SideCard>
          <section className="rounded-xl border border-[#e8e6f0] bg-white p-4">
            <h2 className="text-sm font-semibold text-ink">
              Promotion Visibility Window
            </h2>
            <div className="mt-2.5 flex justify-between text-[11px] text-ink-muted">
              <span>START · TBA</span>
              <span>END / EXPIRY · TBA</span>
            </div>
            <p className="mt-2 text-[10.5px] text-ink-muted">
              Set publication dates after approval.
            </p>
          </section>
        </aside>
      </div>

      <div className="mt-5 flex flex-col gap-4 rounded-xl border border-[#e8e6f0] bg-white p-4 @3xl:flex-row @3xl:items-center @3xl:justify-between">
        <p className="text-xs text-ink-muted">
          Required fields are marked with *. Drafts stay private.
        </p>
        <div className="grid grid-cols-1 gap-3 @xl:grid-cols-3 @3xl:flex @3xl:gap-3.5">
          {initial ? (
            <button type="button" onClick={onDone} className={btn.outline}>
              Cancel
            </button>
          ) : (
            <Link href="/admin/events" className={btn.outline}>
              Cancel
            </Link>
          )}
          <button
            type="button"
            onClick={() => save(false)}
            className={btn.primary}
          >
            Save Draft
          </button>
          <button type="submit" className={btn.soft}>
            Send for Review
          </button>
        </div>
      </div>
    </form>
  );
}

const btn = {
  outline:
    "inline-flex h-[50px] items-center justify-center rounded-lg border border-[#e4e2ec] bg-white px-8 text-sm font-semibold text-brand hover:bg-lavender-soft @3xl:w-[120px] @5xl:w-[130px]",
  primary:
    "inline-flex h-[50px] items-center justify-center rounded-lg bg-brand px-8 text-sm font-semibold text-white hover:bg-brand-hover @3xl:w-[150px] @5xl:w-[172px]",
  soft: "inline-flex h-[50px] items-center justify-center rounded-lg border-2 border-brand bg-lavender px-6 text-sm font-semibold text-brand hover:bg-[#e2dcff] @3xl:w-[180px] @5xl:w-[218px]",
};

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4 rounded-xl border border-[#e8e6f0] bg-white p-4 @5xl:p-5">
      <h2 className="text-[19px] font-semibold whitespace-pre text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}

function SideCard({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-xl border border-[#e8e6f0] bg-white p-4",
        className,
      )}
    >
      <h2 className="mb-5 text-lg font-semibold text-ink">{title}</h2>
      {children}
    </section>
  );
}

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-semibold text-ink">
      {children}
    </label>
  );
}

function ErrorText({ children }: { children?: string }) {
  return children ? <p className="text-xs text-danger">{children}</p> : null;
}

function TextField({
  id,
  label,
  placeholder,
  value,
  onChange,
  error,
  area,
  type = "text",
}: {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  area?: boolean;
  type?: string;
}) {
  const cls = cn(
    "w-full rounded-lg border bg-[#fafafc] px-3.5 text-[13px] text-ink outline-none placeholder:text-ink-muted focus:border-brand",
    error ? "border-danger" : "border-[#e4e2ec]",
  );
  return (
    <div className="space-y-2">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {area ? (
        <textarea
          id={id}
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={!!error}
          className={cn(cls, "min-h-[86px] resize-y py-3")}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={!!error}
          className={cn(cls, "h-11")}
        />
      )}
      <ErrorText>{error}</ErrorText>
    </div>
  );
}

export function CheckCircle({
  checked,
  onToggle,
  label,
}: {
  checked: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={checked}
      onClick={onToggle}
      className="flex w-full items-start gap-3 text-left text-[12.5px] text-ink"
    >
      <span
        className={cn(
          "mt-0.5 grid size-[15px] shrink-0 place-items-center rounded-full border",
          checked
            ? "border-brand bg-brand text-white"
            : "border-[#c9c6d6] bg-white",
        )}
      >
        {checked ? <CheckIcon className="size-2.5" strokeWidth={3} /> : null}
      </span>
      {label}
    </button>
  );
}

function UploadBox({
  label,
  files,
  onFiles,
  onRemove,
  multiple,
  error,
}: {
  label: string;
  files: { name: string; url: string }[];
  onFiles: (f: { name: string; url: string }[]) => void;
  onRemove: (name: string) => void;
  multiple?: boolean;
  error?: string;
}) {
  const ref = React.useRef<HTMLInputElement>(null);
  return (
    <div className="space-y-2">
      <div
        className={cn(
          "rounded-lg border bg-lavender-soft p-3",
          error ? "border-danger" : "border-[#e4def9]",
        )}
      >
        <button
          type="button"
          onClick={() => ref.current?.click()}
          className="w-full text-left"
        >
          <p className="text-[13px] font-semibold text-brand">{label}</p>
          <p className="mt-1 text-xs text-ink-muted">
            Upload approved event media
          </p>
          {files.length === 0 ? (
            <p className="mt-1 text-[10.5px] text-ink-muted">
              No file selected · JPG, PNG or PDF
            </p>
          ) : null}
        </button>
        {files.length ? (
          <ul className="mt-2 space-y-1">
            {files.map((f) => (
              <li
                key={f.name}
                className="flex items-center gap-2 text-[11px] text-ink"
              >
                <ImageIcon className="size-3.5 text-brand" />
                <span className="min-w-0 flex-1 truncate">{f.name}</span>
                <button
                  type="button"
                  aria-label={`Remove ${f.name}`}
                  onClick={() => onRemove(f.name)}
                  className="text-ink-muted hover:text-danger"
                >
                  <XIcon className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <input
          ref={ref}
          type="file"
          accept="image/*,.pdf"
          multiple={multiple}
          className="hidden"
          onChange={(e) => {
            const list = Array.from(e.target.files ?? []).map((f) => ({
              name: f.name,
              url: URL.createObjectURL(f),
            }));
            if (list.length) onFiles(list);
            e.target.value = "";
          }}
        />
      </div>
      <ErrorText>{error}</ErrorText>
    </div>
  );
}
