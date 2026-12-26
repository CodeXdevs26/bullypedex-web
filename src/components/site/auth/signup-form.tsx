"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { useSession } from "@/lib/session";
import { EMAIL_RE } from "../subscribe-form";
import {
  AuthCard,
  AuthSubmit,
  readNextParam,
  UnderlineField,
} from "./auth-card";

type Values = { name: string; phone: string; email: string };
type Errors = Partial<Record<keyof Values | "terms", string>>;

/** Sign up (Figma 44077:2547). */
export function SignUpForm() {
  const router = useRouter();
  const [values, setValues] = React.useState<Values>({
    name: "",
    phone: "",
    email: "",
  });
  const [agreed, setAgreed] = React.useState(false);
  const [errors, setErrors] = React.useState<Errors>({});
  // Already signed in: skip the form. The cross-link keeps the return path.
  const { user, ready } = useSession();
  const [nextQuery, setNextQuery] = React.useState("");
  React.useEffect(() => {
    const next = readNextParam();
    if (next) setNextQuery(`?next=${encodeURIComponent(next)}`);
    if (ready && user) router.replace(next ?? "/");
  }, [ready, user, router]);

  const set =
    (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      setErrors((er) => ({ ...er, [key]: undefined }));
    };

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (values.phone.replace(/\D/g, "").length < 7)
      next.phone = "Please enter a valid phone number.";
    if (!EMAIL_RE.test(values.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!agreed)
      next.terms = "Please accept the Terms of Use and Privacy Policy.";
    setErrors(next);
    if (Object.keys(next).length) return;
    const q = new URLSearchParams({
      flow: "signup",
      email: values.email.trim(),
      name: values.name.trim(),
    });
    const nextPath = readNextParam();
    if (nextPath) q.set("next", nextPath);
    router.push(`/auth/verify?${q.toString()}`);
  }

  return (
    <AuthCard>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-[32px] leading-tight font-semibold text-[#202020] md:text-4xl">
            Create Account
          </h1>
          <p className="flex flex-col text-sm text-[#202020]">
            Already have an account?
            <Link
              href={`/auth/signin${nextQuery}`}
              className="w-fit text-brand underline-offset-4 hover:underline"
            >
              Log In
            </Link>
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <UnderlineField
            id="signup-name"
            label="Name"
            autoComplete="name"
            placeholder="Enter Name"
            value={values.name}
            onChange={set("name")}
            error={errors.name}
          />
          <UnderlineField
            id="signup-phone"
            label="Phone No"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (555) 000-0000"
            value={values.phone}
            onChange={set("phone")}
            error={errors.phone}
          />
          <UnderlineField
            id="signup-email"
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={set("email")}
            error={errors.email}
          />
        </div>

        <div className="flex flex-col gap-4">
          <AuthSubmit className="w-full">
            Send Verification Code to Mail
          </AuthSubmit>
          <div>
            <label
              htmlFor="signup-terms"
              className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#84818a]"
            >
              <Checkbox
                id="signup-terms"
                checked={agreed}
                onCheckedChange={(v) => {
                  setAgreed(v === true);
                  setErrors((er) => ({ ...er, terms: undefined }));
                }}
                aria-invalid={!!errors.terms}
                className="mt-0.5 size-[18px] rounded-[5px] border-[#b5b3bc] data-[state=checked]:border-brand data-[state=checked]:bg-brand"
              />
              <span>
                By clicking Create account, I agree that I have read and
                accepted the{" "}
                <Link href="/terms" className="text-brand hover:underline">
                  Terms of Use
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-brand hover:underline">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.terms && (
              <p className="mt-1.5 text-xs text-danger">{errors.terms}</p>
            )}
          </div>
        </div>
      </form>
    </AuthCard>
  );
}
