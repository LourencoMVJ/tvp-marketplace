import { CategoryCarousel } from "@/components/CategoryCarousel";
import { FeaturedProductGrid } from "@/components/FeaturedProductGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { MarketplaceFooter } from "@/components/MarketplaceFooter";
import { MarketplaceHeader } from "@/components/MarketplaceHeader";
import { MarketplaceHero } from "@/components/MarketplaceHero";
import { ProcurementBanner } from "@/components/ProcurementBanner";

export default function HomePage() {
  return (
    <>
      <MarketplaceHeader />
      <main>
        <MarketplaceHero />
        <CategoryCarousel />
        <FeaturedProductGrid />
        <ProcurementBanner />
        <HowItWorks />
      </main>
      <MarketplaceFooter />
    </>
  );
}
