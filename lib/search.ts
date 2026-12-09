import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { Product } from "@/data/types";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function searchProducts(q: string, categoria: string): Product[] {
  const query = norm(q.trim());
  return products.filter((p) => {
    if (categoria && p.category !== categoria) return false;
    if (!query) return true;
    const catLabel = categories.find((c) => c.slug === p.category)?.label ?? "";
    return norm(`${p.title} ${catLabel}`).includes(query);
  });
}
