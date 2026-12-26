"use client";

/** Registered dog card (Figma "Bully Pedex / Registered Dog Card", 46584:19). */
import Link from "next/link";
import type { DatabaseDog } from "@/lib/mock/registry";
import { cn } from "@/lib/utils";
import DogSilhouette from "./dog-silhouette";

/** Small family-tree icon (Figma "Bully Pedex / Pedigree Tree Icon", 46584:9). */
export function PedigreeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={cn("size-7", className)}
      aria-hidden="true"
    >
      <path
        d="M14.5 9v5M5.5 18v-4h18v4"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="14.5"
        cy="5.5"
        r="3.5"
        fill="#fff"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <circle
        cx="5.5"
        cy="21.5"
        r="3.5"
        fill="#fff"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <circle
        cx="23.5"
        cy="21.5"
        r="3.5"
        fill="#fff"
        stroke="currentColor"
        strokeWidth="2.4"
      />
    </svg>
  );
}

export function DogCard({
  dog,
  onView,
}: {
  dog: DatabaseDog;
  onView?: () => void;
}) {
  const actionCls =
    "mx-auto flex h-[50px] w-full max-w-[342px] items-center justify-center gap-3 rounded-[14px] border-2 border-[#6500b8] bg-white text-lg font-bold text-[#7a47cf] shadow-[0_3px_5px_rgba(0,0,0,0.12)] transition-colors hover:bg-[#f7f0ff] md:text-xl";
  const action = (
    <>
      <PedigreeIcon className="text-[#6500b8]" />
      View Pedigree
    </>
  );
  return (
    <article className="card-lift relative flex flex-col items-center rounded-3xl border-[1.25px] border-[#e5e7eb] bg-white px-4 pt-9 pb-7 sm:px-8">
      <span
        className={cn(
          "absolute top-4 right-3 rounded-[10px] px-[7px] py-[5px] text-[15px] leading-[22px] font-bold text-white",
          dog.status === "Registered" ? "bg-[#7a47cf]" : "bg-warning",
        )}
      >
        {dog.status}
      </span>
      <div className="flex h-40 w-[254px] max-w-full items-end justify-center">
        <DogSilhouette name={dog.silhouette} className="h-full w-full" />
      </div>
      <h3 className="mt-3 w-full truncate text-center text-2xl leading-[38px] font-bold text-[#101828] md:text-[27px]">
        {dog.name}
      </h3>
      <p className="mt-1 text-center text-[17px] leading-6 font-medium text-[#101828]">
        Reg. No. {dog.regNo}
      </p>
      <p className="mt-1 text-center text-base leading-[23px] font-medium text-[#101828]">
        {dog.breed}
        <span className="px-2">|</span>
        {dog.sex}
      </p>
      <div className="mt-6 w-full">
        {onView ? (
          <button type="button" onClick={onView} className={actionCls}>
            {action}
          </button>
        ) : (
          <Link href={`/database/${dog.id}`} className={actionCls}>
            {action}
          </Link>
        )}
      </div>
    </article>
  );
}
