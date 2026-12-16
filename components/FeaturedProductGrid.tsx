import type { Product } from "@/data/types";
import { ROUTES } from "@/lib/routes";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";

export function FeaturedProductGrid({ products }: { products: Product[] }) {
  return (
    <section aria-labelledby="feat-title" className="mx-auto max-w-[1440px] px-4 pb-8 lg:px-8">
      <SectionHeading id="feat-title" title="Produtos em destaque" linkLabel="Ver catálogo completo" href={ROUTES.catalog} />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {products.map((p) => (
          <li key={p.id}><ProductCard product={p} variant="compact" /></li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted">Imagens ilustrativas. Preços e condições são confirmados pela nossa equipa.</p>
    </section>
  );
}
