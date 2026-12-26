"use client";

import { Loader2Icon, MailIcon, SendIcon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useSession } from "@/lib/session";
import { EMAIL_RE } from "../subscribe-form";
import { AuthCard, AuthSubmit, BoxedField, readNextParam } from "./auth-card";
import { AuthSuccess } from "./auth-success";

type Flow = "signin" | "signup" | "reset";
const RESEND_SECONDS = 45;

/**
 * OTP verification (Figma web p20 / p24) with the "Change Email" state (p21).
 * Mock: any 6 digits except 000000 are accepted.
 */
export function VerifyForm() {
  const params = useSearchParams();
  const router = useRouter();
  const { signIn } = useSession();
  const flow: Flow =
    params.get("flow") === "signup"
      ? "signup"
      : params.get("flow") === "reset"
        ? "reset"
        : "signin";
  const email = params.get("email") || "you@example.com";
  const name = params.get("name");
  const next = readNextParam(params.toString()) ?? "/";
  const [changing, setChanging] = React.useState(false);
  // Opened without an email (no code was sent): start from sign-in.
  const hasEmail = !!params.get("email");
  React.useEffect(() => {
    if (!hasEmail) router.replace("/auth/signin");
  }, [hasEmail, router]);

  const [code, setCode] = React.useState("");
  const [error, setError] = React.useState<string>();
  const [seconds, setSeconds] = React.useState(RESEND_SECONDS);
  const [verifying, setVerifying] = React.useState(false);
  const [done, setDone] = React.useState(false);

  React.useEffect(() => {
    if (seconds <= 0) return;
    const t = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [seconds]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (code.length !== 6) {
      setError("Enter the 6-digit code we sent to your email.");
      return;
    }
    if (code === "000000") {
      setError("That code is incorrect. Please try again.");
      return;
    }
    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      if (flow === "reset") {
        router.push(`/auth/reset-password?email=${encodeURIComponent(email)}`);
        return;
      }
      signIn({ email, ...(name ? { name } : {}) });
      setDone(true);
    }, 600);
  }

  if (done) {
    return flow === "signup" ? (
      <AuthSuccess
        title="Account Created"
        description="Your account has been set up successfully. You can now sign in anytime with your email."
        href={next}
      />
    ) : (
      <AuthSuccess
        title="You're All Set!"
        description="You're signed in to Bully Pedex."
        href={next}
      />
    );
  }

  if (changing)
    return (
      <ChangeEmail
        current={email}
        onCancel={() => setChanging(false)}
        onChanged={(newEmail) => {
          const q = new URLSearchParams(params.toString());
          q.set("email", newEmail);
          router.replace(`/auth/verify?${q.toString()}`);
          setChanging(false);
          setCode("");
          setError(undefined);
          setSeconds(RESEND_SECONDS);
          toast.success("Verification code sent", {
            description: `We sent a new code to ${newEmail}`,
          });
        }}
      />
    );

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <AuthCard>
      <form
        onSubmit={onSubmit}
        noValidate
        className="flex flex-col items-center gap-8 text-center"
      >
        <div className="flex flex-col items-center gap-4">
          <span className="relative flex size-20 items-center justify-center rounded-full border border-[#e9e7f2] bg-white text-brand shadow-[0_4px_14px_-6px_rgba(16,13,37,0.15)]">
            <MailIcon className="size-9 -translate-x-1" strokeWidth={1.5} />
            <SendIcon
              className="absolute right-[18px] bottom-[20px] size-[18px] fill-white"
              strokeWidth={1.75}
            />
          </span>
          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl font-semibold text-ink">
              Check Your Email
            </h1>
            <p className="text-sm text-[#9ca3af]">
              We've sent a 6 digit verification code to{" "}
              <span className="font-medium text-ink-muted">{email}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <InputOTP
            maxLength={6}
            value={code}
            onChange={(v) => {
              setCode(v.replace(/\D/g, ""));
              setError(undefined);
            }}
            inputMode="numeric"
            pattern="^[0-9]*$"
            autoFocus
            aria-label="Verification code"
            containerClassName="justify-center"
          >
            <InputOTPGroup className="gap-1.5 sm:gap-2">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <InputOTPSlot
                  key={i}
                  index={i}
                  aria-invalid={!!error}
                  className="h-[50px] w-10 rounded-[10px] border border-[#e2e8f0] bg-white text-xl font-medium text-ink shadow-[0_1px_2px_rgba(16,13,37,0.06)] first:rounded-[10px] first:border-l last:rounded-[10px] sm:w-11 data-[active=true]:border-2 data-[active=true]:border-brand data-[active=true]:text-brand data-[active=true]:ring-brand/20"
                />
              ))}
            </InputOTPGroup>
          </InputOTP>
          {error && <p className="text-xs text-danger">{error}</p>}
        </div>

        <div className="flex w-full max-w-[325px] flex-col items-center gap-3">
          <div className="flex w-full flex-col items-center gap-1 rounded-xl bg-[#f8f9fe] px-4 py-3.5">
            <p className="text-xs text-ink-muted">Didn't receive the code?</p>
            {seconds > 0 ? (
              <p className="text-xs font-semibold text-[#6366f1]">
                Resend in {mm}:{ss}
              </p>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSeconds(RESEND_SECONDS);
                  setCode("");
                  toast.success("A new code is on its way", {
                    description: `Sent to ${email}`,
                  });
                }}
                className="text-xs font-semibold text-[#6366f1] hover:underline"
              >
                Resend code
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setChanging(true)}
            className="text-xs font-medium text-[#5558e6] hover:underline"
          >
            Use a different email
          </button>
        </div>

        <AuthSubmit className="w-full rounded-full" disabled={verifying}>
          {verifying && <Loader2Icon className="size-4 animate-spin" />}
          {verifying ? "Verifying..." : "Verify and Continue"}
        </AuthSubmit>
      </form>
    </AuthCard>
  );
}

/** "Change Email" (Figma web p21): current address, new address + confirmation. */
function ChangeEmail({
  current,
  onChanged,
  onCancel,
}: {
  current: string;
  onChanged: (email: string) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = React.useState({ email: "", confirm: "" });
  const [errors, setErrors] = React.useState<{
    email?: string;
    confirm?: string;
  }>({});

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const email = values.email.trim();
    const next: typeof errors = {};
    if (!EMAIL_RE.test(email))
      next.email = email
        ? "Please enter a valid email address."
        : "New email address is required.";
    else if (email.toLowerCase() === current.toLowerCase())
      next.email = "Enter an email different from the current one.";
    if (values.confirm.trim().toLowerCase() !== email.toLowerCase())
      next.confirm = "Email addresses don't match.";
    setErrors(next);
    if (Object.keys(next).length) return;
    onChanged(email);
  }

  const set =
    (key: "email" | "confirm") => (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      setErrors((er) => ({ ...er, [key]: undefined }));
    };

  return (
    <AuthCard>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-[28px] leading-tight font-semibold text-ink">
            Change Email
          </h1>
          <p className="max-w-[260px] text-sm leading-relaxed text-ink-muted">
            We sent a 6-digit verification code to {current}
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <BoxedField
            id="current-email"
            label="Current Email Address"
            value={current}
            readOnly
            className="rounded-full"
          />
          <BoxedField
            id="new-email"
            label="New Email Address"
            type="email"
            autoComplete="email"
            placeholder="john.new@email.com"
            value={values.email}
            onChange={set("email")}
            error={errors.email}
            autoFocus
            className="rounded-full"
            trailing={<MailIcon className="size-4 text-brand" />}
          />
          <BoxedField
            id="confirm-email"
            label="Confirm New Email"
            type="email"
            autoComplete="email"
            placeholder="Confirm new email address"
            value={values.confirm}
            onChange={set("confirm")}
            error={errors.confirm}
            className="rounded-full"
          />
        </div>
        <div className="flex flex-col items-center gap-3">
          <AuthSubmit className="w-full rounded-full">
            Verify and Continue
          </AuthSubmit>
          <button
            type="button"
            onClick={onCancel}
            className="text-xs font-medium text-[#5558e6] hover:underline"
          >
            Keep {current}
          </button>
        </div>
      </form>
    </AuthCard>
  );
}
