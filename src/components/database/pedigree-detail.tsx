"use client";

/** /database/[id] — pedigree detail (Figma 44327:10054); free users see Limit Access, signed-out users the sign-in gate. */
import {
  ArrowLeftIcon,
  BadgeCheckIcon,
  ClockIcon,
  HeartIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { SignInGate } from "@/components/registry/sign-in-gate";
import { findDatabaseDog, getPedigree } from "@/lib/mock/registry";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { LimitAccessPanel } from "./access";
import { PedigreeTree } from "./pedigree-tree";

export function PedigreeDetail({ id }: { id: string }) {
  const { user, ready } = useSession();
  const [favorite, setFavorite] = useState(false);
  const [gate, setGate] = useState(true);
  const dog = findDatabaseDog(decodeURIComponent(id));

  if (!dog)
    return (
      <main className="container-site pt-24 pb-20 md:pt-[142px]">
        <Link
          href="/database"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand"
        >
          <ArrowLeftIcon className="size-3.5" /> Back to Database
        </Link>
        <div className="mt-10 rounded-3xl border border-dashed border-slate-200 p-12 text-center">
          <h1 className="text-2xl font-bold text-ink">Dog not found</h1>
          <p className="mt-2 text-ink-muted">
            No registered dog matches “{id}”.
          </p>
        </div>
      </main>
    );

  const canSeeTree = ready && user?.plan === "full";

  return (
    <main className="container-site pt-24 pb-20 md:pt-[142px] lg:pb-[100px]">
      <div className="flex items-center justify-between gap-4 border-b border-[#f3f4f6] py-6 md:px-6">
        <Link
          href="/database"
          className="inline-flex items-center gap-2 text-sm leading-5 font-medium text-brand hover:underline"
        >
          <ArrowLeftIcon className="size-3.5" /> Back to Database
        </Link>
        <button
          type="button"
          disabled={!user}
          onClick={() => {
            setFavorite((f) => !f);
            toast.success(
              favorite ? "Removed from favorites" : "Added to favorites",
            );
          }}
          className="inline-flex items-center gap-2 text-sm leading-5 font-medium text-brand disabled:opacity-50"
        >
          <HeartIcon className={cn("size-3.5", favorite && "fill-brand")} />
          {favorite ? "Saved to favorites" : "Add to favorite"}
        </button>
      </div>

      <section className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-12">
        {/* biome-ignore lint/performance/noImgElement: mock photo from /public */}
        <img
          src={dog.photo}
          alt={dog.name}
          className="h-[240px] w-full rounded-[13.5px] object-cover sm:w-[265px]"
        />
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-start gap-[11px]">
            <h1 className="text-4xl leading-[48px] font-bold tracking-[-1.2px] text-ink md:text-5xl">
              {dog.name}
            </h1>
            {dog.status === "Registered" ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-[#f0efff] px-3 py-1.5 text-sm leading-5 font-semibold text-brand">
                <BadgeCheckIcon className="size-3.5" /> Verified Registration
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-sm leading-5 font-semibold text-warning">
                <ClockIcon className="size-3.5" /> Registration Pending
              </span>
            )}
          </div>
          <div className="flex flex-col gap-3.5">
            <span className="text-sm leading-5 font-medium tracking-[0.7px] text-ink-muted">
              BPKC ID
            </span>
            <span className="text-2xl leading-8 font-bold text-ink">
              {dog.regNo}
            </span>
            <span className="text-lg leading-7 font-medium text-ink-muted">
              {dog.sex} • {dog.color}
            </span>
          </div>
        </div>
      </section>

      <div className="mt-10 md:mt-14">
        {!ready ? (
          <div className="h-80 animate-pulse rounded-3xl bg-slate-50" />
        ) : canSeeTree ? (
          <PedigreeTree pedigree={getPedigree(dog)} />
        ) : user ? (
          <LimitAccessPanel />
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-slate-200 p-10 text-center">
            <p className="text-ink-muted">
              Sign in to view the full 3-generation pedigree.
            </p>
            <button
              type="button"
              onClick={() => setGate(true)}
              className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white"
            >
              Sign in to continue
            </button>
            <SignInGate
              open={gate}
              onOpenChange={setGate}
              message="Create a free account to view full pedigrees or use the simulator."
              backLabel="Back to Database"
            />
          </div>
        )}
      </div>
    </main>
  );
}
