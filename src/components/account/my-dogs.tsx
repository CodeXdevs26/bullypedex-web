"use client";

import { CirclePlusIcon, Trash2Icon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { AccountHeading } from "./account-shell";
import { useMyDogs } from "./dogs-store";

/** Dogs the member added from "Add Dog" (not drawn in the design; the list the Add Dog flow lands on). */
export function MyDogs() {
  const { dogs, remove } = useMyDogs();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <AccountHeading>My Dogs</AccountHeading>
        <Link
          href="/account/dogs/new"
          className="inline-flex h-11 items-center gap-2 rounded-3xl bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          <CirclePlusIcon className="size-4" />
          Add Dog
        </Link>
      </div>

      {dogs.length === 0 ? (
        <div className="mt-6 rounded-[14px] border-[0.8px] border-[#e5e7eb] bg-white px-6 py-12 text-center">
          <p className="text-base font-semibold text-ink">No dogs added yet</p>
          <p className="mt-2 text-sm text-ink-muted">
            Dogs you add to your account will appear here.
          </p>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {dogs.map((d) => (
            <li
              key={d.id}
              className="flex items-center gap-4 rounded-[14px] border-[0.8px] border-[#e5e7eb] bg-white p-3"
            >
              <span className="relative size-16 shrink-0 overflow-hidden rounded-[12px] bg-[#f3f4f6]">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-semibold text-ink">
                  {d.name}
                </p>
                <p className="mt-0.5 truncate text-sm text-ink-muted">
                  {[d.breed, d.gender, d.color].filter(Boolean).join(" · ")}
                </p>
                <p className="mt-0.5 text-xs text-[#99a1af]">
                  Added{" "}
                  {new Date(d.addedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                  {d.kennel ? ` · ${d.kennel}` : ""}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Remove ${d.name}`}
                onClick={() => {
                  remove(d.id);
                  toast.success(`${d.name} removed from your account`);
                }}
                className="grid size-9 shrink-0 place-items-center rounded-lg text-danger hover:bg-rose-50"
              >
                <Trash2Icon className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
