"use client";

import {
  DownloadIcon,
  LogOutIcon,
  MenuIcon,
  StoreIcon,
  UserIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useScrollPosition } from "react-haiku";
import { DownloadAppDialog } from "@/components/site/download-app-dialog";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

const navs = [
  { label: "Homepage", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Register A Dog", href: "/registry" },
  { label: "Database", href: "/database" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "Events", href: "/events" },
  { label: "Resources", href: "/resources" },
];

/** Figma labels the registry link "Registry" while you are inside the registry flow. */
function navLabel(path: string, nav: (typeof navs)[number]) {
  return nav.href === "/registry" && isNavActive(path, nav.href)
    ? "Registry"
    : nav.label;
}

function isNavActive(path: string, href: string) {
  return href === "/"
    ? path === "/"
    : path === href || path.startsWith(`${href}/`);
}

export const ACCOUNT_LINKS = [
  { label: "My Account", href: "/account", icon: UserIcon },
  {
    label: "Marketplace Dashboard",
    href: "/marketplace/dashboard",
    icon: StoreIcon,
  },
];

function AccountMenu() {
  const { user, signOut } = useSession();
  if (!user) return null;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label="Account menu"
          className="size-10 rounded-full text-[#6b7280] hover:bg-lavender-soft hover:text-ink"
        >
          <UserIcon className="size-[22px]" strokeWidth={1.5} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="font-normal">
          <p className="text-sm font-semibold text-foreground">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {ACCOUNT_LINKS.map((l) => (
          <DropdownMenuItem key={l.href} asChild>
            <Link href={l.href}>
              <l.icon />
              {l.label}
            </Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={() => signOut()}>
          <LogOutIcon />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function DownloadAppButton({ className }: { className?: string }) {
  return (
    <DownloadAppDialog>
      <Button
        className={cn(
          "h-[50px] gap-2.5 rounded-[10px] bg-brand px-[22px] text-lg font-normal hover:bg-brand-hover",
          className,
        )}
      >
        <DownloadIcon className="size-6" />
        Download App
      </Button>
    </DownloadAppDialog>
  );
}

/**
 * Site header (Figma: logo 103x61, enlarged 25% after client feedback; Inter 16 links, active link in brand, "Sign in" + "Download App").
 * Fixed; pages under (view) offset their content by h-16 / md:h-24.
 */
export default function Navbar() {
  const path = usePathname();
  const { user, ready, signOut } = useSession();
  const [scroll] = useScrollPosition();
  const scrollY = typeof scroll === "function" ? 0 : scroll.y;
  const scrolled = scrollY >= 24;

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 z-50 h-16 w-full bg-white transition-shadow md:h-24",
        scrolled && "shadow-[0_6px_24px_-12px_rgba(16,13,37,0.18)]",
      )}
    >
      <div className="container-site flex h-full items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" aria-label="Bully Pedex home" className="shrink-0">
          <Image
            src="/icon.webp"
            className="h-[50px] w-auto object-contain md:h-[76px]"
            height={76}
            width={115}
            alt="Bully Pedex"
            priority
          />
        </Link>

        {/* Desktop links (xl+) */}
        <div className="hidden items-center gap-6 whitespace-nowrap xl:flex">
          {navs.map((nav) => {
            const active = isNavActive(path, nav.href);
            return (
              <Link
                key={nav.href}
                href={nav.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-base transition-colors hover:text-brand",
                  active ? "font-medium text-brand" : "text-ink",
                )}
              >
                {navLabel(path, nav)}
              </Link>
            );
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "hidden items-center gap-6 sm:flex",
              !ready && "invisible",
            )}
          >
            {user ? (
              <AccountMenu />
            ) : (
              <Link
                href="/auth/signin"
                className="text-lg font-medium text-[#323232] transition-colors hover:text-brand"
              >
                Sign in
              </Link>
            )}
            <DownloadAppButton />
          </div>

          {/* Mobile menu (below xl) */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="xl:hidden"
                aria-label="Open menu"
              >
                <MenuIcon className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[85%] flex-col sm:max-w-sm"
            >
              <SheetHeader>
                <SheetTitle>
                  <Image
                    src="/icon.webp"
                    className="h-10 w-auto"
                    height={61}
                    width={92}
                    alt="Bully Pedex"
                  />
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Site navigation
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-4">
                {navs.map((nav) => {
                  const active = isNavActive(path, nav.href);
                  return (
                    <SheetClose asChild key={nav.href}>
                      <Link
                        href={nav.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "rounded-lg px-3 py-2.5 text-base transition-colors hover:bg-lavender-soft",
                          active
                            ? "bg-lavender font-semibold text-brand"
                            : "text-ink",
                        )}
                      >
                        {navLabel(path, nav)}
                      </Link>
                    </SheetClose>
                  );
                })}
              </div>

              <SheetFooter>
                {user ? (
                  <>
                    <div className="px-1 pb-1">
                      <p className="text-sm font-semibold text-ink">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-ink-muted">
                        {user.email}
                      </p>
                    </div>
                    {ACCOUNT_LINKS.map((l) => (
                      <SheetClose asChild key={l.href}>
                        <Button
                          variant="outline"
                          size="lg"
                          className="justify-start"
                          asChild
                        >
                          <Link href={l.href}>
                            <l.icon />
                            {l.label}
                          </Link>
                        </Button>
                      </SheetClose>
                    ))}
                    <SheetClose asChild>
                      <Button
                        variant="ghost"
                        size="lg"
                        className="justify-start text-destructive"
                        onClick={() => signOut()}
                      >
                        <LogOutIcon />
                        Sign out
                      </Button>
                    </SheetClose>
                  </>
                ) : (
                  <SheetClose asChild>
                    <Button variant="outline" size="lg" asChild>
                      <Link href="/auth/signin">Sign in</Link>
                    </Button>
                  </SheetClose>
                )}
                <DownloadAppButton className="h-11 text-base sm:hidden" />
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
