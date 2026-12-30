"use client";

import { ZoomInIcon } from "lucide-react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const SRC = "/cert-deebo.png";
const ALT = "Official three generation Bully Pedex pedigree certificate";

/** Sample pedigree certificate on the homepage hero: tap or click to enlarge it. */
export function CertificatePreview() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Enlarge the sample pedigree certificate"
          className="group relative block w-full cursor-zoom-in rounded-md"
        >
          <Image
            src={SRC}
            alt={ALT}
            width={620}
            height={439}
            unoptimized
            priority
            sizes="(min-width: 1024px) 620px, 100vw"
            className="h-auto w-full rounded-md shadow-[0_18px_40px_-22px_rgba(16,13,37,0.45)]"
          />
          <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors group-hover:bg-brand">
            <ZoomInIcon className="size-3.5" />
            Enlarge
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] w-[calc(100%-1rem)] max-w-[1100px] gap-3 p-3 sm:max-w-[1100px] sm:p-4">
        <DialogTitle className="pr-10 text-base font-semibold text-ink">
          Sample pedigree certificate
        </DialogTitle>
        <DialogDescription className="sr-only">
          Enlarged view of a three generation Bully Pedex pedigree. Scroll
          sideways to see every detail.
        </DialogDescription>
        {/* Wider than a phone screen on purpose: pan sideways to read the small print. */}
        <div
          data-lenis-prevent
          className="max-h-[78dvh] overflow-auto rounded-md border border-[#eceaf6]"
        >
          <Image
            src={SRC}
            alt={ALT}
            width={620}
            height={439}
            unoptimized
            className="h-auto w-full min-w-[760px]"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
