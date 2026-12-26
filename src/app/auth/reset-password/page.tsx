import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/site/auth/auth-card";
import { ResetPasswordForm } from "@/components/site/auth/reset-password-form";

export const metadata: Metadata = { title: "Reset Password" };

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<AuthCard className="h-[480px] animate-pulse" />}>
      <ResetPasswordForm />
    </Suspense>
  );
}
