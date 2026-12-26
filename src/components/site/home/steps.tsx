import {
  ChevronRightIcon,
  CircleCheckIcon,
  FileTextIcon,
  TruckIcon,
} from "lucide-react";
import { Fragment } from "react";

const steps = [
  {
    icon: FileTextIcon,
    title: "Complete Registration",
    text: "Provide your dog's information and upload the required details.",
  },
  {
    icon: CircleCheckIcon,
    title: "We Review Your Application",
    text: "Our team reviews all information to ensure accuracy before approval.",
  },
  {
    icon: TruckIcon,
    title: "We Prepare & Ship",
    text: "After approval, we prepare your registration paperwork and ship within 5 business days.",
  },
];

/** "Register in Three Simple Steps" (Figma 44929:5029). */
export function HomeSteps() {
  return (
    <section className="container-site py-16 md:py-20">
      <h2 className="text-center text-[28px] font-bold tracking-[-0.02em] text-ink md:text-4xl">
        Register in Three Simple Steps
      </h2>
      <ol className="mt-10 flex flex-col gap-8 md:mt-14 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <Fragment key={title}>
            <li className="flex items-center gap-4 lg:max-w-[356px]">
              <span className="flex size-[50px] shrink-0 items-center justify-center rounded-full bg-lavender text-xl font-medium text-[#5c4ee5]">
                {i + 1}
              </span>
              <span className="flex size-[54px] shrink-0 items-center justify-center rounded-full bg-lavender text-brand">
                <Icon className="size-[26px]" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg leading-snug font-semibold text-ink">
                  {title}
                </h3>
                <p className="max-w-[220px] text-[13.5px] leading-[1.6] text-[#737373]">
                  {text}
                </p>
              </div>
            </li>
            {i < steps.length - 1 && (
              <ChevronRightIcon
                aria-hidden
                className="hidden size-6 shrink-0 text-brand/60 lg:block"
              />
            )}
          </Fragment>
        ))}
      </ol>
    </section>
  );
}
