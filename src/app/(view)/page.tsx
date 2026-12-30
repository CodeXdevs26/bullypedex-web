import Package from "@/components/moon/package";
import { HomeAppPromo } from "@/components/site/home/app-promo";
import { HomeBenefits } from "@/components/site/home/benefits";
import { HomeBreeds } from "@/components/site/home/breeds";
import { HomeCta } from "@/components/site/home/cta";
import { HomeDifference } from "@/components/site/home/difference";
import { HomeHero } from "@/components/site/home/hero";
import { HomeFaq } from "@/components/site/home/home-faq";
import { HomeSteps } from "@/components/site/home/steps";
import { HomeSupport } from "@/components/site/home/support";
import { HomeTestimonials } from "@/components/site/home/testimonials";
import { HomeWhyChoose } from "@/components/site/home/why-choose";

/**
 * Homepage (Figma 44929:4818 signed-out / 44929:7205 signed-in).
 * The two frames only differ in the header (Sign in vs. account menu), which the Navbar handles via useSession().
 * Section order follows the client's review (Dec 2026): hero, packages, why choose, breeds, …, testimonials,
 * support. Sections the review did not list (steps, benefits, difference, app promo, FAQ) sit lower down.
 */
export default function Home() {
  return (
    <main className="w-full overflow-x-clip">
      <HomeHero />
      <Package className="py-12 lg:py-20" />
      <HomeWhyChoose />
      <HomeBreeds />
      <HomeSteps />
      <HomeBenefits />
      <HomeDifference />
      <HomeAppPromo />
      <HomeTestimonials />
      <HomeFaq />
      <HomeCta />
      <HomeSupport />
    </main>
  );
}
