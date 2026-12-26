"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { useSession } from "@/lib/session";
import { EMAIL_RE } from "../subscribe-form";
import {
  AuthCard,
  AuthSubmit,
  readNextParam,
  UnderlineField,
} from "./auth-card";

/** Sign in (Figma 44076:10914). Email-only: a 6-digit code is "sent" and verified on /auth/verify. */
export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string>();
  // Already signed in: skip the form. The cross-link keeps the return path.
  const { user, ready } = useSession();
  const [nextQuery, setNextQuery] = React.useState("");
  React.useEffect(() => {
    const next = readNextParam();
    if (next) setNextQuery(`?next=${encodeURIComponent(next)}`);
    if (ready && user) router.replace(next ?? "/");
  }, [ready, user, router]);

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
    const q = new URLSearchParams({ flow: "signin", email: email.trim() });
    const next = readNextParam();
    if (next) q.set("next", next);
    router.push(`/auth/verify?${q.toString()}`);
  }

  return (
    <AuthCard>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-brand">Member Login</p>
          <h1 className="text-[32px] leading-tight font-semibold text-[#202020] md:text-4xl">
            Sign in
          </h1>
          <p className="text-sm text-[#202020]">
            New user?{" "}
            <Link
              href={`/auth/signup${nextQuery}`}
              className="font-semibold underline-offset-4 hover:text-brand hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>

        <UnderlineField
          id="signin-email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          error={error}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(undefined);
          }}
        />

        <div className="flex items-center justify-between gap-4">
          <Link
            href="/contact"
            className="text-sm text-[#47464a] hover:text-brand hover:underline"
          >
            Can't sign in?
          </Link>
          <AuthSubmit className="w-[164px]">Sign In</AuthSubmit>
        </div>

        <p className="text-xs leading-relaxed text-[#84818a]">
          Protected by reCAPTCHA and subject to the Bully Pedex{" "}
          <Link href="/privacy" className="text-brand hover:underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="text-brand hover:underline">
            Terms of Service
          </Link>
          .
        </p>
      </form>
    </AuthCard>
  );
}
