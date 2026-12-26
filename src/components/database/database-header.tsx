"use client";

/**
 * "Bully Pedex Database" title + Search / Mating Simulator switch.
 * Public visitors get two separate buttons (Figma 44403:18659); signed-in users get a
 * pill tab group (Figma 44327:9745, 44403:8066).
 */
import { FlaskConicalIcon, SearchIcon } from "lucide-react";
import Link from "next/link";
import type React from "react";
import { cn } from "@/lib/utils";

type Tab = "search" | "mating";

export function DatabaseHeader({
  active,
  variant,
  size = "lg",
  onGatedClick,
  aside,
  below,
}: {
  active: Tab;
  variant: "public" | "member";
  size?: "lg" | "sm";
  /** public variant: called instead of navigating to the simulator */
  onGatedClick?: () => void;
  aside?: React.ReactNode;
  below?: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-col gap-[22px]">
      <div className="flex flex-col gap-[29px]">
        <div className="flex flex-col gap-4">
          <h1 className="text-[32px] leading-none font-bold tracking-[-0.02em] text-[#111111] md:text-[40px]">
            Bully Pedex Database
          </h1>
          <p className="text-base tracking-[-0.02em] text-[#737373] md:text-lg">
            Explore dog pedigrees or simulate a breeding.
          </p>
        </div>

        {variant === "public" ? (
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Link
              href="/database"
              className={cn(
                "flex h-[46px] w-full items-center justify-center gap-2 rounded-3xl px-4 text-base font-medium shadow-xs transition-colors sm:w-[220px]",
                active === "search"
                  ? "bg-brand text-white hover:bg-brand-hover"
                  : "border-[1.5px] border-brand bg-[#fdfcff] text-slate-700",
              )}
            >
              <SearchIcon className="size-3.5" /> Search Pedigree
            </Link>
            <button
              type="button"
              onClick={onGatedClick}
              className="flex h-[46px] w-full items-center justify-center gap-2 rounded-3xl border-[1.5px] border-brand bg-[#fdfcff] px-4 text-base font-medium text-slate-700 transition-colors hover:bg-lavender-soft sm:w-[220px]"
            >
              <FlaskConicalIcon className="size-3.5" /> Mating Simulator
            </button>
          </div>
        ) : (
          <div
            role="tablist"
            aria-label="Database tools"
            className={cn(
              "flex w-full items-center rounded-[30px] bg-slate-200/80 sm:w-fit",
              size === "lg" ? "gap-1.5 px-1.5 py-[5px]" : "p-1",
            )}
          >
            {(
              [
                {
                  key: "search",
                  label: "Search Pedigree",
                  href: "/database",
                  Icon: SearchIcon,
                },
                {
                  key: "mating",
                  label: "Mating Simulator",
                  href: "/database/mating-simulator",
                  Icon: FlaskConicalIcon,
                },
              ] as const
            ).map(({ key, label, href, Icon }) => (
              <Link
                key={key}
                role="tab"
                aria-selected={active === key}
                href={href}
                className={cn(
                  "flex flex-1 items-center justify-center gap-2 rounded-3xl transition-colors sm:flex-none",
                  size === "lg"
                    ? "h-[46px] px-4 text-sm sm:w-[220px] sm:text-base"
                    : "h-9 px-3 text-xs sm:w-[166px]",
                  active === key
                    ? "bg-brand font-medium text-white shadow-xs"
                    : "text-ink-muted hover:text-ink",
                )}
              >
                <Icon className={size === "lg" ? "size-3.5" : "size-4"} />{" "}
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>
      {below}
      {aside}
    </div>
  );
}
