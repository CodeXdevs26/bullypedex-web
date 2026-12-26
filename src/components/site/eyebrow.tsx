import type React from "react";
import { cn } from "@/lib/utils";

/** Small outlined pill used above page titles ("FAQ", "Resources"). */
export function EyebrowPill({
  children,
  icon,
  className,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full border border-[#8f43e2] px-4 py-2 text-xs font-semibold text-brand",
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

/** Uppercase eyebrow with a short accent bar ("ABOUT BULLY PEDEX", "OUR COMMITMENT"). */
export function EyebrowLine({
  children,
  centered,
  className,
}: {
  children: React.ReactNode;
  centered?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3",
        centered && "justify-center",
        className,
      )}
    >
      <span
        className={cn(
          "h-[3px] rounded-full bg-brand",
          centered ? "w-10" : "w-7",
        )}
      />
      <span className="text-[13px] font-bold tracking-[0.12em] text-brand uppercase md:text-[15px]">
        {children}
      </span>
      {centered && <span className="h-[3px] w-10 rounded-full bg-brand" />}
    </div>
  );
}
