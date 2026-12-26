"use client";

/** Renders children only for signed-in users; otherwise a sign-in prompt card. */
import { LockIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type React from "react";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/session";
import { FlowShell } from "./flow-ui";

export function FlowSkeleton() {
  return (
    <FlowShell>
      <div className="flex animate-pulse flex-col gap-6">
        <div className="h-5 w-16 rounded bg-slate-100" />
        <div className="h-9 w-80 max-w-full rounded bg-slate-100" />
        <div className="h-64 w-full rounded-2xl bg-slate-50" />
      </div>
    </FlowShell>
  );
}

export function RequireAuth({
  children,
  message = "You need a free account to register a dog.",
}: {
  children: React.ReactNode;
  message?: string;
}) {
  const { user, ready } = useSession();
  const path = usePathname();
  const next = `?next=${encodeURIComponent(path)}`;
  if (!ready) return <FlowSkeleton />;
  if (!user)
    return (
      <FlowShell>
        <div className="mx-auto flex max-w-[560px] flex-col items-center gap-4 rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
          <span className="flex size-12 items-center justify-center rounded-full bg-lavender">
            <LockIcon className="size-5 text-brand" />
          </span>
          <h1 className="text-2xl font-semibold text-ink">
            Sign in to continue
          </h1>
          <p className="text-ink-muted">{message}</p>
          <div className="mt-2 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            <Button asChild className="h-11 rounded-lg font-semibold">
              <Link href={`/auth/signup${next}`}>Create Account</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-lg border-[#c9c4d7] bg-lavender font-semibold"
            >
              <Link href={`/auth/signin${next}`}>Log In</Link>
            </Button>
          </div>
        </div>
      </FlowShell>
    );
  return <>{children}</>;
}
