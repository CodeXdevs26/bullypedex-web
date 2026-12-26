"use client";

import {
  BellIcon,
  CircleAlertIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MenuIcon,
  MessageSquareIcon,
  SettingsIcon,
  SparklesIcon,
  SquareMenuIcon,
  TagIcon,
  UsersRoundIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";
import type { IconType } from "react-icons";
import {
  FaCalendarDays,
  FaClipboardList,
  FaCreditCard,
  FaFolderOpen,
  FaGear,
  FaSitemap,
  FaTableColumns,
  FaUserGroup,
} from "react-icons/fa6";
import { MdSms } from "react-icons/md";

import {
  type AdminPanel,
  PANEL_HOME,
  panelForPath,
  readAdminPanel,
  writeAdminPanel,
} from "@/components/admin/registry/admin-panel";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { DEMO_ADMIN, useSession } from "@/lib/session";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  icon: IconType | React.ComponentType<{ className?: string }>;
  /** Figma greys out the registry "Settings" entry while it isn't active. */
  muted?: boolean;
};

/** Registry admin sidebar (Figma admin p5): solid icons, 14px ink labels. */
export const REGISTRY_NAV: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: FaTableColumns },
  { label: "Users", href: "/admin/users", icon: FaUserGroup },
  { label: "Roles", href: "/admin/roles", icon: FaUserGroup },
  {
    label: "Registrations",
    href: "/admin/registrations",
    icon: FaClipboardList,
  },
  { label: "Pedigree Database", href: "/admin/pedigree", icon: FaSitemap },
  { label: "Events", href: "/admin/events", icon: FaCalendarDays },
  { label: "Resources", href: "/admin/resources", icon: FaFolderOpen },
  {
    label: "Payments & Revenue",
    href: "/admin/payments",
    icon: FaCreditCard,
  },
  { label: "Messages", href: "/admin/messages", icon: MdSms },
  { label: "Settings", href: "/admin/settings", icon: FaGear, muted: true },
];

/** Marketplace admin sidebar (Figma admin p81): outline icons, muted labels. */
export const MARKETPLACE_NAV: NavItem[] = [
  { label: "Dashboard", href: "/admin/marketplace", icon: LayoutDashboardIcon },
  {
    label: "Marketplace Users",
    href: "/admin/marketplace/users",
    icon: UsersRoundIcon,
  },
  {
    label: "Listings Management",
    href: "/admin/marketplace/listings",
    icon: SquareMenuIcon,
  },
  {
    label: "Messages & Link Moderation",
    href: "/admin/marketplace/messages",
    icon: MessageSquareIcon,
  },
  {
    label: "Subscriptions",
    href: "/admin/marketplace/subscriptions",
    icon: TagIcon,
  },
  {
    label: "Reports & Violations",
    href: "/admin/marketplace/reports",
    icon: CircleAlertIcon,
  },
  {
    label: "Featured Dogs",
    href: "/admin/marketplace/featured",
    icon: SparklesIcon,
  },
  {
    label: "Settings",
    href: "/admin/marketplace/settings",
    icon: SettingsIcon,
  },
];

function isActive(path: string, href: string, from: string | null) {
  if (href === "/admin" || href === "/admin/marketplace") return path === href;
  if (href === "/admin/settings" && path.startsWith("/admin/legal/"))
    return true;
  // A breeder profile opened from a listing (?from=/admin/marketplace/listings/…)
  // keeps "Listings Management" highlighted, per the marketplace design.
  if (from && path.startsWith("/admin/marketplace/users/")) {
    const fromListings = from.startsWith("/admin/marketplace/listings");
    if (href === "/admin/marketplace/listings") return fromListings;
    if (href === "/admin/marketplace/users" && fromListings) return false;
  }
  return path === href || path.startsWith(`${href}/`);
}

function SidebarContent({
  panel,
  onNavigate,
}: {
  panel: AdminPanel;
  onNavigate?: () => void;
}) {
  const path = usePathname();
  const from = useSearchParams().get("from");
  const router = useRouter();
  const { signOut } = useSession();
  const market = panel === "marketplace";
  const nav = market ? MARKETPLACE_NAV : REGISTRY_NAV;

  return (
    <div className="flex h-full flex-col justify-between bg-lavender pt-4 pb-8">
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="pb-9 pl-[27px]">
          <Link href={PANEL_HOME[panel]} onClick={onNavigate}>
            <Image
              src="/icon.webp"
              alt="Bully Pedex"
              width={103}
              height={61}
              className="h-[58px] w-[98px] object-contain object-left"
              priority
            />
          </Link>
        </div>

        <nav
          className={cn(
            "flex min-h-0 flex-1 flex-col overflow-y-auto px-4",
            market ? "gap-3" : "gap-2.5",
          )}
        >
          {nav.map((item) => {
            const active = isActive(path, item.href, from);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center rounded-lg text-sm leading-5 transition-colors",
                  market
                    ? "gap-2.5 px-4 py-[7px] tracking-[0.01em]"
                    : "gap-3 px-4 py-2.5",
                  item.muted && "-mt-1",
                  active
                    ? "bg-brand font-semibold text-white"
                    : market || item.muted
                      ? "font-medium text-[#67647e] hover:bg-white/60"
                      : "font-medium text-ink hover:bg-white/60",
                )}
              >
                <Icon
                  className={cn(
                    "shrink-0",
                    market ? "size-4" : "size-[18px]",
                    active
                      ? "text-white"
                      : market || item.muted
                        ? "text-[#67647e]"
                        : "text-[#334155]",
                  )}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#e2bfb5] px-4 pt-6">
        <button
          type="button"
          onClick={() => {
            onNavigate?.();
            signOut();
            writeAdminPanel(null);
            router.push("/admin/auth/signin");
          }}
          className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-danger hover:bg-white/60"
        >
          <LogOutIcon className="size-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const { user, ready } = useSession();
  const router = useRouter();
  const path = usePathname();
  const admin = user?.role === "admin" ? user : DEMO_ADMIN;
  const signedIn = ready && user?.role === "admin";

  // Panel picked by "Select Role" at sign-in; shared routes (profile,
  // notifications, legal) keep the admin's own panel.
  const [chosen, setChosen] = React.useState<AdminPanel | null>(null);
  const [last, setLast] = React.useState<AdminPanel | null>(null);
  const pathPanel = panelForPath(path);
  React.useEffect(() => setChosen(readAdminPanel()), []);
  // Remember the last panel shown so shared routes keep its sidebar.
  React.useEffect(() => {
    if (pathPanel) setLast(pathPanel);
  }, [pathPanel]);
  const panel: AdminPanel = pathPanel ?? chosen ?? last ?? "registry";

  React.useEffect(() => {
    if (!ready) return;
    if (user?.role !== "admin") {
      router.replace("/admin/auth/signin");
      return;
    }
    // An admin signed in to one panel can't wander into the other one.
    if (chosen && pathPanel && pathPanel !== chosen)
      router.replace(PANEL_HOME[chosen]);
  }, [ready, user, chosen, pathPanel, router]);

  return (
    <div className="flex min-h-dvh bg-admin-bg text-ink">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] lg:block">
        <SidebarContent panel={panel} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-white px-4 sm:px-8">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="rounded-lg p-2 lg:hidden"
                aria-label="Open navigation"
              >
                <MenuIcon className="size-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <SheetHeader className="sr-only">
                <SheetTitle>Admin navigation</SheetTitle>
                <SheetDescription>Bully Pedex admin sections</SheetDescription>
              </SheetHeader>
              <SidebarContent panel={panel} onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
          <div className="hidden lg:block" />

          <div className="flex items-center gap-4">
            <Link
              href="/admin/notifications"
              aria-label="Notifications"
              className="relative grid size-9 place-items-center rounded-full border border-[#eef0f4] bg-white shadow-xs"
            >
              <BellIcon className="size-4 text-ink" />
              <span className="absolute top-2 right-2.5 size-1.5 rounded-full bg-[#ef4444]" />
            </Link>
            <Link
              href={
                panel === "marketplace"
                  ? "/admin/marketplace/profile"
                  : "/admin/profile"
              }
              className="flex items-center gap-3"
            >
              <div className="text-right leading-tight">
                <p className="text-sm font-semibold text-ink">{admin.name}</p>
                <p className="text-[10px] font-medium tracking-wide text-ink-muted uppercase">
                  Admin
                </p>
              </div>
              <Image
                src={admin.avatar}
                alt={admin.name}
                width={40}
                height={40}
                className="size-10 rounded-full border-2 border-[#d7f2e3] object-cover"
              />
            </Link>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-7">
          {signedIn ? children : null}
        </main>
      </div>
    </div>
  );
}
