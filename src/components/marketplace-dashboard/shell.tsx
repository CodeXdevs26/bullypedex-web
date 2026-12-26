"use client";

import {
  BookOpen,
  Crown,
  Flag,
  Heart,
  Home,
  Lock,
  MessageCircle,
  MessageSquareText,
  Sparkles,
  Star,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type React from "react";
import {
  isFreeMember,
  MarketplaceLimitAccess,
} from "@/components/marketplace/access-flow";
import { Button } from "@/components/ui/button";
import { type SessionUser, useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { DashboardProvider, useDashboard } from "./store";
import { Avatar, BackLink, DCard } from "./ui";

export const DASH = "/marketplace/dashboard";

/** Seller tier: the breeder plan stored in the session; breeders without one (demo accounts) count as Premium. */
export function sellerTier(user: SessionUser | null): "Basic" | "Premium" {
  if (user?.role === "admin") return "Premium";
  if (user?.role === "breeder")
    return user.breederPlan === "basic" ? "Basic" : "Premium";
  return "Basic";
}

const NAV = [
  { href: DASH, label: "Dashboard", icon: Home, exact: true },
  { href: `${DASH}/listings`, label: "My Listings", icon: BookOpen },
  { href: `${DASH}/inquiries`, label: "Inquiries", icon: MessageSquareText },
  {
    href: `${DASH}/messages`,
    label: "Messages",
    icon: MessageCircle,
    badge: true,
  },
  { href: `${DASH}/favorites`, label: "Favorites", icon: Heart },
  { href: `${DASH}/featured`, label: "Featured Opportunities", icon: Sparkles },
  { href: `${DASH}/reviews`, label: "My Reviews", icon: Star },
  { href: `${DASH}/reports`, label: "Listing Reports", icon: Flag },
  { href: `${DASH}/subscription`, label: "Subscription", icon: Crown },
];

/** Detail / form pages render full width (no sidebar) in the Figma frames. */
const FULL_WIDTH: { test: RegExp; back: string; label: string }[] = [
  {
    test: /^\/marketplace\/dashboard\/listings\/new\/?$/,
    back: `${DASH}/listings`,
    label: "Back to Listing",
  },
  {
    test: /^\/marketplace\/dashboard\/listings\/[^/]+\/?$/,
    back: `${DASH}/listings`,
    label: "Back to Listing",
  },
  {
    test: /^\/marketplace\/dashboard\/inquiries\/[^/]+\/?$/,
    back: `${DASH}/inquiries`,
    label: "Back to Inquiries",
  },
  {
    test: /^\/marketplace\/dashboard\/reports\/[^/]+\/?$/,
    back: `${DASH}/reports`,
    label: "Back to Report",
  },
];

function Sidebar({ pathname, user }: { pathname: string; user: SessionUser }) {
  const { conversations } = useDashboard();
  const unread = conversations.reduce((sum, c) => sum + c.unread, 0);
  const tier = sellerTier(user);

  return (
    <>
      {/* Desktop card sidebar */}
      <DCard className="sticky top-[88px] hidden w-64 shrink-0 self-start rounded-2xl p-[21px] shadow-[0_4px_16px_rgba(16,13,37,0.06)] lg:block">
        <div>
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <Avatar
              src={user.avatar}
              initials={user.name.slice(0, 2).toUpperCase()}
              size={48}
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">
                {user.name}
              </p>
              <span className="mt-1 inline-flex h-[21px] items-center rounded-full border border-brand/15 bg-lavender px-2.5 text-[10px] font-semibold text-brand">
                {tier} Breeder
              </span>
            </div>
          </div>
          <Link
            href={`${DASH}/profile`}
            className="mt-2.5 ml-2 inline-block text-xs font-semibold text-brand hover:underline"
          >
            Edit Profile
          </Link>
        </div>
        <nav
          className="mt-4 flex flex-col gap-1"
          aria-label="Marketplace dashboard"
        >
          {NAV.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors",
                  active
                    ? "bg-lavender font-semibold text-brand"
                    : "text-ink-muted hover:bg-lavender-soft hover:text-ink",
                )}
              >
                <Icon
                  className={cn(
                    "size-4 shrink-0",
                    item.icon === Flag && "text-[#e5484d]",
                  )}
                />
                <span className="flex-1 truncate">{item.label}</span>
                {item.badge && unread > 0 ? (
                  <span className="inline-flex h-6 min-w-[19px] items-center justify-center rounded-md bg-lavender px-1.5 text-[10px] font-bold text-brand">
                    {unread}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </DCard>

      {/* Mobile / tablet: horizontal scrolling tabs */}
      <nav
        aria-label="Marketplace dashboard"
        className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] lg:hidden"
      >
        {NAV.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex h-9 shrink-0 items-center gap-2 rounded-full border px-3.5 text-[13px] whitespace-nowrap",
                active
                  ? "border-brand bg-lavender font-semibold text-brand"
                  : "border-slate-200 bg-white text-ink-muted",
              )}
            >
              <Icon className="size-4" />
              {item.label}
              {item.badge && unread > 0 ? (
                <span className="rounded bg-brand px-1.5 text-[10px] font-bold text-white">
                  {unread}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

function SignedOut() {
  return (
    <div className="container-site pt-32 pb-16 sm:pt-[160px] sm:pb-24">
      <DCard className="mx-auto flex max-w-lg flex-col items-center rounded-2xl px-6 py-12 text-center sm:px-10">
        <span className="flex size-14 items-center justify-center rounded-full bg-lavender text-brand">
          <Lock className="size-6" />
        </span>
        <h1 className="mt-5 text-2xl font-semibold text-ink">
          Sign in to your seller dashboard
        </h1>
        <p className="mt-2 text-sm leading-6 text-ink-muted">
          Manage your listings, reply to inquiries and messages, and track
          featured placements. Sign in to continue.
        </p>
        <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button
            asChild
            className="h-11 rounded-lg bg-brand px-6 text-sm hover:bg-brand-hover"
          >
            <Link href="/auth/signin">Sign In</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-lg px-6 text-sm"
          >
            <Link href="/marketplace">Browse Marketplace</Link>
          </Button>
        </div>
      </DCard>
    </div>
  );
}

export function ShellSkeleton() {
  return (
    <div className="container-site pt-[88px] pb-6 md:pt-[136px]">
      <div className="h-5 w-40 animate-pulse rounded bg-slate-100" />
      <div className="mt-8 flex gap-8">
        <div className="hidden h-[560px] w-64 animate-pulse rounded-2xl bg-slate-100 lg:block" />
        <div className="flex-1 space-y-4">
          <div className="h-9 w-72 animate-pulse rounded bg-slate-100" />
          <div className="h-24 animate-pulse rounded-xl bg-slate-100" />
          <div className="h-72 animate-pulse rounded-xl bg-slate-100" />
        </div>
      </div>
    </div>
  );
}

function ShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, ready } = useSession();

  if (!ready) return <ShellSkeleton />;
  if (!user) return <SignedOut />;
  // Free members have no marketplace access yet, same wall as /marketplace.
  if (isFreeMember(user)) return <MarketplaceLimitAccess />;

  const full = FULL_WIDTH.find((f) => f.test.test(pathname));

  return (
    // The site navbar is fixed, so the shell clears it like the other marketplace pages.
    <div className="container-site pt-16 pb-20 md:pt-[112px]">
      <div className="py-6">
        {full ? (
          <BackLink href={full.back}>{full.label}</BackLink>
        ) : (
          <BackLink href="/marketplace">Back to Marketplace</BackLink>
        )}
      </div>
      {full ? (
        <main className="min-w-0">{children}</main>
      ) : (
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
          <Sidebar pathname={pathname} user={user} />
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      )}
    </div>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <DashboardProvider>
      <ShellInner>{children}</ShellInner>
    </DashboardProvider>
  );
}
