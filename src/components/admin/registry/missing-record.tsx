import { SearchXIcon } from "lucide-react";
import Link from "next/link";

/** Shown by detail pages when the id in the URL is not in the mock data. */
export function MissingRecord({
  what,
  back,
}: {
  what: string;
  back: { href: string; label: string };
}) {
  return (
    <div className="grid place-items-center rounded-xl border border-[#eef0f4] bg-white px-6 py-20 text-center">
      <SearchXIcon className="size-10 text-[#94a3b8]" />
      <h1 className="mt-4 text-xl font-semibold text-ink">{what} not found</h1>
      <p className="mt-1 text-sm text-ink-muted">
        It may have been removed, or the link is incorrect.
      </p>
      <Link
        href={back.href}
        className="mt-6 inline-flex h-10 items-center rounded-lg bg-brand px-5 text-sm font-medium text-white hover:bg-brand-hover"
      >
        {back.label}
      </Link>
    </div>
  );
}
