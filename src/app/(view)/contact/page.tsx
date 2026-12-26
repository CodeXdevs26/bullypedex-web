import { MailIcon, PhoneIcon } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/site/contact-form";
import { GridBackdrop } from "@/components/site/grid-backdrop";
import { SUPPORT_CONTACT } from "@/lib/mock/site";

export const metadata: Metadata = { title: "Contact Us" };

// V2 design (PDF 1, p.12): the support email and phone are not confirmed yet,
// so the rows are plain text. Turn them back into mailto:/tel: links once the
// real details exist in SUPPORT_CONTACT.
const channels = [
  {
    icon: MailIcon,
    label: "Email us",
    value: "Support email · to be confirmed",
  },
  {
    icon: PhoneIcon,
    label: "Call us",
    value: "Support phone · to be confirmed",
  },
];

/** Contact us (Figma 43667:23992 public / 43667:25263 signed-in — identical apart from the header). */
export default function ContactPage() {
  return (
    <main className="relative isolate overflow-x-clip">
      <GridBackdrop className="top-[120px] h-[780px]" />
      <div className="pointer-events-none absolute top-[130px] right-[12%] -z-10 hidden size-[340px] rounded-full bg-[#e3f4ea] opacity-60 blur-[90px] lg:block" />
      <section className="container-site pt-28 pb-20 md:pt-[200px] md:pb-[130px]">
        <div className="mx-auto grid max-w-[1120px] items-start gap-12 lg:grid-cols-[1fr_549px] lg:gap-[100px]">
          <div className="flex flex-col gap-[70px] lg:pt-3">
            <div className="flex flex-col gap-5">
              <h1 className="text-[32px] leading-[1.2] font-bold tracking-[-0.02em] text-[#191c1e] md:text-[40px]">
                Still have questions?
                <br />
                <span className="text-[#6b7280]">Contact our team</span>
              </h1>
              <p className="max-w-[448px] text-base leading-[1.55] text-ink-muted md:text-lg">
                Our dedicated support specialists are here to help you with
                registrations, pedigrees and your account, so you can move
                forward with confidence.
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-semibold text-[#191c1e]">
                  Contact support
                </h2>
                <p className="text-base text-ink-muted">
                  {SUPPORT_CONTACT.responseTime}
                </p>
              </div>
              {channels.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-lavender text-brand">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs font-medium tracking-[0.06em] text-ink-muted uppercase">
                      {label}
                    </span>
                    <span className="text-base font-semibold text-[#191c1e]">
                      {value}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
