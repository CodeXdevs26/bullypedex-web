import { CheckIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Filled brand check bullets ("Manage every dog", "Track every application" ...). */
export function CheckList({
  items,
  className,
}: {
  items: readonly string[];
  className?: string;
}) {
  return (
    <ul className={cn("space-y-2.5", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-2.5 text-[13px] font-semibold text-ink"
        >
          <span className="flex size-[21px] shrink-0 items-center justify-center rounded-full bg-brand text-white">
            <CheckIcon className="size-3" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
