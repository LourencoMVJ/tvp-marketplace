import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { OrderMode, Product } from "@/data/types";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export const SORT_OPTIONS = [
  { id: "relevancia", label: "Relevância" },
  { id: "nome-asc", label: "Nome (A a Z)" },
  { id: "nome-desc", label: "Nome (Z a A)" },
] as const;
export type SortId = (typeof SORT_OPTIONS)[number]["id"];

export const ORDER_MODES: OrderMode[] = ["Por encomenda", "Sob cotação"];

export interface CatalogQuery {
  q?: string;
  /** Lista separada por vírgulas de slugs de categoria. */
  categoria?: string;
  /** Lista separada por vírgulas de modos de encomenda. */
  modo?: string;
  ordem?: string;
}

export const splitList = (v: string | undefined): string[] => (v ? v.split(",").filter(Boolean) : []);

/** Filtra sem aplicar as facetas indicadas em `ignore` (para calcular contagens por faceta). */
export function filterProducts(query: CatalogQuery, ignore: Array<"categoria" | "modo"> = []): Product[] {
  const text = norm((query.q ?? "").trim());
  const cats = ignore.includes("categoria") ? [] : splitList(query.categoria);
  const modes = ignore.includes("modo") ? [] : splitList(query.modo);
  return products.filter((p) => {
    if (cats.length && !cats.includes(p.category)) return false;
    if (modes.length && !modes.includes(p.mode)) return false;
    if (!text) return true;
    const catLabel = categories.find((c) => c.slug === p.category)?.label ?? "";
    return norm(`${p.title} ${catLabel}`).includes(text);
  });
}

export function sortProducts(items: Product[], ordem: string | undefined): Product[] {
  if (ordem === "nome-asc") return [...items].sort((a, b) => a.title.localeCompare(b.title, "pt"));
  if (ordem === "nome-desc") return [...items].sort((a, b) => b.title.localeCompare(a.title, "pt"));
  return items;
}

/** Mantém a assinatura antiga para quem pesquisa por texto e uma só categoria. */
export const searchProducts = (q: string, categoria: string): Product[] => filterProducts({ q, categoria });
