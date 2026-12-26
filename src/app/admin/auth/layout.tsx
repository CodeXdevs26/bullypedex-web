import type { Metadata } from "next";
import Image from "next/image";
import type React from "react";

export const metadata: Metadata = {
  title: { default: "Admin Sign In", template: "%s · Bully Pedex Admin" },
};

/**
 * Figma admin auth frames (44627:1373 Sign IN, 44626:7647 vERIFY, 44626:7618 set).
 * 1440×900: 510px brand panel on the left, 930px photo on the right with a
 * 558px white card (padding 40/80, radius 32) centred over it.
 */
export default function AdminAuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="grid min-h-dvh grid-cols-1 bg-white font-poppins lg:grid-cols-[510fr_930fr]">
      <aside className="relative hidden overflow-hidden bg-brand lg:block">
        {/* Ellipse 2041: #fbe9cf @46%, layer blur 205 */}
        <div className="pointer-events-none absolute -top-[60px] -left-[82px] size-[263px] rounded-full bg-[#fbe9cf]/46 blur-[102px]" />
        <div className="relative flex w-[398px] flex-col gap-[35px] pt-[63px] pl-14">
          <Image
            src="/icon-whites.webp"
            alt="Bully Pedex"
            width={111}
            height={74}
            className="h-[74px] w-[111px] object-cover"
            priority
          />
          <h2 className="w-[330px] font-sans text-[32px] leading-10 font-bold text-white">
            Access Your Bully
            <br />
            Pedex Admin Account
          </h2>
        </div>
      </aside>

      <section className="relative flex min-h-dvh items-center justify-center px-5 py-12 lg:pb-[calc(3rem+28px)]">
        <Image
          src="/figma/auth/admin-signin-dog.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 65vw, 100vw"
          className="object-cover"
          priority
        />
        {/* Base gradient: transparent at 76% → black at the bottom edge */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_76%,#000_100%)]" />
        <div className="relative w-full max-w-[558px] rounded-[32px] bg-white px-6 py-10 sm:px-20 lg:has-data-[auth-step=done]:-translate-y-[76px]">
          {children}
        </div>
      </section>
    </main>
  );
}
