import { Suspense } from "react";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import { MarketplaceFooter } from "@/components/MarketplaceFooter";
import { MarketplaceHeader } from "@/components/MarketplaceHeader";

export const metadata = { title: "Catálogo | THE VISION PROCUREMENT" };

export default function CatalogPage() {
  return (
    <>
      <MarketplaceHeader />
      <main>
        <Suspense fallback={<div className="mx-auto min-h-[50vh] max-w-[1440px] px-4 py-8 lg:px-8" />}>
          <CatalogExplorer />
        </Suspense>
      </main>
      <MarketplaceFooter />
    </>
  );
}
