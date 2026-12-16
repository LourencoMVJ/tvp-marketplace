import type { Product } from "@/data/types";
import { ROUTES } from "@/lib/routes";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";

export function PromotionsGrid({ products }: { products: Product[] }) {
  return (
    <section aria-labelledby="promo-title" className="mx-auto max-w-[1440px] px-4 pb-8 pt-8 lg:px-8">
      <SectionHeading id="promo-title" title="Promoções" linkLabel="Ver catálogo completo" href={ROUTES.catalog} />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {products.map((p) => (
          <li key={p.id}><ProductCard product={p} showPromo variant="compact" /></li>
        ))}
      </ul>
    </section>
  );
}
