import { Box, Headset, Layers, ShieldCheck, ShoppingCart, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { SearchBar } from "./SearchBar";

const benefits = [
  { icon: ShieldCheck, label: "Fornecedores avaliados" },
  { icon: Layers, label: "Cotação transparente" },
  { icon: Truck, label: "Acompanhamento do processo" },
  { icon: Headset, label: "Suporte em Moçambique" },
];

export function MarketplaceHero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-[1440px] px-3 pt-3 lg:px-6">
      <div className="relative isolate overflow-hidden rounded-xl bg-graphite-deep">
        <Image
          src="/images/marketplace/hero-marketplace.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 1440px) 1440px, 100vw"
          className="-z-20 object-cover object-right"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-graphite-deep/95 via-graphite-deep/70 to-transparent" />
        <div className="grid gap-8 px-5 py-10 sm:px-10 lg:grid-cols-[1fr_300px] lg:py-14 xl:px-14">
          <div className="max-w-[640px]">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">THE VISION MARKETPLACE</p>
            <h1 id="hero-title" className="mt-2 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Da China para o seu negócio.
            </h1>
            <p className="mt-4 max-w-[520px] text-base text-white/85">
              Encontre produtos, solicite cotações e conte com a nossa equipa para a aquisição e importação.
            </p>
            <SearchBar placeholder="Pesquise o produto que procura..." buttonLabel="Pesquisar" className="mt-6 max-w-[540px]" />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href={ROUTES.catalog} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gold px-6 text-sm font-semibold text-graphite-deep hover:bg-gold-hover">
                <ShoppingCart aria-hidden className="size-5" /> Explorar produtos
              </Link>
              <Link href={ROUTES.procurement} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/70 px-6 text-sm font-semibold text-white hover:bg-white/10">
                <Box aria-hidden className="size-5" /> Solicitar procurement
              </Link>
            </div>
          </div>
          <ul className="hidden self-center rounded-2xl border border-white/10 bg-graphite/70 p-2 backdrop-blur-sm lg:block">
            {benefits.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-4 border-b border-white/10 px-4 py-4 text-sm text-white last:border-0">
                <Icon aria-hidden className="size-6 shrink-0 text-gold" /> {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
