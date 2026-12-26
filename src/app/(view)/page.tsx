import Package from "@/components/moon/package";
import { HomeAppPromo } from "@/components/site/home/app-promo";
import { HomeBenefits } from "@/components/site/home/benefits";
import { HomeBreeds } from "@/components/site/home/breeds";
import { HomeCta } from "@/components/site/home/cta";
import { HomeDifference } from "@/components/site/home/difference";
import { HomeHero } from "@/components/site/home/hero";
import { HomeFaq } from "@/components/site/home/home-faq";
import { HomeSteps } from "@/components/site/home/steps";

/**
 * Homepage (Figma 44929:4818 signed-out / 44929:7205 signed-in).
 * The two frames only differ in the header (Sign in vs. account menu), which the Navbar handles via useSession().
 */
export default function Home() {
  return (
    <main className="w-full overflow-x-clip">
      <HomeHero />
      <HomeBenefits />
      <HomeDifference />
      <HomeSteps />
      <Package />
      <HomeBreeds />
      <HomeAppPromo />
      <HomeFaq />
      <HomeCta />
    </main>
  );
}
