import { Headset, LayoutGrid, PackageSearch, User } from "lucide-react";
import Link from "next/link";
import { categories } from "@/data/categories";
import { ROUTES, catalogHref } from "@/lib/routes";
import { Logo } from "./Logo";
import { SearchBar } from "./SearchBar";

export function MarketplaceHeader() {
  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-4 py-3 lg:gap-8 lg:px-8">
        <Link href={ROUTES.home} aria-label="The Vision Procurement — Marketplace" className="shrink-0">
          <Logo className="h-9 w-auto sm:h-11" />
        </Link>
        <span className="hidden border-l border-line pl-4 text-sm font-semibold text-graphite lg:block">Marketplace</span>
        <SearchBar
          placeholder="Pesquise produtos, categorias ou referências..."
          className="hidden flex-1 md:flex"
        />
        <nav aria-label="Conta e apoio" className="ml-auto flex items-center gap-4 text-xs text-ink md:ml-0">
          <Link href={ROUTES.support} className="hidden items-center gap-2 hover:text-gold-hover xl:flex">
            <Headset aria-hidden className="size-5" /> Apoio e Contactos
          </Link>
          <Link href={ROUTES.login} className="flex items-center gap-2 hover:text-gold-hover">
            <User aria-hidden className="size-6" />
            <span className="hidden leading-tight sm:block">Entrar<br />Criar conta</span>
          </Link>
        </nav>
      </div>
      <div className="px-4 pb-3 md:hidden">
        <SearchBar placeholder="Pesquise o produto que procura..." />
      </div>
      <nav aria-label="Categorias" className="border-t border-line/70">
        <div className="mx-auto flex max-w-[1440px] items-center gap-5 overflow-x-auto px-4 py-2.5 text-sm lg:px-8 [scrollbar-width:none]">
          <Link href={ROUTES.catalog} className="flex shrink-0 items-center gap-2 rounded-lg bg-gold px-4 py-2 text-xs font-semibold text-graphite-deep hover:bg-gold-hover">
            <LayoutGrid aria-hidden className="size-4" /> Todas as categorias
          </Link>
          {categories.map((c) => (
            <Link key={c.slug} href={catalogHref({ categoria: c.slug })} className="shrink-0 text-[13px] text-ink hover:text-gold-hover">
              {c.navLabel}
            </Link>
          ))}
          <Link href={ROUTES.procurement} className="ml-auto flex shrink-0 items-center gap-2 rounded-lg border border-gold px-4 py-2 text-xs font-semibold text-graphite hover:bg-gold/10">
            <PackageSearch aria-hidden className="size-4" /> Pedir um produto
          </Link>
        </div>
      </nav>
    </header>
  );
}
