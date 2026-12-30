"use client";

import Image from "next/image";
import { toast } from "sonner";
import { APP_LINKS, APP_LIVE } from "@/lib/mock/site";
import { cn } from "@/lib/utils";

const STORES = [
  {
    key: "android",
    src: "/download-android-app.svg",
    label: "Get it on Google Play",
    store: "Google Play",
  },
  {
    key: "ios",
    src: "/download-ios-app.svg",
    label: "Download on the App Store",
    store: "App Store",
  },
] as const;

/**
 * Google Play + App Store badges, both drawn at the same size (176x52 artwork).
 * Each badge links to its store only once `APP_LIVE` marks that listing as published;
 * until then it says the app is coming soon.
 * `fill` stretches the pair over two equal columns (homepage hero).
 */
export function AppBadges({
  className,
  size = "md",
  fill = false,
}: {
  className?: string;
  size?: "sm" | "md";
  fill?: boolean;
}) {
  const img = fill
    ? "h-auto w-full"
    : cn("w-auto", size === "sm" ? "h-10" : "h-11 md:h-[52px]");
  return (
    <div
      className={cn(
        fill ? "grid grid-cols-2 gap-2.5" : "flex flex-wrap items-center gap-2",
        className,
      )}
    >
      {STORES.map(({ key, src, label, store }) =>
        APP_LIVE[key] ? (
          <a
            key={key}
            href={APP_LINKS[key]}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="transition-opacity hover:opacity-85"
          >
            <Image
              src={src}
              width={176}
              height={52}
              alt={label}
              className={img}
            />
          </a>
        ) : (
          <button
            key={key}
            type="button"
            aria-label={`${label} (coming soon)`}
            onClick={() =>
              toast(`The Bully Pedex app is coming soon to ${store}.`)
            }
            className="transition-opacity hover:opacity-85"
          >
            <Image
              src={src}
              width={176}
              height={52}
              alt={label}
              className={img}
            />
          </button>
        ),
      )}
    </div>
  );
}
