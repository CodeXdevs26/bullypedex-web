"use client";

import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { useSession } from "@/lib/session";
import { AuthCard, AuthSubmit, BoxedField } from "./auth-card";
import { AuthSuccess } from "./auth-success";

function ToggleVisibility({
  shown,
  onToggle,
}: {
  shown: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={shown ? "Hide password" : "Show password"}
      className="text-[#94a3b8] hover:text-ink"
    >
      {shown ? (
        <EyeOffIcon className="size-5" />
      ) : (
        <EyeIcon className="size-5" />
      )}
    </button>
  );
}

/** Set a new password after OTP verification, then sign in (Figma "set now go to homepage" 44077:2471). */
export function ResetPasswordForm() {
  const params = useSearchParams();
  const email = params.get("email") || "";
  const { signIn } = useSession();
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [show, setShow] = React.useState(false);
  const [errors, setErrors] = React.useState<{
    password?: string;
    confirm?: string;
  }>({});
  const [done, setDone] = React.useState(false);
  // Opened without a verified email: start the reset from the beginning.
  const router = useRouter();
  React.useEffect(() => {
    if (!email) router.replace("/auth/forgot-password");
  }, [email, router]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (password.length < 8) next.password = "Use at least 8 characters.";
    else if (!/[A-Za-z]/.test(password) || !/\d/.test(password))
      next.password = "Include at least one letter and one number.";
    if (confirm !== password) next.confirm = "Passwords don't match.";
    setErrors(next);
    if (Object.keys(next).length) return;
    signIn(email ? { email } : undefined);
    setDone(true);
  }

  if (done)
    return (
      <AuthSuccess
        title="You're All Set!"
        description="Your password has been updated and you're signed in to Bully Pedex."
      />
    );

  return (
    <AuthCard>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-[28px] leading-tight font-bold text-ink md:text-[30px]">
            Set New Password
          </h1>
          <p className="text-sm leading-relaxed text-ink-muted">
            {email ? (
              <>
                Choose a new password for{" "}
                <span className="font-medium text-ink">{email}</span>.
              </>
            ) : (
              "Choose a new password for your account."
            )}
          </p>
        </div>
        <div className="flex flex-col gap-5">
          {email && (
            <BoxedField
              id="reset-email"
              label="Email address"
              value={email}
              readOnly
            />
          )}
          <BoxedField
            id="reset-password"
            label="New password"
            type={show ? "text" : "password"}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={password}
            error={errors.password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors((er) => ({ ...er, password: undefined }));
            }}
            trailing={
              <ToggleVisibility
                shown={show}
                onToggle={() => setShow((s) => !s)}
              />
            }
          />
          <BoxedField
            id="reset-confirm"
            label="Confirm new password"
            type={show ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Re-enter new password"
            value={confirm}
            error={errors.confirm}
            onChange={(e) => {
              setConfirm(e.target.value);
              setErrors((er) => ({ ...er, confirm: undefined }));
            }}
          />
        </div>
        <AuthSubmit className="w-full">Update Password</AuthSubmit>
      </form>
    </AuthCard>
  );
}
