import { Cable, Headphones, PlugZap, ShieldCheck, Smartphone } from "lucide-react";
import Link from "next/link";
import { catalogHref } from "@/lib/routes";

const categories = [
  { name: "Capas e protecções", query: "capa", icon: Smartphone },
  { name: "Carregadores", query: "carregador", icon: PlugZap },
  { name: "Cabos", query: "cabo", icon: Cable },
  { name: "Películas de ecrã", query: "protector", icon: ShieldCheck },
  { name: "Áudio", query: "auscultadores", icon: Headphones },
];

export function IPhoneAccessories() {
  return (
    <section aria-labelledby="acc-title" className="mx-auto max-w-[1440px] px-4 pt-12 lg:px-8">
      <h2 id="acc-title" className="text-xl font-bold text-graphite-deep">Complete a experiência do seu iPhone</h2>
      <p className="mt-1 text-sm text-muted">Explore acessórios compatíveis com os seus equipamentos.</p>
      <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-5">
        {categories.map(({ name, query, icon: Icon }) => (
          <li key={name}>
            <Link href={catalogHref({ q: query })} className="flex h-full flex-col items-center rounded-2xl border border-[#DCE2EA] bg-white p-5 text-center transition-colors duration-[280ms] hover:border-[#2563B8]">
              <Icon aria-hidden className="size-7 text-[#2563B8]" />
              <span className="mt-3 text-sm font-semibold text-graphite-deep">{name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted">A compatibilidade de cada acessório é confirmada pela equipa antes da encomenda.</p>
    </section>
  );
}
