import { cn } from "@/lib/utils";

/** Faint square-grid page backdrop used behind the top of About / Registry (Figma "Group 33584"). */
export function GridBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 top-[90px] -z-10 h-[420px] bg-[linear-gradient(to_right,#f6f2fd_1px,transparent_1px),linear-gradient(to_bottom,#f6f2fd_1px,transparent_1px)] bg-size-[43.4px_54.3px] [mask-image:linear-gradient(to_bottom,black_70%,transparent)]",
        className,
      )}
    />
  );
}
