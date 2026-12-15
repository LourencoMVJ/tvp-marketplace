import Link from "next/link";
import { ROUTES, catalogHref } from "@/lib/routes";

export function IPhoneBreadcrumb() {
  return (
    <nav aria-label="Localização" className="mx-auto max-w-[1440px] px-4 py-4 text-xs text-muted lg:px-8">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link href={ROUTES.home} className="hover:text-gold-text">Marketplace</Link></li>
        <li aria-hidden>/</li>
        <li><Link href={catalogHref({ categoria: "electronicos" })} className="hover:text-gold-text">Electrónica</Link></li>
        <li aria-hidden>/</li>
        <li>Smartphones</li>
        <li aria-hidden>/</li>
        <li aria-current="page" className="font-semibold text-graphite-deep">iPhones</li>
      </ol>
    </nav>
  );
}
