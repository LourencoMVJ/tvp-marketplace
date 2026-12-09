import { BriefcaseBusiness, Building2, CircleCheck, Coins, FileText, Handshake, Search, ShieldCheck, Truck } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const steps = [
  { icon: Search, title: "Encontre", text: "Pesquise no catálogo ou diga-nos o que precisa." },
  { icon: FileText, title: "Solicite", text: "Peça uma cotação ou faça o seu pedido." },
  { icon: CircleCheck, title: "Confirme", text: "Reveja a proposta e confirme com a nossa equipa." },
  { icon: Truck, title: "Acompanhe", text: "Acompanhe a sua encomenda com a equipa." },
];

const benefits = [
  { icon: ShieldCheck, label: "Fornecedores avaliados" },
  { icon: Coins, label: "Condições comerciais claras" },
  { icon: Building2, label: "Coordenação da importação" },
  { icon: Handshake, label: "Suporte em Moçambique" },
  { icon: BriefcaseBusiness, label: "Soluções para particulares e empresas" },
];

export function HowItWorks() {
  return (
    <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-10 lg:grid-cols-[1fr_1px_1fr] lg:gap-8 lg:px-8">
      <section id="como-funciona" aria-labelledby="how-title" className="scroll-mt-4">
        <SectionHeading id="how-title" title="Como comprar e importar" />
        <ol className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="text-center">
              <div className="flex items-center justify-center gap-2 text-gold-hover">
                <Icon aria-hidden className="size-7" />
                <span className="text-xl font-bold">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-1 font-semibold text-graphite-deep">{title}</h3>
              <p className="mt-1 text-xs text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <div aria-hidden className="hidden bg-line lg:block" />
      <section aria-labelledby="why-title">
        <SectionHeading id="why-title" title="Porquê escolher a The Vision Procurement?" />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {benefits.map(({ icon: Icon, label }) => (
            <li key={label} className="flex flex-col items-center gap-2 rounded-xl border border-line bg-white px-2 py-4 text-center text-xs font-semibold text-ink">
              <Icon aria-hidden className="size-7 text-gold-hover" /> {label}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
