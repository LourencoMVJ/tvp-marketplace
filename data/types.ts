export type CategorySlug =
  | "industria" | "electronicos" | "construcao" | "vestuario" | "automovel"
  | "mobiliario" | "embalagens" | "agricola" | "outros";

export interface Category {
  slug: CategorySlug;
  label: string;
  navLabel: string;
  image?: string;
}

export type OrderMode = "Por encomenda" | "Sob cotação";

export interface Product {
  id: string;
  title: string;
  category: CategorySlug;
  image: string;
  mode: OrderMode;
  priceNote: string;
  /** Só `true` quando preço total e condições logísticas estiverem confirmados pela equipa. */
  finalPriceConfirmed: boolean;
  cta: "Ver produto" | "Solicitar cotação";
}
