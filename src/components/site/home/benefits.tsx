import { CircleDollarSignIcon, MonitorIcon, SettingsIcon } from "lucide-react";
import Link from "next/link";
import { PawPrint } from "../paw-print";

const benefits = [
  {
    icon: CircleDollarSignIcon,
    value: "$0",
    valueClass: "font-jakarta text-[40px] md:text-[46px]",
    label: <>Membership Fees</>,
  },
  {
    icon: MonitorIcon,
    value: "FREE",
    valueClass: "text-[34px] md:text-[38px]",
    label: (
      <>
        Online Pedigree
        <br />
        Access
      </>
    ),
  },
  {
    icon: SettingsIcon,
    value: "DONE FOR YOU",
    valueClass: "text-[26px] md:text-[30px]",
    label: <>We Build Your Pedigree</>,
  },
];

/** "Your Dog Deserves Official Paperwork! Not a Subscription" (Figma 44929:4904). */
export function HomeBenefits() {
  return (
    <section className="relative overflow-hidden">
      <PawPrint className="absolute top-6 right-[6%] hidden w-[150px] rotate-12 opacity-80 lg:block" />
      <PawPrint className="absolute right-[4%] bottom-6 hidden w-[130px] -rotate-12 opacity-80 lg:block" />
      <PawPrint className="absolute bottom-10 left-[46%] hidden w-[100px] rotate-[-25deg] opacity-70 lg:block" />
      <div className="container-site relative grid items-center gap-14 py-20 md:pt-28 md:pb-12 lg:grid-cols-[680px_1fr] lg:gap-[100px]">
        <div className="flex flex-col gap-8">
          <h2 className="text-[34px] leading-[1.15] font-bold tracking-[-0.02em] text-ink md:text-[46px]">
            Your Dog Deserves
            <br />
            <span className="text-brand">Official Paperwork!</span>
            <br />
            Not a Subscription
          </h2>
          <div className="flex max-w-[573px] flex-col gap-5">
            <p className="text-lg leading-[1.4] text-ink md:text-[20px]">
              Register your dog with Bully Pedex and get{" "}
              <strong className="font-bold text-black">
                FREE online pedigree access.
              </strong>
            </p>
            <p className="text-base leading-[1.65] text-[#404040] md:text-[17px]">
              No separate membership fees. No complicated paperwork. Our
              registration specialists build your dog's pedigree and handle all
              the work for you.
            </p>
          </div>
          <Link
            href="/registry"
            className="inline-flex h-14 w-fit items-center rounded-xl bg-brand px-8 text-lg font-semibold text-white shadow-[0_10px_24px_-8px_rgba(67,37,245,0.65)] transition-colors hover:bg-brand-hover md:h-16 md:px-11 md:text-[21px]"
          >
            You Register. We Do the Rest
          </Link>
        </div>

        <ul className="flex flex-col gap-8">
          {benefits.map(({ icon: Icon, value, valueClass, label }) => (
            <li key={value} className="flex items-center gap-6">
              <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-[#f2f4ff] text-brand shadow-[0_10px_30px_-12px_rgba(67,37,245,0.35)] md:size-24">
                <Icon className="size-10 md:size-12" strokeWidth={1.75} />
              </span>
              <div>
                <p
                  className={`leading-none font-extrabold tracking-tight text-brand ${valueClass}`}
                >
                  {value}
                </p>
                <p className="mt-1.5 text-lg leading-snug font-medium whitespace-nowrap text-[#262626] md:text-[21px]">
                  {label}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
