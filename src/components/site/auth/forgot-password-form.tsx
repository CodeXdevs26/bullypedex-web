"use client";

import { ArrowLeftIcon, MailIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { EMAIL_RE } from "../subscribe-form";
import { AuthCard, AuthSubmit, BoxedField } from "./auth-card";

/** Forgot password (adapted from Figma 44077:2263 "Change Pass"). */
export function ForgotPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string>();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError(
        email.trim()
          ? "Please enter a valid email address."
          : "Email address is required.",
      );
      return;
    }
    router.push(
      `/auth/verify?flow=reset&email=${encodeURIComponent(email.trim())}`,
    );
  }

  return (
    <AuthCard>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-[28px] leading-tight font-bold text-ink md:text-[30px]">
            Forgot Password
          </h1>
          <p className="text-sm leading-relaxed text-ink-muted">
            Enter the email linked to your account and we'll send you a 6-digit
            verification code to reset your password.
          </p>
        </div>
        <BoxedField
          id="forgot-email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="john@email.com"
          value={email}
          error={error}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(undefined);
          }}
          trailing={<MailIcon className="size-5 text-[#94a3b8]" />}
        />
        <div className="flex flex-col gap-4">
          <AuthSubmit className="w-full">Send Verification Code</AuthSubmit>
          <Link
            href="/auth/signin"
            className="inline-flex items-center justify-center gap-2 text-sm font-medium text-ink-muted hover:text-brand"
          >
            <ArrowLeftIcon className="size-4" />
            Back to Sign in
          </Link>
        </div>
      </form>
    </AuthCard>
  );
}
