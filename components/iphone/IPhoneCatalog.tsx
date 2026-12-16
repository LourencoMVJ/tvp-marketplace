"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import type { IPhoneProduct } from "@/data/iphones";
import { useCompare } from "./CompareContext";
import { IPhoneProductCard } from "./IPhoneProductCard";

type FilterKey = "geracao" | "modelo" | "armazenamento";
const FILTER_LABELS: Record<FilterKey, string> = { geracao: "Geração", modelo: "Modelo", armazenamento: "Armazenamento" };
const STORAGE_ORDER = ["128 GB", "256 GB", "512 GB", "1 TB", "2 TB"];
const PAGE_SIZE = 8;
/** A geração continua a filtrar por URL (navegação por gerações), mas só o modelo e o armazenamento têm filtro visível. */
const VISIBLE_FILTERS: FilterKey[] = ["modelo", "armazenamento"];
const SORTS = [
  { id: "relevancia", label: "Relevância" },
  { id: "recentes", label: "Mais recentes" },
] as const;

const list = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);

export function IPhoneCatalog({ products }: { products: IPhoneProduct[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const compare = useCompare();

  const selected: Record<FilterKey, string[]> = {
    geracao: list(params.get("geracao")),
    modelo: list(params.get("modelo")),
    armazenamento: list(params.get("armazenamento")),
  };
  const q = params.get("q") ?? "";
  const sort = params.get("ordem") ?? "relevancia";

  const options: Record<FilterKey, string[]> = useMemo(
    () => ({
      geracao: [],
      modelo: products.map((p) => p.name),
      armazenamento: STORAGE_ORDER.filter((s) => products.some((p) => p.storages?.includes(s))),
    }),
    [products],
  );

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const toggle = (key: FilterKey, option: string) => {
    const current = selected[key];
    const nextValues = current.includes(option) ? current.filter((o) => o !== option) : [...current, option];
    update(key, nextValues.join(","));
  };

  const clearAll = () => router.replace(pathname, { scroll: false });

  const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const results = products
    .filter((p) => !selected.geracao.length || selected.geracao.includes(p.generation))
    .filter((p) => !selected.modelo.length || selected.modelo.includes(p.name))
    .filter((p) => !selected.armazenamento.length || p.storages?.some((s) => selected.armazenamento.includes(s)))
    .filter((p) => !q || norm(`${p.name} ${p.generation}`).includes(norm(q)));
  const sorted =
    sort === "recentes"
      ? [...results].sort((a, b) => products.indexOf(a) - products.indexOf(b))
      : results;

  const signature = params.toString();
  const [expanded, setExpanded] = useState({ signature: "", count: PAGE_SIZE });
  const visibleCount = expanded.signature === signature ? expanded.count : PAGE_SIZE;
  const shown = sorted.slice(0, visibleCount);
  const remaining = sorted.length - shown.length;

  const chips = (Object.keys(selected) as FilterKey[]).flatMap((k) => selected[k].map((v) => ({ key: k, value: v })));

  return (
    <section id="iphone-catalog" aria-labelledby="catalog-ip-title" className="mx-auto max-w-[1440px] scroll-mt-24 px-4 pt-12 lg:px-8">
      <h2 id="catalog-ip-title" className="text-xl font-bold text-graphite-deep">Explore todos os iPhones</h2>
      <p className="mt-1 text-sm text-muted">Descubra os modelos disponíveis no nosso marketplace.</p>

      <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-[#DCE2EA] bg-white p-3">
        <button
          type="button"
          onClick={() => setDrawerOpen((o) => !o)}
          aria-expanded={drawerOpen}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#DCE2EA] px-3 text-xs font-semibold lg:hidden"
        >
          <SlidersHorizontal aria-hidden className="size-4" /> Filtros
        </button>
        <label className="sr-only" htmlFor="ip-search">Pesquisar iPhones</label>
        <input
          id="ip-search"
          type="search"
          defaultValue={q}
          onChange={(e) => update("q", e.target.value)}
          placeholder="Pesquisar iPhones"
          className="h-10 min-w-[180px] flex-1 rounded-lg border border-[#DCE2EA] px-3 text-sm outline-none focus:border-[#2563B8]"
        />
        {compare.ids.length > 0 && (
          <a href="#iphone-comparison" className="text-xs font-semibold text-[#2563B8] hover:underline">
            Ver comparação ({compare.ids.length})
          </a>
        )}
        <p className="text-xs text-muted" aria-live="polite">{sorted.length} {sorted.length === 1 ? "resultado" : "resultados"}</p>
        <label className="sr-only" htmlFor="ip-sort">Ordenar</label>
        <select
          id="ip-sort"
          value={sort}
          onChange={(e) => update("ordem", e.target.value === "relevancia" ? "" : e.target.value)}
          className="h-10 rounded-lg border border-[#DCE2EA] bg-white px-3 text-xs font-medium"
        >
          {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
      </div>

      {chips.length > 0 && (
        <ul className="mt-3 flex flex-wrap items-center gap-2" aria-label="Filtros activos">
          {chips.map((c) => (
            <li key={`${c.key}-${c.value}`}>
              <button
                type="button"
                onClick={() => toggle(c.key, c.value)}
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#DCE2EA] px-3 text-xs font-medium text-[#08172B]"
              >
                {c.value} <X aria-label={`Remover ${c.value}`} className="size-3.5" />
              </button>
            </li>
          ))}
          <li><button type="button" onClick={clearAll} className="text-xs font-semibold text-[#2563B8] hover:underline">Limpar tudo</button></li>
        </ul>
      )}

      <div className="mt-5 grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* No desktop a caixa acompanha a altura da grelha de produtos (conteúdo absoluto, sem a esticar); a lista de modelos faz scroll. */}
        <aside aria-label="Filtros" className={`${drawerOpen ? "block" : "hidden"} relative rounded-2xl border border-[#DCE2EA] bg-white lg:block`}>
          <div className="flex flex-col gap-5 p-5 lg:absolute lg:inset-0">
          {VISIBLE_FILTERS.map((key) => (
            <fieldset key={key} className={key === "modelo" ? "flex min-h-0 flex-1 flex-col" : "shrink-0"}>
              <legend className="text-sm font-semibold text-graphite-deep">{FILTER_LABELS[key]}</legend>
              <div className={`mt-2 space-y-2 overflow-y-auto pr-1 ${key === "modelo" ? "max-h-72 lg:max-h-none lg:min-h-0 lg:flex-1" : ""}`}>
                {options[key].map((o) => (
                  <label key={o} className="flex cursor-pointer items-center gap-2 text-sm text-ink">
                    <input
                      type="checkbox"
                      checked={selected[key].includes(o)}
                      onChange={() => toggle(key, o)}
                      className="size-4 accent-[#2563B8]"
                    />
                    {o}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          </div>
        </aside>

        {sorted.length > 0 ? (
          <div>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {shown.map((p) => (
                <li key={p.id}>
                  <IPhoneProductCard
                    product={p}
                    compare={{ active: compare.has(p.id), disabled: compare.isFull, onToggle: () => compare.toggle(p.id) }}
                  />
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#DCE2EA] bg-white p-8 text-center">
            <p className="text-ink">Nenhum iPhone corresponde aos filtros escolhidos.</p>
            <button type="button" onClick={clearAll} className="mt-4 inline-flex h-11 items-center rounded-xl bg-[#2563B8] px-6 text-sm font-semibold text-white">Limpar filtros</button>
          </div>
        )}
      </div>
      {remaining > 0 && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded({ signature, count: visibleCount + PAGE_SIZE })}
            className="inline-flex h-12 items-center rounded-xl border border-[#2563B8] px-8 text-sm font-semibold text-[#2563B8] transition-colors duration-[180ms] hover:bg-[#2563B8]/5"
          >
            Ver mais iPhones ({remaining})
          </button>
        </div>
      )}
    </section>
  );
}
