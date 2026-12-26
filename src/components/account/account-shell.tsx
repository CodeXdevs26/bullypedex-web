"use client";

import {
  BellIcon,
  CirclePlusIcon,
  CrownIcon,
  LockIcon,
  LogInIcon,
  ReceiptTextIcon,
  ShieldIcon,
  UserRoundIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type React from "react";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  label: string;
  icon: React.ElementType;
  danger?: boolean;
  match?: string[];
};

const NAV_ITEMS: NavItem[] = [
  {
    href: "/account/personal",
    label: "Personal Information",
    icon: UserRoundIcon,
    match: ["/account", "/account/profile"],
  },
  {
    href: "/account/dogs/new",
    label: "Add Dog",
    icon: CirclePlusIcon,
    match: ["/account/dogs"],
  },
  // The design keeps this label for every plan state (website PDF p.336–342).
  { href: "/account/access", label: "Limited Access", icon: CrownIcon },
  {
    href: "/account/receipts",
    label: "Receipts and Support",
    icon: ReceiptTextIcon,
  },
  { href: "/account/notifications", label: "Notification", icon: BellIcon },
  {
    href: "/account/legal",
    label: "Terms and Conditions and Privacy Policy",
    icon: ShieldIcon,
  },
  {
    href: "/account/security",
    label: "Sign Out and Delete Account",
    icon: LogInIcon,
    danger: true,
  },
];

/** Full-width screens inside /account that the design shows without the menu (p.341, p.343). */
const NO_MENU = ["/account/access/ended", "/account/access/restored"];

/** Signed-out prompt shown on every /account/* page. */
export function AccountSignInPrompt({
  title = "Sign in to your account",
  message = "Sign in to manage your profile, dogs, receipts and notifications.",
}: {
  title?: string;
  message?: string;
}) {
  // Come back to the same account page after signing in.
  const next = `?next=${encodeURIComponent(usePathname())}`;
  return (
    <main className="container-site flex min-h-[70vh] items-center justify-center pt-28 pb-16">
      <div className="w-full max-w-[520px] rounded-2xl border border-[#e5e7eb] bg-white p-8 text-center shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:p-10">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-lavender text-brand">
          <LockIcon className="size-6" />
        </span>
        <h1 className="mt-5 text-2xl font-bold text-ink">{title}</h1>
        <p className="mt-2 text-ink-muted">{message}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/auth/signin${next}`}
            className="flex h-11 flex-1 items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white hover:bg-brand-hover"
          >
            Sign In
          </Link>
          <Link
            href={`/auth/signup${next}`}
            className="flex h-11 flex-1 items-center justify-center rounded-lg border border-[#c9c4d7] bg-lavender text-sm font-semibold text-ink hover:bg-[#e4defc]"
          >
            Create Account
          </Link>
        </div>
      </div>
    </main>
  );
}

/** Account area frame: menu column (website PDF p.325–342) + page content. */
export function AccountShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, ready } = useSession();

  // Children are always rendered (each page gates itself with <AccountGate>) so the
  // page segment is never dropped from the tree — Next's instant-navigation check requires that.
  if (!ready || !user || NO_MENU.includes(pathname)) return <>{children}</>;

  const isActive = (item: NavItem) =>
    pathname === item.href ||
    pathname.startsWith(`${item.href}/`) ||
    !!item.match?.includes(pathname);

  return (
    <main className="container-site pt-24 pb-16 md:pt-[142px] lg:pb-0">
      <div className="grid gap-8 lg:grid-cols-[277px_minmax(0,1fr)] lg:gap-0">
        <aside className="lg:h-[530px] lg:self-start lg:border-r lg:border-[#e5e7eb] lg:pr-4 lg:pl-5">
          <nav
            aria-label="Account"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-[13px] lg:overflow-visible lg:px-0"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex shrink-0 items-center rounded-xl text-sm leading-[19.3px] font-semibold whitespace-nowrap transition-colors lg:min-h-10 lg:whitespace-normal",
                    "border border-[#e5e7eb] px-3 py-2 lg:border-0 lg:p-0",
                    active
                      ? item.danger
                        ? "border-[#f87171] text-[#e02424]"
                        : "border-brand text-brand"
                      : "text-ink hover:text-brand",
                  )}
                >
                  <span
                    className={cn(
                      "mr-2 grid place-items-center lg:mr-3.5 lg:size-10",
                      active && item.danger ? "text-[#e02424]" : "text-brand",
                    )}
                  >
                    <item.icon
                      className="size-5 lg:size-[22px]"
                      strokeWidth={1.6}
                    />
                  </span>
                  <span className="lg:max-w-[160px]">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        <div className="min-w-0 lg:pr-[15px] lg:pb-[90px] lg:pl-4">
          {children}
        </div>
      </div>
    </main>
  );
}

/** Wraps every /account/* page: placeholder until the session loads, sign-in prompt when signed out. */
export function AccountGate({ children }: { children: React.ReactNode }) {
  const { user, ready } = useSession();
  if (!ready) return <div className="min-h-[70vh] pt-28" aria-busy="true" />;
  if (!user) return <AccountSignInPrompt />;
  return <>{children}</>;
}

export function AccountHeading({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="text-[32px] leading-tight font-bold tracking-[-1px] text-ink sm:text-[40px] sm:leading-[48px]">
      {children}
    </h1>
  );
}
