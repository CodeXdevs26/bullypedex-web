"use client";

/** "Review application" + owner address (Figma 44089:16056 / 44090:22618 / 44327:6436). */
import { InfoIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  COUNTRIES,
  PHOTO_SLOTS,
  packageFor,
  type RegistrationSlug,
  US_STATES,
} from "@/lib/mock/registry";
import { cn } from "@/lib/utils";
import {
  BackLink,
  ContinueButton,
  FieldError,
  FlowHeading,
  FlowShell,
} from "./flow-ui";
import { type Address, flowHref, useRegistration } from "./registration-store";

const boxInput =
  "h-11 rounded-lg border-slate-200 bg-white px-3.5 text-sm text-ink shadow-none md:text-sm";

function ReviewItem({
  label,
  children,
  editHref,
}: {
  label: string;
  children: React.ReactNode;
  editHref: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#f9fafb] py-1">
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="text-sm leading-[17px] font-medium text-ink-muted uppercase">
          {label}
        </span>
        <div className="text-base leading-5 font-semibold text-ink">
          {children}
        </div>
      </div>
      <Link
        href={editHref}
        className="rounded px-2 py-1 text-base leading-4 font-semibold text-[#6c5ce7] hover:bg-lavender-soft"
      >
        Edit
      </Link>
    </div>
  );
}

export function ReviewApplication({ slug }: { slug: RegistrationSlug }) {
  const router = useRouter();
  const { state, update } = useRegistration();
  const [address, setAddress] = useState<Address>(state.address);
  const [errors, setErrors] = useState<Partial<Record<keyof Address, string>>>(
    {},
  );
  const pkg = packageFor(slug);
  const set = (k: keyof Address, v: string) => {
    setAddress((a) => ({ ...a, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const photoCount = PHOTO_SLOTS.filter((s) => state.photos[s.key]).length;
  const paperCount = [
    state.paperwork.front,
    state.paperwork.back,
    ...state.paperwork.extras,
  ].filter(Boolean).length;
  const backHref =
    slug === "single"
      ? flowHref("/registry/apply/photos", slug)
      : slug === "litter"
        ? "/registry/apply?type=litter&step=2"
        : flowHref("/registry/apply", slug);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!address.country) next.country = "Select a country.";
    if (!address.state) next.state = "Select a state / province.";
    if (!address.city.trim()) next.city = "Enter the city.";
    if (!address.street.trim()) next.street = "Enter the street address.";
    if (!address.zip.trim()) next.zip = "Enter the ZIP / postal code.";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please complete your mailing address.");
      return;
    }
    update({ address });
    router.push(flowHref("/registry/apply/summary", slug));
  };

  const field = (key: keyof Address, label: string, input: React.ReactNode) => (
    <div className="flex flex-col gap-2">
      <span className="text-sm leading-4 font-semibold text-ink">{label}</span>
      {input}
      <FieldError message={errors[key]} />
    </div>
  );

  return (
    <FlowShell>
      <div className="flex flex-col gap-6">
        <BackLink href={backHref} />
        <FlowHeading
          title="Registration Application"
          subtitle="Fill in the details for the dog"
        />
      </div>

      <div className="mt-6 flex flex-col gap-3.5">
        <ReviewItem label="Registration Package" editHref="/registry">
          {pkg.type} Package{" "}
          <span className="ml-2 font-bold text-[#6c5ce7]">${pkg.price}</span>
        </ReviewItem>
        {slug === "single" && (
          <>
            <ReviewItem
              label="Dog Information"
              editHref={flowHref("/registry/apply", slug)}
            >
              {state.dog.name || "—"}{" "}
              <span className="font-normal text-ink-muted">
                {state.dog.breed}
              </span>
            </ReviewItem>
            <ReviewItem
              label="Dog Photos"
              editHref={flowHref("/registry/apply/photos", slug)}
            >
              {photoCount} photo{photoCount === 1 ? "" : "s"} uploaded
            </ReviewItem>
          </>
        )}
        {slug === "permanent" && (
          <ReviewItem
            label="Front Paperwork Photos"
            editHref={flowHref("/registry/apply", slug)}
          >
            {paperCount} photo{paperCount === 1 ? "" : "s"} uploaded
          </ReviewItem>
        )}
        {slug === "litter" && (
          <>
            <ReviewItem
              label="Puppy Information"
              editHref="/registry/apply?type=litter&step=2"
            >
              {state.litter.puppies.length}{" "}
              {state.litter.puppies.length === 1 ? "puppy" : "puppies"} uploaded
            </ReviewItem>
          </>
        )}
      </div>

      <form onSubmit={submit} noValidate className="mt-8 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl leading-9 font-extrabold text-ink">
              Owner Information
            </h2>
            <p className="text-sm text-ink-muted">
              Your contact and mailing details.
            </p>
          </div>
          <section className="flex flex-col gap-3 py-2">
            <h3 className="text-base leading-4 font-bold tracking-[-0.3px] text-ink">
              Address
            </h3>
            <div className="flex flex-col gap-4">
              {field(
                "country",
                "Country *",
                <Select
                  value={address.country}
                  onValueChange={(v) => set("country", v)}
                >
                  <SelectTrigger
                    className={cn(boxInput, "h-11! w-full")}
                    aria-label="Country"
                  >
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {COUNTRIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>,
              )}
              {field(
                "state",
                "State / Province *",
                address.country === "United States" ? (
                  <Select
                    value={address.state}
                    onValueChange={(v) => set("state", v)}
                  >
                    <SelectTrigger
                      className={cn(boxInput, "h-11! w-full")}
                      aria-label="State / Province"
                      aria-invalid={!!errors.state}
                    >
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {US_STATES.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    className={boxInput}
                    aria-label="State / Province"
                    value={address.state}
                    onChange={(e) => set("state", e.target.value)}
                  />
                ),
              )}
              {field(
                "city",
                "City *",
                <Input
                  className={boxInput}
                  placeholder="Austin"
                  value={address.city}
                  onChange={(e) => set("city", e.target.value)}
                  aria-invalid={!!errors.city}
                />,
              )}
              {field(
                "street",
                "Street Address *",
                <Input
                  className={boxInput}
                  placeholder="123 Main Street"
                  value={address.street}
                  onChange={(e) => set("street", e.target.value)}
                  aria-invalid={!!errors.street}
                />,
              )}
              {field(
                "zip",
                "ZIP / Postal Code *",
                <Input
                  className={boxInput}
                  placeholder="78701"
                  value={address.zip}
                  onChange={(e) => set("zip", e.target.value)}
                  aria-invalid={!!errors.zip}
                />,
              )}
            </div>
          </section>
        </div>

        <aside className="flex items-start gap-2.5 rounded-xl border border-violet-100 bg-violet-50/70 p-3.5 text-sm leading-[18px] font-medium text-ink-muted">
          <InfoIcon className="mt-px size-4 shrink-0 text-brand" />
          Your mailing address is required because Bully Pedex sends premium
          physical paperwork to the owner.
        </aside>

        <div className="flex">
          <ContinueButton type="submit" />
        </div>
      </form>
    </FlowShell>
  );
}
