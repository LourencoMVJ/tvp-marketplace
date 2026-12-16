import { BadgeCheck, FileText, MapPin, Package, CalendarDays, Layers } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketplaceFooter } from "@/components/MarketplaceFooter";
import { MarketplaceHeader } from "@/components/MarketplaceHeader";
import { SupplierAvatar } from "@/components/SupplierAvatar";
import { ProductCard } from "@/components/ProductCard";
import { getSupplier, suppliers } from "@/data/suppliers";
import { ROUTES, catalogHref } from "@/lib/routes";

const PENDING = "A confirmar pela equipa";

export function generateStaticParams() {
  return suppliers.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const supplier = getSupplier((await params).slug);
  return { title: `${supplier?.name ?? "Fornecedor"} | THE VISION PROCUREMENT` };
}

export default async function SupplierPage({ params }: { params: Promise<{ slug: string }> }) {
  const supplier = getSupplier((await params).slug);
  if (!supplier) notFound();

  const { name, category, products, position } = supplier;
  const byOrder = products.filter((p) => p.mode === "Por encomenda").length;
  const byQuote = products.length - byOrder;
  const cover = category.hero?.image ?? category.image;

  const stats = [
    { label: "Produtos", value: products.length },
    { label: "Por encomenda", value: byOrder },
    { label: "Sob cotação", value: byQuote },
  ];
  const info = [
    { icon: Layers, label: "Categoria", value: category.label },
    { icon: MapPin, label: "Localização", value: PENDING },
    { icon: CalendarDays, label: "Actividade", value: PENDING },
    { icon: BadgeCheck, label: "Avaliação da equipa", value: PENDING },
  ];

  return (
    <>
      <MarketplaceHeader />
      <main className="mx-auto max-w-[1440px] px-4 pb-12 pt-6 lg:px-8">
        <header className="overflow-hidden rounded-2xl border border-line bg-white">
          <div className="relative h-36 bg-graphite-deep sm:h-48">
            {cover && <Image src={cover} alt="" fill priority sizes="1440px" className="object-cover opacity-80" />}
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-graphite-deep/70 to-transparent" />
          </div>
          <div className="px-5 pb-5 sm:px-8">
            <div className="-mt-10 flex flex-col gap-4 sm:-mt-12 sm:flex-row sm:items-end">
              <SupplierAvatar position={position} className="size-24 rounded-full border-4 border-white sm:size-28" />
              <div className="min-w-0 flex-1 sm:pb-1">
                <h1 className="text-2xl font-bold text-graphite-deep">{name}</h1>
                <p className="mt-0.5 text-sm text-muted">{category.label}</p>
              </div>
              <div className="flex flex-wrap gap-2 sm:pb-1">
                <Link
                  href={ROUTES.procurement}
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-gold px-5 text-sm font-semibold text-graphite-deep hover:bg-gold-hover"
                >
                  <FileText aria-hidden className="size-4" /> Pedir cotação
                </Link>
                <Link
                  href={catalogHref({ categoria: category.slug })}
                  className="inline-flex h-11 items-center rounded-xl border border-line px-5 text-sm font-semibold text-graphite-deep hover:border-gold"
                >
                  Ver categoria
                </Link>
              </div>
            </div>
            <dl className="mt-6 grid grid-cols-3 divide-x divide-line border-t border-line pt-4 text-center">
              {stats.map((s) => (
                <div key={s.label} className="px-2">
                  <dd className="text-xl font-bold text-graphite-deep">{s.value}</dd>
                  <dt className="text-xs text-muted">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="mt-6 grid gap-6 lg:grid-cols-[300px_1fr]">
          <aside aria-labelledby="about-title" className="h-fit rounded-2xl border border-line bg-white p-5">
            <h2 id="about-title" className="text-base font-bold text-graphite-deep">Sobre</h2>
            <p className="mt-2 text-sm text-ink">
              Perfil demonstrativo. A apresentação, as certificações e o historial serão preenchidos pela equipa com dados reais.
            </p>
            <ul className="mt-4 space-y-3">
              {info.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-start gap-3">
                  <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-gold-text" />
                  <div>
                    <p className="text-xs text-muted">{label}</p>
                    <p className="text-sm font-medium text-graphite-deep">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-2 border-t border-line pt-4 text-xs text-muted">
              <Package aria-hidden className="size-4 shrink-0" /> Preços e condições são confirmados pela nossa equipa.
            </p>
          </aside>

          <section aria-labelledby="sup-products-title">
            <h2 id="sup-products-title" className="mb-4 text-lg font-bold text-graphite-deep">
              Produtos ({products.length})
            </h2>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {products.map((p) => (
                <li key={p.id}><ProductCard product={p} /></li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <MarketplaceFooter />
    </>
  );
}
