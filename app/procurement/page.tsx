import Link from "next/link";
import { MarketplaceFooter } from "@/components/MarketplaceFooter";
import { MarketplaceHeader } from "@/components/MarketplaceHeader";
import { ROUTES } from "@/lib/routes";

export const metadata = { title: "Solicitar procurement | THE VISION PROCUREMENT" };

export default function ProcurementPage() {
  return (
    <>
      <MarketplaceHeader />
      <main className="mx-auto min-h-[50vh] max-w-[720px] px-4 py-12">
        <h1 className="text-2xl font-bold text-graphite-deep">Solicitar procurement</h1>
        <p className="mt-3 text-ink">
          O formulário de pedido de cotação e de procura personalizada ainda não está ligado. Nesta fase não é efectuada nenhuma cobrança
          nem criado nenhum pedido.
        </p>
        <p className="mt-2 text-sm text-muted">Estado: pendente de implementação (fluxo real a definir com a equipa).</p>
        <Link href={ROUTES.home} className="mt-6 inline-flex h-12 items-center rounded-xl border border-line px-6 text-sm font-semibold hover:border-gold">
          Voltar ao Marketplace
        </Link>
      </main>
      <MarketplaceFooter />
    </>
  );
}
