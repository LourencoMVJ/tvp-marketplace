import { Suspense } from "react";
import { CompareProvider } from "@/components/iphone/CompareContext";
import { FeaturedIPhones } from "@/components/iphone/FeaturedIPhones";
import { IPhoneAccessories } from "@/components/iphone/IPhoneAccessories";
import { IPhoneBreadcrumb } from "@/components/iphone/IPhoneBreadcrumb";
import { IPhoneCatalog } from "@/components/iphone/IPhoneCatalog";
import { IPhoneComparison } from "@/components/iphone/IPhoneComparison";
import { IPhoneGenerationNav } from "@/components/iphone/IPhoneGenerationNav";
import { IPhoneHero } from "@/components/iphone/IPhoneHero";
import { MarketplaceFooter } from "@/components/MarketplaceFooter";
import { MarketplaceHeader } from "@/components/MarketplaceHeader";
import { iphones } from "@/data/iphones";

export const metadata = { title: "iPhones | THE VISION PROCUREMENT" };

export default function IPhonesPage() {
  return (
    <div className="theme-iphone">
      <MarketplaceHeader />
      <main>
        <IPhoneBreadcrumb />
        <IPhoneHero />
        <IPhoneGenerationNav />
        <FeaturedIPhones />
        <CompareProvider>
          <Suspense fallback={null}>
            <IPhoneCatalog products={iphones} />
          </Suspense>
          <IPhoneComparison products={iphones} />
        </CompareProvider>
        <IPhoneAccessories />
      </main>
      <MarketplaceFooter />
    </div>
  );
}
