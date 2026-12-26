import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import { CheckList } from "../check-list";
import { DownloadAppDialog } from "../download-app-dialog";
import { PawPrint } from "../paw-print";

const ITEMS = [
  "Manage every dog",
  "Track every application",
  "Access certificates",
] as const;

function LearnAboutAppButton() {
  return (
    <DownloadAppDialog>
      <button
        type="button"
        className="inline-flex h-[43px] w-fit items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
      >
        Learn About Our App
        <ArrowRightIcon className="size-4" />
      </button>
    </DownloadAppDialog>
  );
}

/** Breeder dashboard + delivery cards (Figma 44929:7827). */
export function HomeAppPromo() {
  return (
    <section className="container-site grid gap-8 py-16 md:py-20 lg:grid-cols-2 lg:gap-6">
      {/* Breeder dashboard */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex max-w-[395px] flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="text-[30px] leading-[1.05] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
              Your Complete
              <br />
              Breeder Dashboard
            </h2>
            <p className="text-sm text-ink-muted">
              Manage your dogs, pedigrees and registrations in one place.
            </p>
          </div>
          <CheckList items={ITEMS} />
          <LearnAboutAppButton />
        </div>
        <Image
          src="/db.webp"
          alt="Bully Pedex kennel dashboard on a phone"
          width={1024}
          height={1536}
          sizes="210px"
          className="hidden h-[313px] w-auto shrink-0 object-contain sm:block"
        />
      </div>

      {/* Fast, trackable delivery */}
      <div className="relative isolate flex min-h-[326px] items-center overflow-hidden rounded-2xl bg-white px-5 py-8 sm:px-6">
        <Image
          src="/deliver.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 640px, 100vw"
          className="-z-20 object-cover object-right"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white via-white/85 to-transparent sm:via-white/60" />
        <PawPrint className="absolute top-[30%] left-[22%] -z-10 w-[90px] opacity-60" />
        <div className="flex max-w-[395px] flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="text-[30px] leading-[1.05] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
              Fast, Trackable
              <br />
              Delivery
            </h2>
            <p className="max-w-[300px] text-sm text-ink-muted">
              Manage your dogs, pedigrees and registrations in one place.
            </p>
          </div>
          <CheckList items={ITEMS} />
          <LearnAboutAppButton />
        </div>
      </div>
    </section>
  );
}
