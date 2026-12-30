import {
  BadgeDollarSignIcon,
  ClockIcon,
  FileBadgeIcon,
  HeadsetIcon,
  ListChecksIcon,
  Share2Icon,
} from "lucide-react";

const reasons = [
  {
    icon: BadgeDollarSignIcon,
    title: "Transparent registration pricing",
    text: "Clear package prices with no membership fees.",
  },
  {
    icon: ClockIcon,
    title: "Reliable processing times",
    text: "Paperwork is prepared and shipped within 5 business days after approval.",
  },
  {
    icon: HeadsetIcon,
    title: "Responsive customer support",
    text: "Real people ready to help with your application.",
  },
  {
    icon: FileBadgeIcon,
    title: "Free digital pedigrees",
    text: "A digital pedigree comes with every approved registration.",
  },
  {
    icon: Share2Icon,
    title: "Shareable online dog profiles",
    text: "Share your dog's online profile and pedigree with a link.",
  },
  {
    icon: ListChecksIcon,
    title: "Registration status tracking",
    text: "Follow your application from submission to delivery.",
  },
];

/** "Why Choose Bully Pedex": six benefits, placed right below the registration packages (client feedback, Dec 2026). */
export function HomeWhyChoose() {
  return (
    <section className="container-site py-12 md:py-20">
      <div className="mx-auto flex max-w-[640px] flex-col items-center gap-3 text-center">
        <p className="text-sm font-bold tracking-[0.06em] text-brand uppercase">
          Why Choose Bully Pedex
        </p>
        <h2 className="text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-ink md:text-4xl">
          Everything You Need From a Registry
        </h2>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:gap-5 lg:grid-cols-3">
        {reasons.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="card-lift flex flex-col gap-3 rounded-2xl border border-[#eceaf6] bg-white p-4 shadow-[0_10px_30px_-22px_rgba(16,13,37,0.3)] md:flex-row md:items-start md:gap-4 md:p-6"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-lavender text-brand md:size-12">
              <Icon className="size-[22px] md:size-6" strokeWidth={1.9} />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="text-[15px] leading-snug font-semibold text-ink md:text-lg">
                {title}
              </h3>
              <p className="text-[13px] leading-[1.5] text-ink-muted md:text-sm md:leading-[1.6]">
                {text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
