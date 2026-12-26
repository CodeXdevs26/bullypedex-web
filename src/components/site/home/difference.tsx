import { ClockIcon, FileTextIcon, TruckIcon } from "lucide-react";
import Image from "next/image";

const features = [
  { icon: FileTextIcon, label: "Information reviewed before approval" },
  { icon: ClockIcon, label: "Clear status updates" },
  { icon: TruckIcon, label: "Trackable shipping" },
];

/** "The Bully Pedex Difference — No Delays. No Excuses." (Figma 44929:4980). */
export function HomeDifference() {
  return (
    <section className="container-site grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[535fr_665fr] lg:items-start lg:gap-12">
      <div className="flex flex-col gap-10 lg:pt-5">
        <div className="flex flex-col gap-5">
          <p className="text-sm font-bold tracking-[0.06em] text-brand uppercase">
            The Bully Pedex Difference
          </p>
          <h2 className="text-[34px] leading-[1.15] font-bold tracking-[-0.02em] text-ink md:text-[46px]">
            No Delays. No Excuses.
            <br />
            <span className="text-brand">We Deliver Results.</span>
          </h2>
          <p className="max-w-[445px] text-base leading-[1.65] text-ink-muted md:text-lg">
            We collect all required information before approval, then prepare
            and ship your paperwork within 5 business days after approval.
          </p>
        </div>
        <ul className="grid max-w-[438px] grid-cols-3 gap-4 border-t border-[#efedf7] pt-6">
          {features.map(({ icon: Icon, label }) => (
            <li key={label} className="flex flex-col gap-3">
              <span className="flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_22px_-8px_rgba(67,37,245,0.7)] md:size-16">
                <Icon className="size-7" />
              </span>
              <span className="max-w-[120px] text-sm leading-[1.45] font-semibold text-ink">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mx-auto w-full max-w-[665px] pb-[22%]">
        <Image
          src="/cert1.webp"
          alt="Bully Pedex three generation pedigree"
          width={1280}
          height={914}
          sizes="(min-width: 1024px) 567px, 85vw"
          className="ml-auto h-auto w-[85%] rounded-md shadow-[0_24px_50px_-24px_rgba(16,13,37,0.35)]"
        />
        <Image
          src="/cert2.webp"
          alt="Bully Pedex registration and transfer of ownership certificates"
          width={1280}
          height={914}
          sizes="(min-width: 1024px) 464px, 70vw"
          className="absolute bottom-0 left-0 h-auto w-[70%] rounded-md shadow-[0_24px_50px_-20px_rgba(16,13,37,0.4)]"
        />
      </div>
    </section>
  );
}
