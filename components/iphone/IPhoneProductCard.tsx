import { ArrowUpRight, Check, GitCompareArrows, Smartphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { IPhoneProduct } from "@/data/iphones";
import { ROUTES } from "@/lib/routes";

interface CompareControl {
  active: boolean;
  disabled: boolean;
  onToggle: () => void;
}

/**
 * Cartão "Standard Signature" (igual ao ProductCard standard): imagem, marca, título, preço e botão de cotação.
 * Estado comercial: sem preço confirmado o único caminho é a cotação manual. Campos opcionais
 * (preço, estado, armazenamento, imagem) só aparecem quando existem.
 */
export function IPhoneProductCard({
  product,
  featured = false,
  compare,
}: {
  product: IPhoneProduct;
  featured?: boolean;
  compare?: CompareControl;
}) {
  const hasPrice = typeof product.price === "number";
  const detail = [product.storages?.join(" · "), product.condition].filter(Boolean).join(" · ");

  return (
    <article className="group flex h-full flex-col rounded-[17px] bg-white p-[15px] text-[#292a28] shadow-[0_16px_36px_rgba(35,32,27,0.16)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(35,32,27,0.2)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-[1/0.88] w-full overflow-hidden rounded-[12px] bg-[var(--card-media)]">
        {product.image ? (
          <Image
            src={product.image}
            alt={`${product.name} (imagem ilustrativa)`}
            fill
            loading="lazy"
            sizes="260px"
            className="object-contain p-2.5 mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.045] motion-reduce:transition-none"
          />
        ) : (
          <Smartphone aria-hidden className="absolute inset-0 m-auto size-14 text-[#cfcdc8]" />
        )}
        <span className="absolute left-2.5 top-2.5 rounded-[5px] bg-white px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#25282d]">
          {featured ? "Destaque" : "Por encomenda"}
        </span>
        {compare && (
          <button
            type="button"
            onClick={compare.onToggle}
            disabled={compare.disabled && !compare.active}
            aria-pressed={compare.active}
            aria-label={`${compare.active ? "Remover da comparação" : "Comparar"}: ${product.name}`}
            title={compare.disabled && !compare.active ? "Já escolheu 3 modelos" : undefined}
            className={`absolute right-2.5 top-2.5 inline-flex h-7 items-center gap-1 rounded-[5px] border px-2 text-[10px] font-semibold uppercase tracking-[0.06em] transition-colors duration-[180ms] disabled:cursor-not-allowed disabled:opacity-40 ${
              compare.active ? "border-[#292a28] bg-[#292a28] text-white" : "border-[#e8e4dc] bg-white/90 text-[#5f5b53] hover:bg-white"
            }`}
          >
            {compare.active ? <Check aria-hidden className="size-3.5" /> : <GitCompareArrows aria-hidden className="size-3.5" />}
            {compare.active ? "A comparar" : "Comparar"}
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 pt-[15px]">
        <span className="text-[10px] font-bold uppercase tracking-[0.07em] text-[#817d74]">Apple · {product.generation}</span>
        <h3 className="line-clamp-2 text-[15px] font-bold leading-[1.25] tracking-[-0.025em]">{product.name}</h3>
        {detail && <p className="text-[11px] text-[#716d64]">{detail}</p>}

        <div className="mt-auto border-t border-line pt-2.5">
          <span className="block text-[10px] text-[#89847b]">Preço</span>
          <p className="text-[12px] font-semibold leading-tight">{hasPrice ? `${product.price}` : "Preço sob confirmação"}</p>
        </div>

        <Link
          href={ROUTES.procurement}
          aria-label={`Pedir cotação: ${product.name}`}
          className="flex items-center justify-center gap-2 rounded-[9px] bg-[#292a28] px-3 py-[11px] text-[11px] font-bold text-white transition hover:-translate-y-px hover:brightness-125"
        >
          Solicitar cotação
          <ArrowUpRight aria-hidden className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
