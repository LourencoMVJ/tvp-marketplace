import { Headset, User } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { ROUTES } from "@/lib/routes";
import { CategoryNav } from "./CategoryNav";
import { Logo } from "./Logo";
import { SearchBar } from "./SearchBar";

const SEARCH_PLACEHOLDER = "Pesquise produtos, categorias ou referências...";

export function MarketplaceHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto] items-center gap-4 px-4 py-2.5 md:grid-cols-[1fr_minmax(0,520px)_1fr] lg:px-8">
        <div className="flex items-center gap-4">
          <Link href={ROUTES.home} aria-label="The Vision Procurement — Marketplace" className="shrink-0">
            <Logo className="h-9 w-auto sm:h-10" />
          </Link>
          <span className="hidden border-l border-line pl-4 text-sm font-semibold text-graphite lg:block">Marketplace</span>
        </div>
        <SearchBar variant="pill" placeholder={SEARCH_PLACEHOLDER} className="hidden md:flex" />
        <nav aria-label="Conta e apoio" className="flex items-center justify-end gap-5 text-xs text-ink">
          <Link href={ROUTES.support} className="hidden items-center gap-2 hover:text-gold-text xl:flex">
            <Headset aria-hidden className="size-5" /> Apoio e Contactos
          </Link>
          <Link href={ROUTES.login} className="flex items-center gap-2 hover:text-gold-text">
            <User aria-hidden className="size-6" />
            <span className="hidden leading-tight sm:block">Entrar<br />Criar conta</span>
          </Link>
        </nav>
      </div>
      <div className="px-4 pb-2.5 md:hidden">
        <SearchBar variant="pill" placeholder="Pesquise o produto que procura..." />
      </div>
      <Suspense fallback={<div className="h-[53px] border-t border-line/70" aria-hidden />}>
        <CategoryNav />
      </Suspense>
    </header>
  );
}
