"use client";

import { ImageUpIcon } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  EVENT_CATEGORIES,
  type EventCategory,
  REQUEST_NEXT_STEPS,
  REQUEST_SIDEBAR_RULES,
} from "@/lib/mock/events";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { EventsDirectory } from "./events-directory";
import {
  useIsDesktop,
  usePromotionDraft,
  usePromotionRequests,
} from "./events-store";
import { RequestGatePage } from "./promotion-gate-dialog";
import { PageBackLink, PageEyebrow } from "./promotion-guidelines";

type Values = {
  name: string;
  type: string;
  date: string;
  venue: string;
  organizer: string;
  email: string;
  overview: string;
  website: string;
  activities: string;
  advantages: string;
};
type Errors = Partial<Record<keyof Values | "cover" | "consent", string>>;

const INITIAL: Values = {
  name: "",
  type: "",
  date: "",
  venue: "",
  organizer: "",
  email: "",
  overview: "",
  website: "",
  activities: "",
  advantages: "",
};

const inputCls =
  "w-full rounded-[11px] border-[1.2px] border-[#d6d9e3] bg-white px-4 text-[15px] text-ink outline-none transition-colors placeholder:text-[#737585] focus:border-brand aria-invalid:border-danger";

const todayIso = () => new Date().toLocaleDateString("en-CA");

/** Cover as a small JPEG data URL, so it survives reloads in localStorage (uploads are simulated). */
function coverDataUrl(file: File): Promise<string> {
  return new Promise((resolve) => {
    const img = new window.Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, 720 / img.width);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas
        .getContext("2d")
        ?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve("/event.jpg");
    };
    img.src = url;
  });
}

function validate(
  v: Values,
  cover: File | null,
  consent: boolean,
  hasImage = false,
): Errors {
  const e: Errors = {};
  const req: [keyof Values, string][] = [
    ["name", "Enter the event name"],
    ["type", "Select the event type"],
    ["date", "Select the event date"],
    ["venue", "Enter the venue or location"],
    ["organizer", "Enter the organizer name"],
    ["email", "Enter a contact email"],
    ["overview", "Describe the event"],
    ["website", "Enter the official event website"],
    ["activities", "List the activities and highlights"],
    ["advantages", "Explain why people should attend"],
  ];
  for (const [k, msg] of req) if (!v[k].trim()) e[k] = msg;
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))
    e.email = "Enter a valid email address";
  if (v.website && !/^https?:\/\/\S+\.\S+/.test(v.website))
    e.website = "Enter a full URL starting with https://";
  if (v.date && v.date < todayIso())
    e.date = "The event date must be today or later";
  if (!cover && !hasImage) e.cover = "Upload the event cover or flyer";
  if (!consent) e.consent = "Please confirm the statement above";
  return e;
}

function Field({
  label,
  error,
  htmlFor,
  className,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="block text-base font-semibold text-[#10111a]"
      >
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p className="mt-1.5 text-[13px] font-medium text-danger">{error}</p>
      )}
    </div>
  );
}

function UploadBox({
  id,
  label,
  hint,
  files,
  multiple,
  error,
  tone,
  onFiles,
}: {
  id: string;
  label: string;
  hint: string;
  files: File[];
  multiple?: boolean;
  error?: string;
  tone: "strong" | "soft";
  onFiles: (f: File[]) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className={cn(
          "block cursor-pointer rounded-xl border px-[18px] pt-5 pb-3.5 transition-colors hover:border-brand",
          tone === "strong" ? "bg-lavender" : "bg-[#f5f0fe]",
          error ? "border-danger" : "border-[#b599d9]",
        )}
      >
        <span className="flex items-center gap-2.5 text-[14.2px] font-bold text-ink">
          <ImageUpIcon className="size-6 text-brand" strokeWidth={1.8} />
          {label}
        </span>
        <span className="mt-4 block text-[12.6px] text-[#707582]">{hint}</span>
        <span className="mt-1.5 block truncate text-[11.5px] font-medium text-[#707582]">
          {files.length
            ? files.map((f) => f.name).join(", ")
            : "No file selected"}
        </span>
        <input
          id={id}
          type="file"
          accept="image/*"
          multiple={multiple}
          className="sr-only"
          onChange={(e) =>
            onFiles(Array.from(e.target.files ?? []).slice(0, multiple ? 6 : 1))
          }
        />
      </label>
      {error && (
        <p className="mt-1.5 text-[13px] font-medium text-danger">{error}</p>
      )}
    </div>
  );
}

/** Request Event Promotion — member form (Figma 46610:311). */
function RequestForm({ editId }: { editId: string | null }) {
  const router = useRouter();
  const { draft, save } = usePromotionDraft();
  const { find, upsert } = usePromotionRequests();
  // ?edit=<id>: update a request the reviewers sent back, without paying again.
  const editing = editId ? find(editId) : undefined;
  const source = editing ?? draft;
  const [values, setValues] = React.useState<Values>(INITIAL);
  // Editing, or coming back from the payment step ("Previous"), restores the request details.
  const restored = React.useRef(false);
  React.useEffect(() => {
    if (restored.current || !source) return;
    restored.current = true;
    setValues({
      name: source.title,
      type: source.category,
      date: source.date,
      venue: source.venue,
      organizer: source.organizer,
      email: source.email,
      website: source.website,
      overview: source.overview,
      activities: source.activities ?? "",
      advantages: source.advantages ?? "",
    });
  }, [source]);
  const [cover, setCover] = React.useState<File | null>(null);
  const [gallery, setGallery] = React.useState<File[]>([]);
  const [consent, setConsent] = React.useState(false);
  const [errors, setErrors] = React.useState<Errors>({});
  const [submitting, setSubmitting] = React.useState(false);

  const set =
    (k: keyof Values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [k]: e.target.value }));
      if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
    };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values, cover, consent, !!source?.image);
    setErrors(found);
    if (Object.keys(found).length) {
      toast.error("Please complete the required fields");
      const first = Object.keys(found)[0];
      document.getElementById(`req-${first}`)?.focus();
      return;
    }
    setSubmitting(true);
    const image = cover
      ? await coverDataUrl(cover)
      : (source?.image ?? "/event.jpg");
    const id = editing?.id ?? `req-${Date.now().toString(36)}`;
    const request = {
      id,
      title: values.name.trim(),
      category: values.type as EventCategory,
      date: values.date,
      venue: values.venue.trim(),
      organizer: values.organizer.trim(),
      email: values.email.trim(),
      website: values.website.trim(),
      overview: values.overview.trim(),
      activities: values.activities.trim(),
      advantages: values.advantages.trim(),
      status: "pending" as const,
      submittedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      image,
    };
    if (editing) {
      upsert(request);
      toast.success("Request updated", {
        description: "It has been sent back for review.",
      });
      router.push(`/events/my-promotions/${id}`);
      return;
    }
    save(request);
    router.push("/events/request/payment");
  };

  const err = (k: keyof Errors) => errors[k];

  return (
    <main className="container-site pt-24 pb-16 md:pt-[138px] lg:pb-[92px]">
      <PageBackLink
        href={editing ? `/events/my-promotions/${editing.id}` : "/events"}
      >
        {editing ? "Back to Request Status" : "Back to Events"}
      </PageBackLink>
      <div className="mt-5">
        <PageEyebrow>BULLY PEDEX EVENT PROMOTION</PageEyebrow>
      </div>
      <h1 className="mt-4 text-4xl font-extrabold text-[#12121b] sm:text-[45px] sm:leading-[63px] lg:mt-[17px]">
        {editing ? "Update Promotion Request" : "Request Event Promotion"}
      </h1>
      <p className="mt-1 text-base font-medium text-[#636675] sm:text-lg">
        Request marketing placement for your independent event. All requests are
        reviewed before publication.
      </p>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,779px)_minmax(0,450px)] lg:justify-between">
        <form
          noValidate
          onSubmit={onSubmit}
          className="rounded-[18px] border-[1.2px] border-[#dee0e8] bg-white px-4 pt-6 pb-10 sm:px-7 lg:pb-24"
        >
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-12">
            <Field
              label="Event Name *"
              htmlFor="req-name"
              error={err("name")}
              className="sm:col-span-2"
            >
              <input
                id="req-name"
                value={values.name}
                onChange={set("name")}
                placeholder="Enter your event title"
                aria-invalid={!!err("name")}
                className={cn(inputCls, "h-[54px]")}
              />
            </Field>
            <Field label="Event Type *" htmlFor="req-type" error={err("type")}>
              <Select
                value={values.type}
                onValueChange={(v) => {
                  setValues((x) => ({ ...x, type: v }));
                  setErrors((x) => ({ ...x, type: undefined }));
                }}
              >
                <SelectTrigger
                  id="req-type"
                  aria-invalid={!!err("type")}
                  className="h-[54px]! w-full rounded-[11px] border-[1.2px] border-[#d6d9e3] px-4 text-[15px] shadow-none data-placeholder:text-[#737585]"
                >
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent position="popper">
                  {EVENT_CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Event Date *" htmlFor="req-date" error={err("date")}>
              <input
                id="req-date"
                type="date"
                value={values.date}
                min={todayIso()}
                onChange={set("date")}
                aria-invalid={!!err("date")}
                className={cn(
                  inputCls,
                  "h-[54px]",
                  !values.date && "text-[#737585]",
                )}
              />
            </Field>
            <Field
              label="Venue / Location *"
              htmlFor="req-venue"
              error={err("venue")}
              className="sm:col-span-2"
            >
              <input
                id="req-venue"
                value={values.venue}
                onChange={set("venue")}
                placeholder="City, venue and address"
                aria-invalid={!!err("venue")}
                className={cn(inputCls, "h-[54px]")}
              />
            </Field>
            <Field
              label="Organizer Name *"
              htmlFor="req-organizer"
              error={err("organizer")}
            >
              <input
                id="req-organizer"
                value={values.organizer}
                onChange={set("organizer")}
                placeholder="Name of the event organizer"
                aria-invalid={!!err("organizer")}
                className={cn(inputCls, "h-[54px]")}
              />
            </Field>
            <Field
              label="Contact Email *"
              htmlFor="req-email"
              error={err("email")}
            >
              <input
                id="req-email"
                type="email"
                value={values.email}
                onChange={set("email")}
                placeholder="name@example.com"
                aria-invalid={!!err("email")}
                className={cn(inputCls, "h-[54px]")}
              />
            </Field>
            <Field
              label="Event Overview *"
              htmlFor="req-overview"
              error={err("overview")}
              className="sm:col-span-2"
            >
              <textarea
                id="req-overview"
                value={values.overview}
                onChange={set("overview")}
                placeholder="Describe your event, audience and main purpose"
                aria-invalid={!!err("overview")}
                className={cn(inputCls, "h-[124px] resize-y py-4")}
              />
            </Field>
            <Field
              label="Official event website *"
              htmlFor="req-website"
              error={err("website")}
              className="sm:col-span-2"
            >
              <input
                id="req-website"
                type="url"
                value={values.website}
                onChange={set("website")}
                placeholder="https://your-organizer-site.example/event"
                aria-invalid={!!err("website")}
                className={cn(inputCls, "h-[54px] text-[14.4px]")}
              />
            </Field>
            <Field
              label="Activities & highlights *"
              htmlFor="req-activities"
              error={err("activities")}
              className="sm:col-span-2"
            >
              <textarea
                id="req-activities"
                value={values.activities}
                onChange={set("activities")}
                placeholder="List what visitors can do: showcases, meetups, demonstrations..."
                aria-invalid={!!err("activities")}
                className={cn(
                  inputCls,
                  "h-[94px] resize-y py-[15px] text-[14.4px]",
                )}
              />
            </Field>
            <Field
              label="Advantages / Why attend *"
              htmlFor="req-advantages"
              error={err("advantages")}
              className="sm:col-span-2"
            >
              <textarea
                id="req-advantages"
                value={values.advantages}
                onChange={set("advantages")}
                placeholder="Explain the experience, audience benefits and what makes the event valuable."
                aria-invalid={!!err("advantages")}
                className={cn(
                  inputCls,
                  "h-[94px] resize-y py-[15px] text-[14.4px]",
                )}
              />
            </Field>
          </div>

          <div className="mt-[30px] grid gap-6 sm:grid-cols-2">
            <UploadBox
              id="req-cover"
              label="Event cover / flyer *"
              hint="Upload organizer-approved poster"
              files={cover ? [cover] : []}
              error={err("cover")}
              tone="strong"
              onFiles={(f) => {
                setCover(f[0] ?? null);
                setErrors((x) => ({ ...x, cover: undefined }));
              }}
            />
            <UploadBox
              id="req-gallery"
              label="Event photo gallery (optional)"
              hint="Add up to 6 event images"
              files={gallery}
              multiple
              tone="soft"
              onFiles={setGallery}
            />
          </div>

          <div className="mt-[33px]">
            <label
              htmlFor="req-consent"
              className="flex cursor-pointer items-start gap-3"
            >
              <Checkbox
                id="req-consent"
                checked={consent}
                onCheckedChange={(v) => {
                  setConsent(v === true);
                  setErrors((x) => ({ ...x, consent: undefined }));
                }}
                aria-invalid={!!err("consent")}
                className="mt-1 size-[22px] rounded-[5px] border-[1.6px] border-brand data-[state=checked]:bg-brand [&_svg]:size-4"
              />
              <span className="text-[13.2px] leading-[21px] font-medium text-[#12121b]">
                I confirm I am authorized to promote this independent event, all
                materials are accurate, and the event is not hosted or sponsored
                by another dog registry. I accept content review.
              </span>
            </label>
            {err("consent") && (
              <p className="mt-1.5 text-[13px] font-medium text-danger">
                {err("consent")}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-12 flex h-[52px] w-full items-center rounded-xl bg-brand px-5 text-[15.7px] font-bold text-white transition-colors hover:bg-brand-hover disabled:opacity-60 sm:mt-[72px] sm:w-[320px]"
          >
            {editing
              ? "Save and Resubmit for Review"
              : "Request Promotion Review"}
          </button>
        </form>

        <aside className="space-y-7">
          <div className="rounded-[18px] bg-[#f5efff] p-6 sm:p-[30px]">
            <h2 className="text-[22px] font-bold text-brand">
              Promotion Guidelines
            </h2>
            <ol className="mt-7 space-y-5">
              {REQUEST_SIDEBAR_RULES.map((r, i) => (
                <li
                  key={r}
                  className="text-base leading-6 font-medium text-[#12121b]"
                >
                  {String(i + 1).padStart(2, "0")}&nbsp;&nbsp;&nbsp;{r}
                </li>
              ))}
            </ol>
            <Link
              href="/events/guidelines"
              className="mt-12 inline-block text-base font-bold text-brand hover:underline"
            >
              View Promotion Guidelines&nbsp;&nbsp;↗
            </Link>
          </div>
          <div className="rounded-[18px] border-[1.2px] border-[#dbdee5] bg-white p-6 sm:px-[25px]">
            <h2 className="text-xl font-bold text-brand">
              What happens after you request?
            </h2>
            <ol className="mt-7 space-y-[23px] pb-5">
              {REQUEST_NEXT_STEPS.map((s, i) => (
                <li key={s} className="text-[14.5px] leading-[23px] text-ink">
                  {String(i + 1).padStart(2, "0")}&nbsp;&nbsp;{s}
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-[17px] bg-lavender p-6">
            <h2 className="text-[19px] font-bold text-brand">
              Promoted, not hosted
            </h2>
            <p className="mt-4 text-[14.5px] leading-[23px] text-ink">
              Bully Pedex markets approved events only. The organizer manages
              registration, tickets, fees, dates, venue, safety and event
              operations.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

/** Signed-out account gate: modal over the directory at 1440, a page at 1024/768. */
export function PromotionAccountGate() {
  const isDesktop = useIsDesktop();
  return isDesktop ? (
    <EventsDirectory view="upcoming" gateOpenInitially />
  ) : (
    <RequestGatePage />
  );
}

/** /events/request — member form when signed in, account gate otherwise. */
export function PromotionRequestRoute() {
  const { user, ready } = useSession();
  const editId = useSearchParams().get("edit");
  if (!ready) return <div className="min-h-[70vh] pt-28" aria-busy="true" />;
  if (!user) return <PromotionAccountGate />;
  return <RequestForm key={editId ?? "new"} editId={editId} />;
}
