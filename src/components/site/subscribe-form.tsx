"use client";

import { usePathname } from "next/navigation";
import React from "react";
import { toast } from "sonner";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Footer newsletter field (Figma: white 178x44 pill input + #5347ea "Subscribe" pill). */
export function SubscribeForm({ className }: { className?: string }) {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError(true);
      toast.error("Please enter a valid email address.");
      return;
    }
    setError(false);
    setEmail("");
    toast.success("You're subscribed!", {
      description: "We'll send Bully Pedex news and updates to your inbox.",
    });
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn("flex w-full max-w-[340px] items-center gap-3", className)}
    >
      <label htmlFor="footer-email" className="sr-only">
        Your email address
      </label>
      <input
        id="footer-email"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (error) setError(false);
        }}
        aria-invalid={error}
        placeholder="Your Email Address"
        className={cn(
          "h-11 min-w-0 flex-1 rounded-full bg-white px-4 text-[13px] text-ink outline-none placeholder:text-[#9fa4af] focus-visible:ring-2 focus-visible:ring-[#8f43e2]",
          error && "ring-2 ring-red-400",
        )}
      />
      <button
        type="submit"
        className="h-[43px] shrink-0 rounded-full bg-[#5347ea] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#4338d8]"
      >
        Subscribe
      </button>
    </form>
  );
}

/**
 * Footer subscribe slot. The Figma frames only show the newsletter form on the homepage and
 * About (web p7/p8/p34/p35) and on the signed-out Registry / Database frames (p9/p11/p12);
 * every other frame uses the footer without it.
 */
const SUBSCRIBE_ALWAYS = ["/", "/about"];
const SUBSCRIBE_SIGNED_OUT = ["/registry", "/database"];

export function FooterSubscribe({ className }: { className?: string }) {
  const { user, ready } = useSession();
  const path = usePathname();
  const show =
    SUBSCRIBE_ALWAYS.includes(path) ||
    (!user && SUBSCRIBE_SIGNED_OUT.includes(path));
  if (!show) return null;
  return <SubscribeForm className={cn(!ready && "invisible", className)} />;
}
