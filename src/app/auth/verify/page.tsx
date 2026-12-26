import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/site/auth/auth-card";
import { VerifyForm } from "@/components/site/auth/verify-form";

export const metadata: Metadata = { title: "Verify Email" };

export default function VerifyPage() {
  // VerifyForm reads ?flow= and ?email= with useSearchParams, which needs a Suspense boundary.
  return (
    <Suspense fallback={<AuthCard className="h-[556px] animate-pulse" />}>
      <VerifyForm />
    </Suspense>
  );
}
