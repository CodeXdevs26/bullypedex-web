import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Resource } from "@/lib/mock/site";

/** Resource grid card (Figma 298x261: image 273x176 + title/excerpt + arrow). */
export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <Link
      href={`/resources/${resource.id}`}
      className="group flex flex-col gap-3 rounded-2xl border border-[#eceaf6] bg-white p-3 shadow-[0_4px_18px_-8px_rgba(16,13,37,0.12)] transition-all hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[0_12px_28px_-12px_rgba(67,37,245,0.35)]"
    >
      <div className="relative aspect-[273/176] overflow-hidden rounded-xl bg-lavender-soft">
        <Image
          src={resource.image}
          alt={resource.title}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex items-start justify-between gap-3 px-1 pb-1">
        <div className="min-w-0 space-y-1">
          <h3 className="line-clamp-1 text-[15px] font-semibold text-ink">
            {resource.title}
          </h3>
          <p className="line-clamp-2 font-jakarta text-xs leading-relaxed text-ink-muted">
            {resource.excerpt}
          </p>
        </div>
        <ArrowUpRightIcon className="mt-0.5 size-[18px] shrink-0 text-ink transition-colors group-hover:text-brand" />
      </div>
    </Link>
  );
}
