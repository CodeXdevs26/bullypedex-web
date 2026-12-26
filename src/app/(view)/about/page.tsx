import {
  DatabaseIcon,
  FileTextIcon,
  MonitorIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EyebrowLine } from "@/components/site/eyebrow";
import { GridBackdrop } from "@/components/site/grid-backdrop";

export const metadata: Metadata = { title: "About Us" };

const commitments = [
  {
    icon: TruckIcon,
    title: "Fast Processing",
    text: "Paperwork ships within 5 business days",
  },
  {
    icon: FileTextIcon,
    title: "Official Paperwork",
    text: "Certified registration and 3-generation pedigrees",
  },
  {
    icon: DatabaseIcon,
    title: "Reliable Records",
    text: "Over 1,000,000+ pedigrees and growing",
  },
  {
    icon: ShieldCheckIcon,
    title: "Trusted by Breeders",
    text: "A registered and verified registry",
  },
];

/** About us (Figma 44403:16180 public / 44089:16955 signed-in — identical apart from the header). */
export default function AboutPage() {
  return (
    <main className="relative isolate overflow-x-clip">
      <GridBackdrop className="top-[130px] h-auto bottom-0 [mask-image:linear-gradient(to_bottom,black_85%,transparent)]" />

      {/* Hero */}
      <section className="container-site pt-28 md:pt-[136px]">
        <div className="mx-auto max-w-[1192px]">
          <div className="grid items-center gap-12 lg:grid-cols-[560fr_616fr] lg:gap-11">
            <div className="flex flex-col">
              <EyebrowLine>About Bully Pedex</EyebrowLine>
              <span className="mt-5 inline-flex h-[34px] w-fit items-center rounded-full bg-brand px-6 text-[15px] font-bold tracking-[0.06em] text-white">
                ESTABLISHED 2015
              </span>
              <h1 className="mt-5 font-jakarta text-[32px] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#111827] md:text-[46px]">
                Over One Million
                <br />
                Pedigrees.
                <br />
                <span className="text-brand">Now a Full Dog Registry.</span>
              </h1>
              <p className="mt-7 max-w-[560px] font-jakarta text-base leading-[1.6] text-[#030712] md:text-[17px]">
                <strong className="font-bold">Established in 2015</strong>,
                Bully Pedex began as a dog pedigree database and has grown to
                maintain records for over{" "}
                <strong className="font-bold">1,000,000</strong> dog pedigrees.
              </p>
              <p className="mt-5 max-w-[560px] font-jakarta text-base leading-[1.6] text-[#374151]">
                Today, we're expanding into a full dog registry, bringing
                pedigree research, official registration paperwork, and free
                online pedigree access together in one place for breeders and
                dog owners.
              </p>
            </div>
            <Image
              src="/cert-deebo.png"
              alt="Official Bully Pedex pedigree certificate"
              width={620}
              height={439}
              unoptimized
              priority
              sizes="(min-width: 1024px) 600px, 100vw"
              className="h-auto w-full"
            />
          </div>

          {/* Free database banner */}
          <div className="mt-14 flex flex-col gap-6 rounded-2xl border border-[#e9d5ff] bg-[#f5efff] p-6 md:mt-[70px] md:min-h-[154px] md:flex-row md:items-center md:gap-8 md:px-9 md:py-7">
            <MonitorIcon
              className="size-14 shrink-0 text-brand md:size-20"
              strokeWidth={1.5}
            />
            <span className="hidden h-16 w-px shrink-0 bg-[#e5d5f5] md:block" />
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold tracking-tight text-[#030712] md:text-[31px]">
                Free Database Access for Registered Breeders
              </h2>
              <p className="font-jakarta text-base leading-relaxed text-[#1f2937] md:text-lg">
                Our online pedigree database, which was once a paid service, is
                now <strong className="font-bold text-brand">FREE</strong> for
                all breeders who register{" "}
                <strong className="font-bold text-[#030712]">
                  at least one (1) dog
                </strong>{" "}
                with Bully Pedex each year.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="container-site flex flex-col items-center pt-20 pb-14 text-center md:pt-[84px]">
        <EyebrowLine centered>Our Commitment</EyebrowLine>
        <h2 className="mt-5 font-jakarta text-[30px] leading-tight font-extrabold tracking-[-0.03em] text-[#030712] md:text-[46px]">
          No Delays. No Excuses.{" "}
          <span className="text-brand">We Deliver Results.</span>
        </h2>
        <p className="mt-4 max-w-[768px] text-base leading-[1.6] text-[#374151] md:text-[19px]">
          From pedigree research to official registration paperwork, we handle
          the process and deliver your dog's paperwork directly to your door.
        </p>

        <ul className="mt-14 grid w-full max-w-[1024px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className={[
                "flex flex-col items-center gap-2 px-6 py-6 lg:py-0",
                i > 0 ? "border-t border-[#ece9f7] sm:border-t-0" : "",
                i % 2 === 1 ? "sm:border-l sm:border-[#ece9f7]" : "",
                i >= 2 ? "sm:border-t sm:border-[#ece9f7] lg:border-t-0" : "",
                i === 2 ? "lg:border-l lg:border-[#ece9f7]" : "",
              ].join(" ")}
            >
              <Icon className="size-12 text-brand" strokeWidth={1.5} />
              <h3 className="mt-3 text-[19px] font-semibold text-[#030712]">
                {title}
              </h3>
              <p className="max-w-[210px] text-[15px] leading-5 text-[#374151]">
                {text}
              </p>
            </li>
          ))}
        </ul>

        <Link
          href="/registry"
          className="mt-14 inline-flex h-14 items-center rounded-xl bg-brand px-12 text-lg font-semibold text-white shadow-[0_12px_28px_-10px_rgba(67,37,245,0.7)] transition-colors hover:bg-brand-hover md:h-[62px] md:text-xl"
        >
          Register Your Dog
        </Link>
      </section>
    </main>
  );
}
