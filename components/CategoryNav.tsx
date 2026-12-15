"use client";

import { LayoutGrid, PackageSearch } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { categories } from "@/data/categories";
import { ROUTES, catalogHref } from "@/lib/routes";
import { useT } from "./PreferencesProvider";

/** Categorias que existem no catálogo mas não aparecem nos atalhos rápidos da barra. */
const HIDDEN_IN_NAV = new Set(["embalagens", "agricola"]);
const navCategories = categories.filter((c) => !HIDDEN_IN_NAV.has(c.slug));

const base = "shrink-0 rounded-full px-3 py-1.5 text-[13px] transition-colors";
const idle = "text-ink hover:bg-silver/70";
const active = "bg-gold/15 font-semibold text-graphite-deep";

/** Segunda linha do header: categorias com estado activo (aria-current). */
export function CategoryNav() {
  const t = useT();
  const pathname = usePathname();
  const current = useSearchParams().get("categoria") ?? "";
  const inCatalog = pathname === ROUTES.catalog;

  return (
    <nav aria-label={t("Categorias")} className="border-t border-line/70">
      <div className="mx-auto flex max-w-[1440px] items-center gap-1 overflow-x-auto px-4 py-2 lg:px-8 [scrollbar-width:none]">
        <Link
          href={ROUTES.catalog}
          aria-current={inCatalog && !current ? "page" : undefined}
          className="mr-2 flex shrink-0 items-center gap-2 rounded-lg bg-[#292a28] px-4 py-2 text-xs font-bold text-white transition hover:brightness-125"
        >
          <LayoutGrid aria-hidden className="size-4" /> {t("Ver produtos")}
        </Link>
        {navCategories.map((c) => {
          const isActive = c.href ? pathname === c.href : inCatalog && current === c.slug;
          return (
            <Link
              key={c.slug}
              href={c.href ?? catalogHref({ categoria: c.slug })}
              aria-current={isActive ? "page" : undefined}
              className={`${base} ${isActive ? active : idle}`}
            >
              {t(c.navLabel)}
            </Link>
          );
        })}
        <Link
          href={ROUTES.procurement}
          className="ml-auto flex shrink-0 items-center gap-2 rounded-lg border border-gold px-4 py-2 text-xs font-semibold text-graphite hover:bg-gold/10"
        >
          <PackageSearch aria-hidden className="size-4" /> {t("Pedir um produto")}
        </Link>
      </div>
    </nav>
  );
}
