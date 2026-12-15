import { CategoryCarousel } from "@/components/CategoryCarousel";
import { FeaturedProductGrid } from "@/components/FeaturedProductGrid";
import { MarketplaceFooter } from "@/components/MarketplaceFooter";
import { MarketplaceHeader } from "@/components/MarketplaceHeader";
import { MarketplaceHero } from "@/components/MarketplaceHero";
import { PromotionsGrid } from "@/components/PromotionsGrid";
import { TrendingSuppliers } from "@/components/TrendingSuppliers";
import { products } from "@/data/products";
import { shuffle } from "@/lib/shuffle";
import { ProcurementBanner } from "@/components/ProcurementBanner";

/** Cada visita sorteia produtos diferentes: a página não pode ser estática. */
export const dynamic = "force-dynamic";

/** 3 linhas de destaques e 2 de promoções, a 6 colunas, sem repetir produtos entre as duas listas. */
const FEATURED_COUNT = 15;
const PROMO_COUNT = 10;

export default function HomePage() {
  const shuffled = shuffle(products);
  const featured = shuffled.slice(0, FEATURED_COUNT);
  const promos = shuffled
    .slice(FEATURED_COUNT, FEATURED_COUNT + PROMO_COUNT)
    .map((p) => ({ ...p, promo: "Promoção" }));
  return (
    <>
      <MarketplaceHeader />
      <main>
        <MarketplaceHero />
        <CategoryCarousel />
        <FeaturedProductGrid products={featured} />
        <ProcurementBanner />
        <PromotionsGrid products={promos} />
        <TrendingSuppliers />
      </main>
      <MarketplaceFooter />
    </>
  );
}
