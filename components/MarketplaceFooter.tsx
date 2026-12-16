import { asset } from "@/lib/asset";
import { Box, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { Logo } from "./Logo";
import { T } from "./T";

const links = [
  { href: ROUTES.catalog, label: "Marketplace" },
  { href: ROUTES.howItWorks, label: "Como funciona" },
  { href: "/info/sobre-nos", label: "Sobre nós" },
  { href: "/info/perguntas-frequentes", label: "Perguntas frequentes" },
  { href: "/info/contactos", label: "Contactos" },
];
const legal = [
  { href: "/info/termos", label: "Termos de Utilização" },
  { href: "/info/privacidade", label: "Política de Privacidade" },
];

export function MarketplaceFooter() {
  return (
    <footer className="mx-auto max-w-[1440px] px-3 pb-3 lg:px-6">
      <div className="relative isolate overflow-hidden rounded-2xl bg-graphite-deep text-white">
        <Image src={asset("/images/marketplace/footer-port.webp")} alt="" fill loading="lazy" sizes="1440px" className="-z-20 object-cover opacity-60" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-graphite-deep/80" />
        <div className="flex flex-col gap-6 px-6 py-8 lg:flex-row lg:items-center lg:px-10">
          <Logo variant="dark" className="h-12 w-auto self-start" />
          <div className="lg:border-l lg:border-white/20 lg:pl-8">
            <h2 className="text-xl font-bold"><T>Pronto para importar da China?</T></h2>
            <p className="mt-1 text-sm text-white/80"><T>Explore produtos, solicite cotações ou fale com a nossa equipa.</T></p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:ml-auto">
            <Link href={ROUTES.catalog} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#171819] transition hover:bg-white/90">
              <ShoppingCart aria-hidden className="size-5" /> <T>Explorar produtos</T>
            </Link>
            <Link href={ROUTES.procurement} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/70 px-6 text-sm font-semibold hover:bg-white/10">
              <Box aria-hidden className="size-5" /> <T>Pedir um produto</T>
            </Link>
          </div>
        </div>
        <nav aria-label="Rodapé" className="flex flex-col gap-3 border-t border-white/15 px-6 py-4 text-xs lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map((l) => (<li key={l.label}><Link href={l.href} className="hover:text-gold"><T>{l.label}</T></Link></li>))}
          </ul>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legal.map((l) => (<li key={l.label}><Link href={l.href} className="hover:text-gold"><T>{l.label}</T></Link></li>))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
