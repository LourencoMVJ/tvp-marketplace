import { Smartphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { ROUTES, catalogHref } from "@/lib/routes";
import { SectionHeading } from "./SectionHeading";

export function CategoryCarousel() {
  return (
    <section aria-labelledby="cat-title" className="mx-auto max-w-[1440px] px-4 py-8 lg:px-8">
      <SectionHeading id="cat-title" title="Explore por categoria" linkLabel="Ver todas as categorias" href={ROUTES.catalog} />
      <ul className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-9 lg:overflow-visible lg:px-0 [scrollbar-width:none]">
        {categories.map((c) => (
          <li key={c.slug} className="w-[132px] shrink-0 lg:w-auto">
            <Link
              href={c.href ?? catalogHref({ categoria: c.slug })}
              className="flex aspect-square flex-col rounded-2xl border border-line bg-white p-2 text-center"
            >
              <span className="relative block w-full flex-1 overflow-hidden rounded-xl bg-white">
                {c.image ? (
                  <Image src={c.image} alt="" fill sizes="160px" className="object-cover" />
                ) : (
                  <Smartphone aria-hidden className="absolute inset-0 m-auto size-10 text-gold-text" />
                )}
              </span>
              <span className="flex min-h-9 items-center justify-center px-1 pt-1.5 text-xs font-semibold leading-tight text-ink">{c.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
