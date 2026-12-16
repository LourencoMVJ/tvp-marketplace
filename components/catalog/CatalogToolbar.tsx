"use client";

import { LayoutGrid, List, Search, X } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useT } from "../PreferencesProvider";
import { useDefaultGridSize } from "./useDefaultGridSize";
import { FilterPopover, type FilterOption } from "./FilterPopover";

interface CatalogToolbarProps {
  total: number;
  categoryOptions: FilterOption[];
  modeOptions: FilterOption[];
  sortOptions: ReadonlyArray<{ id: string; label: string }>;
}

const split = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);

/** Barra de pesquisa e filtros lado a lado, com chips removíveis (padrão da lista de tickets). */
export function CatalogToolbar({ total, categoryOptions, modeOptions, sortOptions }: CatalogToolbarProps) {
  const t = useT();
  const defaultSize = useDefaultGridSize();
  const pathname = usePathname();
  const params = useSearchParams();
  const urlQ = params.get("q") ?? "";
  const [text, setText] = useState(urlQ);
  // Mostra o que o utilizador escreveu enquanto coincide com o URL; limpezas externas (chips) prevalecem.
  const value = text.trim() === urlQ ? text : urlQ;

  const categorias = split(params.get("categoria"));
  const modos = split(params.get("modo"));
  const ordem = params.get("ordem") ?? "relevancia";
  const vista = params.get("vista") === "lista" ? "lista" : "grelha";
  const tamanho = params.get("tamanho") ?? defaultSize;

  const push = (next: URLSearchParams) => {
    const qs = next.toString();
    // Só actualiza o URL no cliente (sem pedido ao servidor); o Next sincroniza o useSearchParams.
    window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
  };
  const set = (key: string, values: string[]) => {
    const next = new URLSearchParams(params.toString());
    if (values.length) next.set(key, values.join(","));
    else next.delete(key);
    push(next);
  };
  const toggle = (key: string, current: string[], v: string) =>
    set(key, current.includes(v) ? current.filter((x) => x !== v) : [...current, v]);

  const setQuery = (text: string) => {
    const next = new URLSearchParams(window.location.search);
    if (text.trim()) next.set("q", text.trim());
    else next.delete("q");
    push(next);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setQuery(value);
  };

  const labelOf = (opts: FilterOption[], v: string) => opts.find((o) => o.value === v)?.label ?? v;
  const chips = [
    ...(urlQ ? [{ key: "q", label: `“${urlQ}”`, remove: () => set("q", []) }] : []),
    ...categorias.map((c) => ({ key: `c-${c}`, label: labelOf(categoryOptions, c), remove: () => toggle("categoria", categorias, c) })),
    ...modos.map((m) => ({ key: `m-${m}`, label: labelOf(modeOptions, m), remove: () => toggle("modo", modos, m) })),
  ];

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center gap-2">
        <form role="search" onSubmit={submit} className="flex h-10 min-w-[240px] flex-1 items-center gap-2 rounded-full border border-line bg-white px-4 lg:max-w-md">
          <Search aria-hidden className="size-4 shrink-0 text-muted" />
          <input
            type="search"
            value={value}
            onChange={(e) => {
              setText(e.target.value);
              setQuery(e.target.value);
            }}
            placeholder={t("Pesquisar no catálogo")}
            aria-label={t("Pesquisar no catálogo")}
            className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted"
          />
        </form>
        <FilterPopover label={t("Categoria")} options={categoryOptions} selected={categorias} onToggle={(v) => toggle("categoria", categorias, v)} />
        <FilterPopover label={t("Modo de encomenda")} options={modeOptions} selected={modos} onToggle={(v) => toggle("modo", modos, v)} />
        <div className="ml-auto flex flex-wrap items-center gap-2">
        <div role="group" aria-label={t("Tipo de visualização")} className="flex h-10 items-center rounded-full border border-line bg-white p-1">
          {([["grelha", "Grelha", LayoutGrid], ["lista", "Lista", List]] as const).map(([id, text, Icon]) => (
            <button
              key={id}
              type="button"
              aria-pressed={vista === id}
              onClick={() => set("vista", id === "grelha" ? [] : [id])}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold ${vista === id ? "bg-[#292a28] text-white" : "text-[#292a28] hover:bg-[var(--surface-page)]"}`}
            >
              <Icon aria-hidden className="size-4" />
              {t(text)}
            </button>
          ))}
        </div>
        {vista === "grelha" && (
          <div role="group" aria-label={t("Tamanho da grelha")} className="flex h-10 items-center rounded-full border border-line bg-white p-1">
            {([["pequena", "P", "Cards pequenos"], ["media", "M", "Cards médios"], ["grande", "G", "Cards grandes"]] as const).map(([id, text, title]) => (
              <button
                key={id}
                type="button"
                title={t(title)}
                aria-label={t(title)}
                aria-pressed={tamanho === id}
                onClick={() => set("tamanho", id === defaultSize ? [] : [id])}
                className={`h-8 w-8 rounded-full text-xs font-bold ${tamanho === id ? "bg-[#292a28] text-white" : "text-[#292a28] hover:bg-[var(--surface-page)]"}`}
              >
                {text}
              </button>
            ))}
          </div>
        )}
        <label className="flex items-center gap-2 text-[13px] text-muted">
          {t("Ordenar")}
          <select
            value={ordem}
            onChange={(e) => set("ordem", e.target.value === "relevancia" ? [] : [e.target.value])}
            className="h-10 rounded-full border border-line bg-white px-3 text-[13px] font-semibold text-[#292a28]"
          >
            {sortOptions.map((s) => (
              <option key={s.id} value={s.id}>{t(s.label)}</option>
            ))}
          </select>
        </label>
        </div>
      </div>

      <div className="mt-3 flex min-h-8 flex-wrap items-center gap-2" aria-live="polite">
        <span className="text-[13px] font-semibold text-[#292a28]">{total} {t(total === 1 ? "produto" : "produtos")}</span>
        {chips.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={c.remove}
            aria-label={`Remover filtro ${c.label}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-3 text-xs font-semibold text-[#292a28] ring-1 ring-line hover:ring-[#292a28]"
          >
            {c.label}
            <X aria-hidden className="size-3.5" />
          </button>
        ))}
        {chips.length > 0 && (
          <button type="button" onClick={() => push(new URLSearchParams())} className="text-xs font-semibold text-gold-text hover:underline">
            {t("Limpar tudo")}
          </button>
        )}
      </div>
    </div>
  );
}
