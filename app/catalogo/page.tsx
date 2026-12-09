import Link from "next/link";
import { CategoryHero } from "@/components/CategoryHero";
import { MarketplaceFooter } from "@/components/MarketplaceFooter";
import { MarketplaceHeader } from "@/components/MarketplaceHeader";
import { ProductCard } from "@/components/ProductCard";
import { categories } from "@/data/categories";
import { ROUTES, catalogHref } from "@/lib/routes";
import { searchProducts } from "@/lib/search";

export const metadata = { title: "Catálogo | THE VISION PROCUREMENT" };

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; categoria?: string }>;
}) {
  const { q = "", categoria = "" } = await searchParams;
  const results = searchProducts(q, categoria);
  const activeCategory = categories.find((c) => c.slug === categoria);
  const hasHero = Boolean(activeCategory?.hero);

  return (
    <>
      <MarketplaceHeader />
      <main>
        {activeCategory && <CategoryHero category={activeCategory} />}
        <div id="produtos" className="mx-auto min-h-[50vh] max-w-[1440px] scroll-mt-4 px-4 py-8 lg:px-8">
        {hasHero ? null : <h1 className="text-2xl font-bold text-graphite-deep">Catálogo</h1>}
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Filtrar por categoria">
          {[{ slug: "", label: "Todas" }, ...categories].map((c) => (
            <li key={c.slug}>
              <Link
                href={catalogHref({ q, categoria: c.slug })}
                aria-current={categoria === c.slug ? "true" : undefined}
                className={`inline-flex h-9 items-center rounded-full border px-4 text-xs font-semibold ${
                  categoria === c.slug ? "border-gold bg-gold text-graphite-deep" : "border-line bg-white hover:border-gold"
                }`}
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
        {q && <p className="mt-4 text-sm text-muted">Resultados para &ldquo;{q}&rdquo;: {results.length}</p>}
        {results.length > 0 ? (
          <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            {results.map((p) => (<li key={p.id}><ProductCard product={p} /></li>))}
          </ul>
        ) : (
          <div className="mt-8 rounded-2xl border border-line bg-white p-8 text-center">
            <p className="text-ink">Não encontrámos resultados. Pode solicitar procura personalizada.</p>
            <Link href={ROUTES.procurement} className="mt-4 inline-flex h-12 items-center rounded-xl bg-gold px-6 text-sm font-semibold text-graphite-deep hover:bg-gold-hover">
              Solicitar procura
            </Link>
          </div>
        )}
        </div>
      </main>
      <MarketplaceFooter />
    </>
  );
}
