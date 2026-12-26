import Image from "next/image";
import Link from "next/link";
import type React from "react";

/**
 * Auth shell (Figma 1440x900 auth frames: 510px brand panel + 930px photo canvas with a centred 558px card).
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="display-headings grid min-h-dvh w-full lg:grid-cols-[510px_1fr]">
      {/* Brand panel */}
      <aside className="relative isolate flex flex-col overflow-hidden bg-brand px-6 py-6 text-white lg:px-[50px] lg:pt-16 lg:pb-16">
        <div className="pointer-events-none absolute -top-24 -left-24 -z-10 size-[263px] rounded-full bg-[#fbe9cf] opacity-50 blur-[110px]" />
        <div className="pointer-events-none absolute -right-32 -bottom-32 -z-10 size-[320px] rounded-full bg-[#8f43e2] opacity-60 blur-[120px]" />
        <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-start lg:gap-[34px]">
          <Link href="/" aria-label="Bully Pedex home">
            <Image
              src="/icon-whites.webp"
              alt="Bully Pedex"
              width={111}
              height={74}
              className="h-10 w-auto lg:h-[74px]"
              priority
            />
          </Link>
          <div className="hidden flex-col gap-1 lg:flex">
            <h2 className="font-antonio text-[48px] leading-[1.2] font-bold">
              Access Your Bully
              <br />
              Pedex Account
            </h2>
            <p className="max-w-[380px] font-poppins text-[15px] leading-[1.6] text-white/95">
              Manage records, review registrations, and continue building your
              dog's paperwork profile.
            </p>
          </div>
          <Link
            href="/"
            className="text-sm font-medium text-white/90 hover:text-white lg:hidden"
          >
            Back to site
          </Link>
        </div>
      </aside>

      {/* Card canvas: full-bleed dog photo behind the centred card (Figma web p19–25) */}
      <section className="relative isolate flex items-center justify-center overflow-hidden bg-[#3f6d2c] px-4 py-10 sm:px-8">
        <Image
          src="/figma/site/auth-dog.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) calc(100vw - 510px), 100vw"
          className="-z-10 object-cover"
        />
        {children}
      </section>
    </main>
  );
}
