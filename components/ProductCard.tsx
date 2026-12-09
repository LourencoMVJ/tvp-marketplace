import { FileText, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/types";
import { ROUTES } from "@/lib/routes";

export function ProductCard({ product }: { product: Product }) {
  const isQuote = product.cta === "Solicitar cotação";
  const Icon = isQuote ? FileText : ShoppingCart;
  return (
    <article className="card-lift flex h-full flex-col rounded-2xl border border-line bg-white p-4">
      <div className="img-zoom relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={product.image}
          alt={`${product.title} (imagem ilustrativa)`}
          fill
          loading="lazy"
          sizes="(min-width: 1280px) 220px, (min-width: 768px) 30vw, 46vw"
          className="object-contain"
        />
      </div>
      <h3 className="mt-3 text-sm font-semibold leading-snug text-graphite-deep">{product.title}</h3>
      <span className="mt-2 w-fit rounded-md bg-gold/15 px-2 py-0.5 text-[11px] font-medium text-gold-hover">{product.mode}</span>
      <p className="mt-2 text-xs text-muted">{product.priceNote}</p>
      <Link
        href={isQuote ? ROUTES.procurement : `/catalogo?q=${encodeURIComponent(product.title)}`}
        aria-label={`${product.cta}: ${product.title}`}
        className={`mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-lg px-3 text-xs font-semibold ${
          isQuote
            ? "mt-4 border border-line text-graphite-deep hover:border-gold"
            : "mt-4 bg-gold text-graphite-deep hover:bg-gold-hover"
        }`}
      >
        <Icon aria-hidden className="size-4" /> {product.cta}
      </Link>
    </article>
  );
}
