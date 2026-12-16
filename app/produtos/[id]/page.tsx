import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { MarketplaceFooter } from "@/components/MarketplaceFooter";
import { MarketplaceHeader } from "@/components/MarketplaceHeader";
import { T } from "@/components/T";
import { RelatedProducts } from "@/components/catalog/RelatedProducts";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { ROUTES, catalogHref } from "@/lib/routes";

const SURFACE = { "--card-media": "#f5f5f5", "--surface-page": "#ffffff" } as CSSProperties;

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  return { title: product ? `${product.title} | THE VISION PROCUREMENT` : "Produto | THE VISION PROCUREMENT" };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  const category = categories.find((c) => c.slug === product.category);
  const ctaLabel = product.cta === "Solicitar cotação" ? "Solicitar cotação" : "Solicitar aquisição";
  // Mesma categoria primeiro, depois o resto, sem repetir o produto actual.
  const others = products.filter((p) => p.id !== product.id);
  const related = [...others.filter((p) => p.category === product.category), ...others.filter((p) => p.category !== product.category)];

  const specs: Array<[string, string]> = [
    ["Referência", product.id.toUpperCase()],
    ["Modelo", product.title],
    ["Categoria", category?.label ?? "—"],
    ["Modo de encomenda", product.mode],
    ["Condição", "A confirmar"],
    ["Garantia", "Condições a confirmar na cotação"],
  ];

  return (
    <>
      <MarketplaceHeader />
      <main style={SURFACE} className="bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-8 lg:px-8">
          <nav aria-label="Localização" className="flex flex-wrap items-center gap-1 text-xs text-muted">
            <Link href={ROUTES.catalog} className="hover:text-[#25282d]"><T>Catálogo</T></Link>
            <ChevronRight aria-hidden className="size-3.5" />
            {category && (
              <>
                <Link href={catalogHref({ categoria: category.slug })} className="hover:text-[#25282d]">{category.label}</Link>
                <ChevronRight aria-hidden className="size-3.5" />
              </>
            )}
            <span aria-current="page" className="font-semibold text-[#25282d]">{product.title}</span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <div className="relative aspect-square w-full overflow-hidden rounded-[18px] bg-[var(--card-media)] lg:aspect-[1/0.9]">
              <Image
                src={product.image}
                alt={`${product.title} (imagem ilustrativa)`}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-contain p-8 mix-blend-multiply"
              />
            </div>

            <aside>
              <div className="flex h-full flex-col rounded-[18px] bg-white p-8 shadow-[0_16px_36px_rgba(35,32,27,0.16)]">
                <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#817d74]">{category?.navLabel}</p>
                <h1 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-[#25282d]">{product.title}</h1>
                <p className="mt-1 text-xs text-muted">Ref.: {product.id.toUpperCase()}</p>

                <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#25282d]">
                  <span aria-hidden className="size-2 rounded-[2px] bg-[#b69a6a]" />
                  <T>{product.mode}</T>
                </p>

                <div className="mt-5 border-t border-line pt-4 lg:mt-auto">
                  <span className="block text-[11px] text-[#89847b]"><T>Preço</T></span>
                  <p className="text-[16px] font-semibold text-[#25282d]"><T>{product.priceNote}</T></p>
                  <p className="mt-1 text-xs text-muted"><T>Valores e condições são confirmados pela nossa equipa antes de avançar.</T></p>
                </div>

                <h2 className="mt-5 text-sm font-bold text-[#25282d]"><T>Interessado neste produto?</T></h2>
                <p className="mt-1 text-xs text-muted"><T>Partilhe a configuração pretendida com a nossa equipa e receba uma proposta de aquisição.</T></p>
                <Link
                  href={`${ROUTES.procurement}?produto=${product.id}`}
                  className="mt-4 flex h-12 items-center justify-center rounded-xl bg-[#25282d] text-sm font-bold text-white transition hover:brightness-125"
                >
                  <T>{ctaLabel}</T>
                </Link>
                <Link
                  href={`${ROUTES.procurement}?produto=${product.id}`}
                  className="mt-2 flex h-11 items-center justify-center rounded-xl border border-line text-sm font-semibold text-[#25282d] hover:border-[#25282d]"
                >
                  <T>Consultar disponibilidade</T>
                </Link>
              </div>
            </aside>
          </div>

          <section aria-labelledby="specs-title" className="mt-14">
            <h2 id="specs-title" className="text-2xl font-bold tracking-[-0.02em] text-[#25282d]"><T>Especificações</T></h2>
            <p className="mt-1 text-sm text-muted"><T>Informação técnica organizada para uma avaliação rápida e transparente.</T></p>
            <dl className="mt-5 divide-y divide-line rounded-[18px] bg-[#f5f5f5] px-5 text-sm">
              {specs.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-3">
                  <dt className="text-muted"><T>{label}</T></dt>
                  <dd className="text-right font-semibold text-[#25282d]"><T>{value}</T></dd>
                </div>
              ))}
            </dl>
          </section>

          <RelatedProducts products={related} />
        </div>
        <div className="sticky bottom-0 z-20 flex items-center justify-between gap-4 border-t border-line bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
          <div>
            <span className="block text-[10px] text-[#89847b]"><T>Preço</T></span>
            <strong className="text-sm text-[#25282d]"><T>{product.priceNote}</T></strong>
          </div>
          <Link href={`${ROUTES.procurement}?produto=${product.id}`} className="shrink-0 rounded-xl bg-[#25282d] px-5 py-3 text-sm font-bold text-white">
            <T>{ctaLabel}</T>
          </Link>
        </div>
      </main>
      <MarketplaceFooter />
    </>
  );
}
