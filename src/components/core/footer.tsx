import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { FaFacebook, FaInstagram, FaTelegramPlane } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FooterSubscribe } from "@/components/site/subscribe-form";
import { SOCIAL_LINKS } from "@/lib/mock/site";

const linkGroups = [
  {
    title: "Short links",
    items: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Register a Dog", href: "/registry" },
      { label: "Faq", href: "/faq" },
    ],
  },
  {
    title: "Other pages",
    items: [
      { label: "Search Pedigree", href: "/database" },
      { label: "Event", href: "/events" },
      { label: "Resources", href: "/resources" },
      { label: "Marketplace", href: "/marketplace" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

const socials = [
  { label: "Telegram", href: SOCIAL_LINKS.telegram, Icon: FaTelegramPlane },
  { label: "Instagram", href: SOCIAL_LINKS.instagram, Icon: FaInstagram },
  { label: "Facebook", href: SOCIAL_LINKS.facebook, Icon: FaFacebook },
  { label: "X (Twitter)", href: SOCIAL_LINKS.x, Icon: FaXTwitter },
];

/** Site footer (Figma: #10031e with purple/cream glows, short links, other pages, subscribe). */
export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-footer pt-16 pb-12 text-white md:pt-20 md:pb-20">
      {/* Background glows (Figma ellipses #8f43e2 / #fbe9cf, heavily blurred) */}
      <div className="pointer-events-none absolute -top-24 -left-24 -z-10 size-[248px] rounded-full bg-[#8f43e2] opacity-40 blur-[120px]" />
      <div className="pointer-events-none absolute -top-28 right-[-60px] -z-10 size-[248px] rounded-full bg-[#fbe9cf] opacity-25 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 size-[248px] rounded-full bg-[#8f43e2] opacity-30 blur-[140px]" />
      <div className="pointer-events-none absolute -right-20 -bottom-28 -z-10 size-[248px] rounded-full bg-[#fbe9cf] opacity-10 blur-[120px]" />

      <div className="container-site">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          {/* Brand & socials */}
          <div className="flex max-w-[415px] flex-col gap-6">
            <Link href="/" aria-label="Bully Pedex home" className="w-fit">
              <Image
                src="/icon-whites.webp"
                alt="Bully Pedex"
                height={69}
                width={103}
                className="h-[69px] w-auto object-contain"
              />
            </Link>
            <p className="text-base leading-[1.6] text-white/90">
              Register, verify and discover pedigrees with a permanent digital
              record built for responsible breeders and dog owners worldwide.
            </p>
            <div className="flex items-center gap-5 pt-4">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="text-white transition-opacity hover:opacity-75"
                >
                  <Icon className="size-[22px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-[179px_auto] sm:gap-0">
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-5 text-xl leading-7 font-medium whitespace-nowrap">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-base leading-6 whitespace-nowrap text-white/85 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {/* Reads usePathname(), so it streams in behind Suspense (cacheComponents). */}
          <Suspense fallback={null}>
            <FooterSubscribe className="lg:w-[300px] lg:shrink-0" />
          </Suspense>
        </div>

        {/* Bottom separator & copyright */}
        <div className="mt-11 border-t border-[#8f43e2]/70 pt-4">
          <p className="text-center text-sm text-white/85 md:text-base">
            © Copyright 2026, All Rights Reserved by Bully Pedex
          </p>
        </div>
      </div>
    </footer>
  );
}
