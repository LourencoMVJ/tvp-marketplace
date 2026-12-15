import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { suppliers } from "@/data/suppliers";
import { ROUTES } from "@/lib/routes";
import { SupplierAvatar } from "./SupplierAvatar";
import { SectionHeading } from "./SectionHeading";

export function TrendingSuppliers() {
  return (
    <section aria-labelledby="sup-title" className="mx-auto max-w-[1440px] px-4 pb-8 pt-8 lg:px-8">
      <SectionHeading id="sup-title" title="Fornecedores em alta" />
      <ul className="scroll-brand flex snap-x gap-3 overflow-x-auto pb-3">
        {suppliers.map(({ slug, name, category, products, position }) => (
          <li key={slug} className="min-w-[240px] flex-1 snap-start">
            <Link
              href={`${ROUTES.suppliers}/${slug}`}
              className="group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl bg-graphite-deep p-5 text-white"
            >
              <SupplierAvatar position={position} className="size-14 rounded-full" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{name}</span>
                <span className="mt-0.5 block truncate text-xs text-white/70">{category.label}</span>
                <span className="mt-2 block text-[11px] font-medium text-gold">{products.length} produtos</span>
              </span>
              <ArrowUpRight aria-hidden className="size-5 shrink-0 text-white/60 group-hover:text-gold" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
