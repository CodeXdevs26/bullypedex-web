"use client";

import { List, Mars, Plus } from "lucide-react";
import Image from "next/image";
import type React from "react";

export type BrowseCategory = "puppies" | "adult" | "stud" | "all";

const CATEGORIES: {
  id: BrowseCategory;
  title: string;
  description: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "puppies",
    title: "Puppies",
    description: "Find quality puppies",
    icon: (
      <Image
        src="/figma/marketplace/category-puppy.png"
        alt=""
        width={76}
        height={64}
        className="h-16 w-[76px]"
      />
    ),
  },
  {
    id: "adult",
    title: "Adult Dogs",
    description: "Available dogs",
    icon: (
      <Image
        src="/figma/marketplace/category-puppy.png"
        alt=""
        width={76}
        height={64}
        className="h-16 w-[76px]"
      />
    ),
  },
  {
    id: "stud",
    title: "Stud Services",
    description: "Find stud opportunities",
    icon: <Mars className="size-[68px] text-[#7b46d6]" strokeWidth={2.4} />,
  },
  {
    id: "all",
    title: "All Listings",
    description: "Browse the marketplace",
    icon: <List className="size-[72px] text-[#7b46d6]" strokeWidth={2.6} />,
  },
];

/** Public landing: hero + four browse categories (Figma 44403:21867, review board 46629:1002). */
export function MarketplaceLanding({
  onCategory,
  onCreateListing,
}: {
  onCategory: (c: BrowseCategory) => void;
  onCreateListing: () => void;
}) {
  return (
    <main className="container-site pt-26 pb-24 md:pt-34 lg:pt-40 lg:pb-[200px]">
      <section className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,649px)] lg:gap-0">
        <div>
          <div className="flex items-center gap-3 sm:gap-6">
            <span className="h-0.5 w-6 bg-brand sm:w-[88px]" />
            <span className="shrink-0 text-xs font-semibold tracking-[0.2em] sm:tracking-[0.28em] text-[#3d295c] sm:text-[18.5px]">
              BULLY PEDEX MARKETPLACE
            </span>
            <span className="h-0.5 w-6 bg-brand sm:w-[84px]" />
          </div>
          <h1 className="mt-6 font-bold tracking-[-0.01em]">
            <span className="block text-[36px] leading-tight text-[#0b0d16] sm:text-[48px] xl:text-[56px] xl:leading-[83px]">
              Buy, Sell &amp; Showcase
            </span>
            <span className="block pr-2 text-[60px] leading-[1.15] italic text-brand sm:text-[76px] xl:text-[91px] xl:leading-[116px]">
              Your Dogs
            </span>
          </h1>
          <p className="mt-5 max-w-[662px] text-lg leading-[1.55] text-[#5c5c69] sm:text-[25px]">
            List puppies, adult dogs, and stud services to a nationwide bully
            community.
          </p>
          <button
            type="button"
            onClick={onCreateListing}
            className="mt-10 inline-flex h-[60px] items-center gap-3 rounded-[10px] bg-brand px-7 text-lg font-semibold text-white shadow-[0_12px_24px_rgba(67,37,245,0.28)] transition-colors hover:bg-brand-hover sm:mt-14 sm:h-[76px] sm:px-8 sm:text-[23.5px]"
          >
            <Plus className="size-7 sm:size-[35px]" strokeWidth={2.5} />
            Create Listing
          </button>
        </div>
        <div className="relative mx-auto w-full max-w-[649px]">
          <Image
            src="/figma/marketplace/hero-dogs.webp"
            alt="Four bully breed dogs"
            width={649}
            height={529}
            priority
            className="h-auto w-full"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[50px] bg-gradient-to-t from-white to-transparent" />
        </div>
      </section>

      <section className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-[104px] lg:grid-cols-4 lg:gap-[22px]">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onCategory(c.id)}
            className="flex h-[108px] items-center gap-4 rounded-[14px] border border-[#eceaf3] bg-white px-4 text-left shadow-[0_2px_10px_rgba(16,24,40,0.06)] transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_10px_24px_rgba(67,37,245,0.12)]"
          >
            <span className="flex w-[76px] shrink-0 justify-center">
              {c.icon}
            </span>
            <span className="min-w-0">
              <span className="block text-[23.5px] leading-[31px] font-semibold text-[#101828]">
                {c.title}
              </span>
              <span className="mt-1 block text-[14.3px] leading-[27px] text-[#595c6b]">
                {c.description}
              </span>
            </span>
          </button>
        ))}
      </section>
    </main>
  );
}
