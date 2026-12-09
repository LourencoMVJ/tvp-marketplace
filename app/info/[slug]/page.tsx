import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketplaceFooter } from "@/components/MarketplaceFooter";
import { MarketplaceHeader } from "@/components/MarketplaceHeader";
import { INFO_PAGES, ROUTES } from "@/lib/routes";

export function generateStaticParams() {
  return Object.keys(INFO_PAGES).map((slug) => ({ slug }));
}

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = INFO_PAGES[slug];
  if (!title) notFound();
  return (
    <>
      <MarketplaceHeader />
      <main className="mx-auto min-h-[50vh] max-w-[720px] px-4 py-12">
        <h1 className="text-2xl font-bold text-graphite-deep">{title}</h1>
        <p className="mt-3 text-ink">Esta página ainda não foi implementada. O conteúdo será fornecido pela equipa.</p>
        <Link href={ROUTES.home} className="mt-6 inline-flex h-12 items-center rounded-xl border border-line px-6 text-sm font-semibold hover:border-gold">
          Voltar ao Marketplace
        </Link>
      </main>
      <MarketplaceFooter />
    </>
  );
}
