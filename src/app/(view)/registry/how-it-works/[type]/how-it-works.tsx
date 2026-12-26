"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { HowItWorksModal } from "@/components/registry/how-it-works-modal";
import { useRegistration } from "@/components/registry/registration-store";
import { isRegistrationSlug } from "@/lib/mock/registry";

export default function HowItWorks() {
  const { type } = useParams<{ type: string }>();
  const router = useRouter();
  const { update } = useRegistration();
  const slug = isRegistrationSlug(type) ? type : "single";

  // biome-ignore lint/correctness/useExhaustiveDependencies: sync slug once per change; update is not stable
  useEffect(() => {
    update({ slug });
  }, [slug]);

  return (
    <HowItWorksModal
      slug={slug}
      open
      onOpenChange={(open) => {
        if (!open) router.push("/registry");
      }}
    />
  );
}
