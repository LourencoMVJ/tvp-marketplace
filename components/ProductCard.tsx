"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { useT } from "./PreferencesProvider";
import type { Product } from "@/data/types";

type ProductCardVariant = "standard" | "compact";

interface ProductCardProps {
  product: Product;
  showPromo?: boolean;
  /** `compact` na home (mais produtos por ecrã); `standard` nas listas, pesquisas e categorias. */
  variant?: ProductCardVariant;
  /** `list` apresenta o card na horizontal (vista em lista do catálogo). */
  layout?: "grid" | "list";
}

// Configuração escolhida no Product Card Studio (Standard Signature; raio 17 e sombra forte em ambos, conforme tvp-product-card-config.json).
const VARIANT_STYLES: Record<ProductCardVariant, { pad: string; media: string; title: string }> = {
  standard: { pad: "p-[15px] rounded-[17px]", media: "aspect-[1/0.88]", title: "text-[15px]" },
  compact: { pad: "p-[10px] rounded-[18px]", media: "aspect-[1.1]", title: "text-[13px]" },
};

export function ProductCard({ product, showPromo = false, variant = "standard", layout = "grid" }: ProductCardProps) {
  const isList = layout === "list";
  const t = useT();
  const styles = VARIANT_STYLES[variant];
  const isCompact = variant === "compact";
  const detailHref = `/produtos/${product.id}`;
  const categoryName = categories.find((c) => c.slug === product.category)?.navLabel;

  return (
    <article
      className={`group relative flex h-full ${isList ? "flex-row gap-5" : "flex-col"} bg-white text-[#292a28] shadow-[0_16px_36px_rgba(35,32,27,0.16)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(35,32,27,0.2)] ${styles.pad}`}
    >
      <div className={`relative overflow-hidden rounded-[12px] bg-[var(--card-media)] ${isList ? "w-40 shrink-0 self-start aspect-[1/0.88] sm:w-56" : `w-full ${styles.media}`}`}>
        <span className="absolute left-2.5 top-2.5 z-10 rounded-[5px] bg-white px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#25282d]">
          {t(showPromo && product.promo ? product.promo : product.mode)}
        </span>
        <Image
          src={product.image}
          alt={`${product.title} (imagem ilustrativa)`}
          fill
          loading="lazy"
          sizes="(min-width: 1280px) 220px, (min-width: 768px) 30vw, 46vw"
          className="object-contain p-2.5 mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.045]"
        />
      </div>

      <div className={`flex flex-1 flex-col gap-2 ${isList ? "justify-center" : isCompact ? "pt-2.5" : "pt-[15px]"}`}>
        {categoryName ? (
          <span className="text-[10px] font-bold uppercase tracking-[0.07em] text-[#817d74]">{t(categoryName)}</span>
        ) : null}
        <h3 className={`font-bold leading-[1.25] tracking-[-0.025em] ${styles.title}`}>
          <Link href={detailHref} className="hover:underline after:absolute after:inset-0 after:content-[''] after:rounded-[inherit]">{product.title}</Link>
        </h3>

        <div className="mt-auto flex items-end justify-between gap-2 border-t border-line pt-2.5">
          <div>
            <span className="block text-[10px] text-[#89847b]">{t("Preço")}</span>
            <p className="text-[12px] font-semibold leading-tight">{t(product.priceNote)}</p>
          </div>
        </div>

        <Link
          href={detailHref}
          aria-label={`${t(product.cta)}: ${product.title}`}
          className={`flex items-center justify-center gap-2 rounded-[9px] bg-[#292a28] px-3 py-[11px] text-[11px] font-bold text-white transition hover:-translate-y-px hover:brightness-125 ${isList ? "w-fit px-5" : ""}`}
        >
          {t(product.cta)}
          <ArrowUpRight aria-hidden className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
