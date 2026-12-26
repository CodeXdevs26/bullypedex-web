import { cn } from "@/lib/utils";

/** Decorative paw-print watermark used across the marketing pages (Figma fill #e0e7ff). */
export function PawPrint({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("pointer-events-none fill-[#e0e7ff]", className)}
    >
      <ellipse cx="32" cy="44" rx="14" ry="12" />
      <ellipse cx="14" cy="28" rx="6" ry="8" transform="rotate(-20 14 28)" />
      <ellipse cx="25" cy="16" rx="6" ry="8.5" transform="rotate(-6 25 16)" />
      <ellipse cx="39" cy="16" rx="6" ry="8.5" transform="rotate(6 39 16)" />
      <ellipse cx="50" cy="28" rx="6" ry="8" transform="rotate(20 50 28)" />
    </svg>
  );
}
