"use client";

import { Plus, X } from "lucide-react";
import Link from "next/link";
import type { IPhoneProduct } from "@/data/iphones";
import { ROUTES } from "@/lib/routes";
import { MAX_COMPARE, useCompare } from "./CompareContext";

type Row = { label: string; get: (p: IPhoneProduct) => string | undefined };
const ROWS: Row[] = [
  { label: "Geração", get: (p) => p.generation },
  { label: "Ecrã", get: (p) => p.display },
  { label: "Processador", get: (p) => p.chip },
  { label: "Armazenamento", get: (p) => p.storages?.join(", ") },
  { label: "Estado", get: (p) => p.condition },
];

/** Compara só campos existentes nos dados; linhas vazias para todos os modelos não aparecem. */
export function IPhoneComparison({ products }: { products: IPhoneProduct[] }) {
  const { ids, toggle, remove } = useCompare();
  const picked = ids.map((id) => products.find((p) => p.id === id)).filter((p): p is IPhoneProduct => Boolean(p));
  const free = products.filter((p) => !ids.includes(p.id));
  const rows = ROWS.filter((r) => picked.some((p) => r.get(p)));

  return (
    <section id="iphone-comparison" aria-labelledby="cmp-title" className="mt-14 scroll-mt-24 bg-[#F4F5F7] py-12">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-8">
        <h2 id="cmp-title" className="text-xl font-bold text-graphite-deep">Encontre o iPhone ideal</h2>
        <p className="mt-1 text-sm text-muted">Compare as especificações e descubra qual o modelo que melhor se adapta a si.</p>

        {picked.length === 0 && (
          <p className="mt-4 text-sm text-ink">Escolha até {MAX_COMPARE} modelos com o botão «Comparar» nos cards, ou adicione-os aqui.</p>
        )}

        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#DCE2EA] bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#DCE2EA]">
                <th className="w-36 p-4" scope="col"><span className="sr-only">Especificação</span></th>
                {picked.map((p) => (
                  <th key={p.id} scope="col" className="p-4 align-top">
                    <span className="flex items-start justify-between gap-2 font-semibold text-graphite-deep">
                      {p.name}
                      <button type="button" onClick={() => remove(p.id)} aria-label={`Remover ${p.name}`} className="text-muted hover:text-graphite-deep">
                        <X aria-hidden className="size-4" />
                      </button>
                    </span>
                  </th>
                ))}
                {picked.length < MAX_COMPARE && free.length > 0 && (
                  <th scope="col" className="p-4 align-top">
                    <label className="sr-only" htmlFor="cmp-add">Adicionar modelo</label>
                    <span className="relative inline-flex items-center">
                      <Plus aria-hidden className="pointer-events-none absolute left-3 size-4 text-[#2563B8]" />
                      <select
                        id="cmp-add"
                        value=""
                        onChange={(e) => e.target.value && toggle(e.target.value)}
                        className="h-10 rounded-lg border border-[#DCE2EA] bg-white pl-9 pr-3 text-xs font-medium"
                      >
                        <option value="">Adicionar modelo</option>
                        {free.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                      </select>
                    </span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const values = picked.map((p) => r.get(p) ?? "—");
                const differs = new Set(values).size > 1;
                return (
                  <tr key={r.label} className="border-b border-[#DCE2EA] last:border-0">
                    <th scope="row" className="p-4 text-xs font-medium text-muted">{r.label}</th>
                    {values.map((v, i) => (
                      <td key={picked[i].id} className={`p-4 ${differs ? "bg-[#2563B8]/5 font-semibold text-[#08172B]" : "text-ink"}`}>{v}</td>
                    ))}
                    {picked.length < MAX_COMPARE && free.length > 0 && <td />}
                  </tr>
                );
              })}
              <tr>
                <td />
                {picked.map((p) => (
                  <td key={p.id} className="p-4">
                    <Link href={ROUTES.procurement} className="inline-flex h-10 items-center rounded-lg border border-[#2563B8] px-4 text-xs font-semibold text-[#2563B8] hover:bg-[#2563B8]/5">
                      Ver produto
                    </Link>
                  </td>
                ))}
                {picked.length < MAX_COMPARE && free.length > 0 && <td />}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">Especificações públicas da Apple, a validar pela equipa. Bateria, câmara e preço aparecem quando existirem dados confirmados.</p>
      </div>
    </section>
  );
}
