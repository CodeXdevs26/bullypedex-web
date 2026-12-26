"use client";

import { MailIcon, SendIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import {
  readAdminPanel,
  writeAdminPanel,
} from "@/components/admin/registry/admin-panel";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DEMO_ADMIN, useSession } from "@/lib/session";
import { cn } from "@/lib/utils";

/** sessionStorage key carrying the sign-in email/panel to the verify step (no query params → no Suspense needed). */
const PENDING_KEY = "bp_admin_pending";
type Pending = { email: string; panel: "registry" | "marketplace" };

const readPending = (): Pending | null => {
  try {
    const raw = window.sessionStorage.getItem(PENDING_KEY);
    return raw ? (JSON.parse(raw) as Pending) : null;
  } catch {
    return null;
  }
};

/** Verify / All Set use the Inter pill button (Figma 44626:7647, 44626:7618). */
const pill =
  "flex h-[47px] w-full items-center justify-center rounded-full bg-brand text-[15px] leading-5 font-semibold text-white transition-colors hover:bg-brand-hover disabled:opacity-60";

const primary =
  "flex h-12 w-full items-center justify-center rounded-[12px] bg-brand text-sm leading-[21px] font-medium text-white transition-colors hover:bg-brand-hover disabled:opacity-60";

/* Figma "Form" field (44627:1385): 48px tall, label at -1px, value at 20px, 1px rule at 47px. */
const fieldLabel =
  "absolute -top-px left-1.5 text-xs leading-[17px] text-[#84818a]";
const fieldLine = "absolute inset-x-0 bottom-0 h-px";

/** Figma "Sign IN" (44627:1373). */
export function AdminSignInForm() {
  const router = useRouter();
  const [panel, setPanel] = React.useState<Pending["panel"]>("registry");
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim()))
      return setError("Enter a valid email address");
    window.sessionStorage.setItem(
      PENDING_KEY,
      JSON.stringify({ email: email.trim(), panel } satisfies Pending),
    );
    toast.success(`Verification code sent to ${email.trim()}`);
    router.push("/admin/auth/verify");
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col">
      <div className="flex flex-col gap-[7px]">
        <p className="text-sm leading-[21px] font-medium text-brand">
          Admin Login
        </p>
        <h1 className="text-[36px] leading-[48px] font-medium text-ink">
          Sign in
        </h1>
      </div>

      <div className="relative mt-[22px] h-12">
        <span className={fieldLabel}>Select Role</span>
        <Select
          value={panel}
          onValueChange={(v) => setPanel(v as Pending["panel"])}
        >
          <SelectTrigger
            aria-label="Select role"
            className="absolute inset-x-0 top-5 w-full rounded-none border-0 py-0 pr-[13px] pl-1.5 text-sm leading-[21px] font-medium text-ink shadow-none focus-visible:ring-0 data-[size=default]:h-[21px] [&_svg]:size-[16.8px] [&_svg]:stroke-[2.25] [&_svg]:text-[#6b7280]"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="registry">Bully Pedex</SelectItem>
            <SelectItem value="marketplace">Marketplace</SelectItem>
          </SelectContent>
        </Select>
        <span aria-hidden className={cn(fieldLine, "bg-brand")} />
      </div>

      <label className="relative mt-[22px] block h-12">
        <span className={fieldLabel}>Email address</span>
        <input
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          placeholder="eureka22@email.com"
          aria-invalid={!!error}
          className="absolute inset-x-0 top-5 h-[21px] bg-transparent pl-1.5 text-sm leading-[21px] font-medium text-ink outline-none placeholder:text-[#c4c2cc]"
        />
        <span
          aria-hidden
          className={cn(fieldLine, error ? "bg-danger" : "bg-brand")}
        />
        {error ? (
          <span
            role="alert"
            className="absolute top-full left-1.5 mt-0.5 text-[11px] leading-[14px] text-danger"
          >
            {error}
          </span>
        ) : null}
      </label>

      <button type="submit" className={cn(primary, "mt-4")}>
        Email Verify
      </button>
    </form>
  );
}

/** Figma "vERIFY" (44626:7647). */
export function AdminVerifyForm() {
  const router = useRouter();
  const { signIn } = useSession();
  const [pending, setPending] = React.useState<Pending | null>(null);
  const [code, setCode] = React.useState("");
  const [error, setError] = React.useState("");
  const [seconds, setSeconds] = React.useState(45);

  React.useEffect(() => {
    const p = readPending();
    if (!p) router.replace("/admin/auth/signin");
    else setPending(p);
  }, [router]);

  React.useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const verify = (value = code) => {
    if (value.length !== 6) return setError("Enter the 6 digit code");
    // Mock check: any 6 digits work except 000000 (lets you see the error state).
    if (value === "000000")
      return setError("That code is incorrect. Try again.");
    signIn({ ...DEMO_ADMIN, email: pending?.email ?? DEMO_ADMIN.email });
    // The role picked on sign-in decides which admin panel opens.
    writeAdminPanel(pending?.panel ?? "registry");
    window.sessionStorage.setItem(
      PENDING_KEY,
      JSON.stringify({
        ...(pending ?? { email: DEMO_ADMIN.email }),
        panel: pending?.panel ?? "registry",
        verified: true,
      }),
    );
    router.push("/admin/auth/set-password");
  };

  return (
    <div className="text-center font-sans">
      <span className="relative mx-auto grid size-20 place-items-center rounded-full border border-[#ece8fd] bg-white">
        <MailIcon
          className="-mt-2 -ml-2.5 size-10 text-[#7b5cf5]"
          strokeWidth={1.75}
        />
        <SendIcon
          className="absolute right-[15px] bottom-[16px] size-[22px] rotate-12 bg-white text-[#7b5cf5]"
          strokeWidth={2}
        />
      </span>
      <h1 className="mt-[34px] text-2xl leading-8 font-bold text-[#0a2540]">
        Check Your Email
      </h1>
      <p className="mt-1.5 text-sm leading-5 text-[#9ca3af]">
        We&apos;ve sent a 6 digit verification code to{" "}
        {pending?.email ?? "your email"}
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          verify();
        }}
        className="mt-[52px]"
      >
        <InputOTP
          maxLength={6}
          value={code}
          onChange={(v) => {
            setCode(v.replace(/\D/g, ""));
            setError("");
          }}
          onComplete={(v: string) => verify(v)}
          containerClassName="justify-center"
          aria-label="Verification code"
        >
          <InputOTPGroup className="gap-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <InputOTPSlot
                key={i}
                index={i}
                aria-invalid={!!error}
                className="h-[50px] w-11 rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fc] text-lg font-bold text-[#0a2540] shadow-none first:rounded-[10px] first:border-l last:rounded-[10px] data-[active=true]:border-2 data-[active=true]:border-brand data-[active=true]:bg-white data-[active=true]:text-brand data-[active=true]:ring-2 data-[active=true]:ring-brand/15"
              />
            ))}
          </InputOTPGroup>
        </InputOTP>
        {error ? (
          <p role="alert" className="mt-2 text-xs text-danger">
            {error}
          </p>
        ) : null}

        <div className="mx-auto mt-[18px] max-w-[325px] rounded-xl border border-[#eef0f6] bg-[#f8f9fe] px-4 py-[15px] text-xs leading-5">
          <p className="text-[#6b7280]">Didn&apos;t receive the code?</p>
          {seconds > 0 ? (
            <p className="font-semibold text-[#5b5bd6]">
              Resend in 00:{String(seconds).padStart(2, "0")}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => {
                setSeconds(45);
                toast.success("A new code is on its way");
              }}
              className="font-semibold text-[#5b5bd6] hover:underline"
            >
              Resend code
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={code.length !== 6}
          className={cn(pill, "mt-6")}
        >
          Verify and Continue
        </button>
      </form>
    </div>
  );
}

/** Figma "set" (44626:7618): "You're All Set!" confirmation after verification. */
export function AdminAllSet() {
  const [panel, setPanel] = React.useState<Pending["panel"]>("registry");
  React.useEffect(() => {
    const p = readAdminPanel() ?? readPending()?.panel;
    if (p) setPanel(p);
  }, []);
  const href = panel === "marketplace" ? "/admin/marketplace" : "/admin";

  return (
    <div data-auth-step="done" className="text-center font-sans">
      <Image
        src="/check.png"
        alt=""
        width={100}
        height={100}
        className="mx-auto -my-1.5 size-[100px]"
      />
      <h1 className="mt-4 text-2xl leading-8 font-bold text-[#0a2540]">
        You&apos;re All Set!
      </h1>
      <p className="mt-1.5 text-sm leading-5 text-[#9ca3af]">
        You&apos;re signed in to Bully Pedex
      </p>
      <Link
        href={href}
        onClick={() => window.sessionStorage.removeItem(PENDING_KEY)}
        className={cn(pill, "mx-auto mt-6 max-w-[350px]")}
      >
        Continue
      </Link>
    </div>
  );
}
