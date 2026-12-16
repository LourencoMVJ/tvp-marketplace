"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { CategoryHero } from "@/components/CategoryHero";
import { ProductCard } from "@/components/ProductCard";
import { categories } from "@/data/categories";
import { ROUTES, catalogHref } from "@/lib/routes";
import { ORDER_MODES, SORT_OPTIONS, filterProducts, sortProducts, splitList } from "@/lib/search";
import { useT } from "../PreferencesProvider";
import { CatalogToolbar } from "./CatalogToolbar";
import { useDefaultGridSize } from "./useDefaultGridSize";

/** Produtos mostrados à partida e a cada clique em "Ver mais" (30 divide por 2, 3, 5 e 6 colunas). */
const PAGE_SIZE = 30;

const GRID_SIZES: Record<string, string> = {
  pequena: "grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-6",
  media: "grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5",
  grande: "grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4",
};

/** Filtra, ordena e muda de vista no cliente: o URL é actualizado sem pedir nada ao servidor. */
export function CatalogExplorer() {
  const t = useT();
  const defaultSize = useDefaultGridSize();
  const params = useSearchParams();
  const query = useMemo(
    () => ({
      q: params.get("q") ?? "",
      categoria: params.get("categoria") ?? "",
      modo: params.get("modo") ?? "",
      ordem: params.get("ordem") ?? "",
      vista: params.get("vista") ?? "",
      tamanho: params.get("tamanho") ?? "",
    }),
    [params],
  );
  const { q, categoria, ordem } = query;
  // O limite volta ao início sempre que os filtros ou a ordem mudam.
  const filterKey = `${q}|${categoria}|${query.modo}|${ordem}`;
  const [shown, setShown] = useState({ key: filterKey, count: PAGE_SIZE });
  const limit = shown.key === filterKey ? shown.count : PAGE_SIZE;

  const view = useMemo(() => {
    const results = sortProducts(filterProducts(query), ordem);
    // Contagens por faceta: cada filtro conta sem aplicar a si próprio.
    const byCategory = filterProducts(query, ["categoria"]);
    const byMode = filterProducts(query, ["modo"]);
    return {
      results,
      categoryOptions: categories
        .filter((c) => !c.href)
        .map((c) => ({ value: c.slug, label: t(c.label), count: byCategory.filter((p) => p.category === c.slug).length })),
      modeOptions: ORDER_MODES.map((m) => ({ value: m, label: t(m), count: byMode.filter((p) => p.mode === m).length })),
      groups: categories
        .map((category) => ({ category, items: results.filter((p) => p.category === category.slug) }))
        .filter((g) => g.items.length > 0),
    };
  }, [query, ordem, t]);
  const { results, categoryOptions, modeOptions } = view;
  const visibleResults = results.slice(0, limit);
  const remaining = results.length - visibleResults.length;
  // Na vista geral, os grupos por categoria só incluem os produtos já visíveis.
  const groups = view.groups
    .map(({ category, items }) => ({ category, items: items.filter((p) => visibleResults.includes(p)), total: items.length }))
    .filter((g) => g.items.length > 0);

  const activeSlugs = splitList(categoria);
  const activeCategory = activeSlugs.length === 1 ? categories.find((c) => c.slug === activeSlugs[0]) : undefined;
  const hasHero = Boolean(activeCategory?.hero);
  const isOverview = !q && !categoria && !query.modo && !ordem;
  const isList = query.vista === "lista";
  const gridClass = isList ? "grid-cols-1 gap-3 lg:grid-cols-2" : (GRID_SIZES[query.tamanho || defaultSize] ?? GRID_SIZES.media);
  const cardVariant = !isList && (query.tamanho || defaultSize) === "pequena" ? "compact" : "standard";
  const layout = isList ? "list" : "grid";

  return (
    <>
      {activeCategory && <CategoryHero category={activeCategory} />}
      <div id="produtos" className="mx-auto min-h-[50vh] max-w-[1440px] scroll-mt-4 px-4 py-8 lg:px-8">
        {hasHero ? null : <h1 className="text-2xl font-bold text-graphite-deep">{t("Catálogo de produtos")}</h1>}
        <CatalogToolbar total={results.length} categoryOptions={categoryOptions} modeOptions={modeOptions} sortOptions={SORT_OPTIONS} />
        {results.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-line bg-white p-8 text-center">
            <p className="text-ink">{t("Não encontrámos resultados. Pode solicitar procura personalizada.")}</p>
            <Link href={ROUTES.procurement} className="mt-4 inline-flex h-12 items-center rounded-xl bg-gold px-6 text-sm font-semibold text-graphite-deep hover:bg-gold-hover">
              {t("Solicitar procura")}
            </Link>
          </div>
        ) : isOverview ? (
          groups.map(({ category, items, total }) => (
            <section key={category.slug} aria-labelledby={`cat-${category.slug}`} className="mt-8">
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-2">
                <h2 id={`cat-${category.slug}`} className="text-lg font-bold text-graphite-deep">
                  {t(category.label)} <span className="text-sm font-normal text-muted">({total})</span>
                </h2>
                <Link href={catalogHref({ categoria: category.slug })} className="text-xs font-semibold text-gold-text hover:underline">
                  {t("Ver categoria")}
                </Link>
              </div>
              <ul className={`mt-4 grid ${gridClass}`}>
                {items.map((p) => (<li key={p.id}><ProductCard product={p} variant={cardVariant} layout={layout} /></li>))}
              </ul>
            </section>
          ))
        ) : (
          <ul className={`mt-6 grid ${gridClass}`}>
            {visibleResults.map((p) => (<li key={p.id}><ProductCard product={p} variant={cardVariant} layout={layout} /></li>))}
          </ul>
        )}
        {remaining > 0 && (
          <div className="mt-10 flex flex-col items-center gap-2">
            <p className="text-xs text-muted">{t("A mostrar {a} de {b} produtos", { a: visibleResults.length, b: results.length })}</p>
            <button
              type="button"
              onClick={() => setShown({ key: filterKey, count: limit + PAGE_SIZE })}
              className="inline-flex h-11 items-center rounded-full border border-[#25282d] px-7 text-sm font-semibold text-[#25282d] transition-colors hover:bg-[#25282d] hover:text-white"
            >
              {t("Ver mais")} ({Math.min(PAGE_SIZE, remaining)})
            </button>
          </div>
        )}
      </div>
    </>
  );
}
