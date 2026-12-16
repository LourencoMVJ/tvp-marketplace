import { categories } from "./categories";
import { products } from "./products";
import type { Category, Product } from "./types";

/**
 * Fornecedores demonstrativos, um por categoria com produtos. O protocolo proíbe inventar
 * fornecedores: nome, localização e historial ficam por confirmar até haver dados reais.
 */
export interface Supplier {
  slug: string;
  name: string;
  position: number;
  category: Category;
  products: Product[];
}

export const suppliers: Supplier[] = categories
  .map((category) => ({ category, products: products.filter((p) => p.category === category.slug) }))
  .filter((s) => s.products.length > 0)
  .map(({ category, products: items }, index) => ({
    slug: `fornecedor-demonstrativo-${index + 1}`,
    name: `Fornecedor demonstrativo ${index + 1}`,
    position: index + 1,
    category,
    products: items,
  }));

export const getSupplier = (slug: string): Supplier | undefined => suppliers.find((s) => s.slug === slug);
