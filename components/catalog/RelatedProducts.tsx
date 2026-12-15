"use client";

import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { useT } from "@/components/PreferencesProvider";
import type { Product } from "@/data/types";

const FIRST_PAGE = 8;
const NEXT_PAGE = 12;

/** "Também poderá interessar-lhe": 8 produtos e, a cada clique em "Ver mais", mais 12. */
export function RelatedProducts({ products }: { products: Product[] }) {
  const t = useT();
  const [visible, setVisible] = useState(FIRST_PAGE);
  const remaining = products.length - visible;
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="related-title" className="mt-14">
      <h2 id="related-title" className="text-xl font-bold text-[#25282d]">{t("Também poderá interessar-lhe")}</h2>
      <ul className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {products.slice(0, visible).map((p) => (
          <li key={p.id}><ProductCard product={p} /></li>
        ))}
      </ul>
      {remaining > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + NEXT_PAGE)}
            className="inline-flex h-11 items-center rounded-full border border-[#25282d] px-7 text-sm font-semibold text-[#25282d] transition-colors hover:bg-[#25282d] hover:text-white"
          >
            {t("Ver mais")}
          </button>
        </div>
      )}
    </section>
  );
}
