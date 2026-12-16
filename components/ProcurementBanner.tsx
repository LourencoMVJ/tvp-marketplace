import { asset } from "@/lib/asset";
import { PackageSearch, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";

export function ProcurementBanner() {
  return (
    <section aria-labelledby="proc-title" className="mx-auto max-w-[1440px] px-4 lg:px-8">
      <div className="relative isolate overflow-hidden rounded-2xl bg-graphite-deep">
        <Image src={asset("/images/marketplace/procurement-banner.webp")} alt="" fill loading="lazy" sizes="1440px" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-graphite-deep/95 via-graphite-deep/80 to-graphite-deep/40" />
        <div className="flex flex-col gap-6 px-6 py-8 lg:flex-row lg:items-center lg:px-10">
          <PackageSearch aria-hidden className="hidden size-14 shrink-0 text-gold lg:block" />
          <div className="lg:border-l lg:border-white/20 lg:pl-8">
            <h2 id="proc-title" className="text-xl font-bold text-white">Não encontrou o que procura?</h2>
            <p className="mt-1 max-w-[620px] text-sm text-white/85">
              Diga-nos o produto que pretende. A nossa equipa pesquisa, negoceia e trata da aquisição e importação da China até Moçambique.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:ml-auto">
            <Link href={ROUTES.procurement} className="btn-white inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold transition hover:bg-white/90">
              <Plus aria-hidden className="size-5" /> Solicitar procura
            </Link>
            <Link href={ROUTES.howItWorks} className="inline-flex h-12 items-center justify-center rounded-xl border border-white/70 px-6 text-sm font-semibold text-white hover:bg-white/10">
              Como funciona
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
