"use client";

/**
 * Keeps the registration steps in order: opening a later step by URL sends the
 * user back to the first step that is still incomplete.
 */
import { useRouter } from "next/navigation";
import React from "react";
import { PHOTO_SLOTS, type RegistrationSlug } from "@/lib/mock/registry";
import {
  flowHref,
  type RegistrationState,
  useRegistration,
} from "./registration-store";
import { FlowSkeleton } from "./require-auth";

export type FlowStep = "photos" | "review" | "summary" | "checkout" | "success";

const ORDER: FlowStep[] = [
  "photos",
  "review",
  "summary",
  "checkout",
  "success",
];

/** URL of the first unfinished step before `step`, or null when `step` may be shown. */
export function blockingStep(
  state: RegistrationState,
  slug: RegistrationSlug,
  step: FlowStep,
): string | null {
  const at = ORDER.indexOf(step);
  const { dog, paperwork: pw, litter, address } = state;

  if (slug === "single") {
    if (!dog.name.trim() || !dog.dob || !dog.color.trim())
      return flowHref("/registry/apply", slug);
    if (at > 0 && PHOTO_SLOTS.some((s) => !state.photos[s.key]))
      return flowHref("/registry/apply/photos", slug);
  } else if (slug === "permanent") {
    if (!pw.registry || !pw.number.trim() || !pw.front)
      return flowHref("/registry/apply", slug);
  } else {
    if (
      !litter.dob ||
      !litter.sire.name.trim() ||
      !litter.sire.reg.trim() ||
      !litter.dam.name.trim() ||
      !litter.dam.reg.trim()
    )
      return flowHref("/registry/apply", slug);
    if (
      !litter.puppies.length ||
      litter.puppies.some((p) => !p.name.trim()) ||
      !litter.groupPhoto
    )
      return `${flowHref("/registry/apply", slug)}&step=2`;
  }

  if (
    at > 1 &&
    (!address.country ||
      !address.state ||
      !address.city.trim() ||
      !address.street.trim() ||
      !address.zip.trim())
  )
    return flowHref("/registry/apply/review", slug);

  if (step === "success" && !state.paidAt)
    return flowHref("/registry/apply/summary", slug);

  return null;
}

export function StepGuard({
  slug,
  step,
  children,
}: {
  slug: RegistrationSlug;
  step: FlowStep;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { state, ready } = useRegistration();
  const target = ready ? blockingStep(state, slug, step) : null;

  React.useEffect(() => {
    if (target) router.replace(target);
  }, [target, router]);

  if (!ready || target) return <FlowSkeleton />;
  return <>{children}</>;
}
