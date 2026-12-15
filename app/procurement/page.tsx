import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { MarketplaceFooter } from "@/components/MarketplaceFooter";
import { MarketplaceHeader } from "@/components/MarketplaceHeader";
import { T } from "@/components/T";
import { ProcurementForm } from "@/components/procurement/ProcurementForm";
import { products } from "@/data/products";
import { ROUTES } from "@/lib/routes";

export const metadata = { title: "Solicitar procurement | THE VISION PROCUREMENT" };

export default async function ProcurementPage({ searchParams }: { searchParams: Promise<{ produto?: string }> }) {
  const { produto } = await searchParams;
  const initialProduct = products.find((p) => p.id === produto)?.title ?? "";

  return (
    <>
      <MarketplaceHeader />
      <main className="mx-auto min-h-[50vh] max-w-[760px] px-4 py-8">
        <Link
          href={ROUTES.home}
          className="grid size-11 place-items-center rounded-full border border-line bg-white text-graphite-deep transition-colors hover:border-[#292a28]"
        >
          <ArrowLeft aria-hidden className="size-5" />
          <span className="sr-only"><T>Voltar ao Marketplace</T></span>
        </Link>
        <h1 className="mt-6 text-3xl font-bold tracking-[-0.02em] text-graphite-deep"><T>Solicitar procurement</T></h1>
        <p className="mt-3 text-ink">
          <T>Diga-nos o que precisa e a nossa equipa procura o fornecedor, confirma preço e condições e acompanha a importação da China até Moçambique.</T>
        </p>
        <p className="mt-2 text-sm text-muted"><T>Sem cobrança nesta fase: o pedido serve para receber uma proposta.</T></p>
        <div className="mt-8">
          <ProcurementForm initialProduct={initialProduct} />
        </div>
      </main>
      <MarketplaceFooter />
    </>
  );
}
