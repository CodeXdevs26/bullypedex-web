import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PawPrint } from "../paw-print";

/** "Breeds We Register" with the breed-selection app mockup (Figma 44929:5196). */
export function HomeBreeds() {
  return (
    <section className="relative overflow-hidden">
      <PawPrint className="absolute top-4 left-[-20px] w-[110px] rotate-[-20deg] opacity-80" />
      <PawPrint className="absolute bottom-[-30px] left-[34%] hidden w-[140px] rotate-12 opacity-70 md:block" />
      <PawPrint className="absolute top-1/3 right-[34%] hidden w-[110px] rotate-[-10deg] opacity-70 md:block" />
      <div className="container-site relative grid items-center gap-10 py-16 md:grid-cols-2 md:py-20">
        <div className="flex flex-col gap-6">
          <h2 className="text-[34px] leading-tight font-bold tracking-[-0.02em] text-ink md:text-[46px]">
            Breeds We Register
          </h2>
          <p className="flex items-start gap-3 text-base text-ink-muted md:items-center md:text-lg">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#5b32e6] font-serif text-lg font-bold text-white italic">
              i
            </span>
            Select your dog breed to view registration requirements
          </p>
          <Link
            href="/database"
            className="mt-2 inline-flex h-12 w-fit items-center gap-2 rounded-[10px] bg-[#5b32e6] px-6 text-base font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            View Registered Dog
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
        <div className="flex justify-center md:justify-end md:pr-16">
          <Image
            src="/breeds.webp"
            alt="Bully Pedex app breed selection screen"
            width={1014}
            height={1551}
            sizes="222px"
            className="h-[300px] w-auto md:h-[339px]"
          />
        </div>
      </div>
    </section>
  );
}
