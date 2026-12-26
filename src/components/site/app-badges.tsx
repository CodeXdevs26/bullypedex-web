import Image from "next/image";
import { APP_LINKS } from "@/lib/mock/site";
import { cn } from "@/lib/utils";

/** Google Play + App Store badges (Figma "Mobile app store badge", 176x52 / 156x52). */
export function AppBadges({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const h = size === "sm" ? "h-10" : "h-11 md:h-[52px]";
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <a
        href={APP_LINKS.android}
        target="_blank"
        rel="noreferrer"
        aria-label="Get it on Google Play"
      >
        <Image
          src="/download-android-app.svg"
          width={176}
          height={52}
          alt="Get it on Google Play"
          className={cn("w-auto", h)}
        />
      </a>
      <a
        href={APP_LINKS.ios}
        target="_blank"
        rel="noreferrer"
        aria-label="Download on the App Store"
      >
        <Image
          src="/download-ios-app.svg"
          width={156}
          height={52}
          alt="Download on the App Store"
          className={cn("w-auto", h)}
        />
      </a>
    </div>
  );
}
