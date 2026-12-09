export type CategorySlug =
  | "industria" | "electronicos" | "construcao" | "vestuario" | "automovel"
  | "mobiliario" | "embalagens" | "agricola" | "outros";

/** Hero editorial de uma categoria. A imagem é só fundo: todo o texto é HTML. */
export interface CategoryHeroData {
  image: string;
  title: string;
  subtitle: string;
  /** object-position no desktop (a composição de produtos está sempre à direita). */
  objectPosition?: string;
}

export interface Category {
  slug: CategorySlug;
  label: string;
  navLabel: string;
  image?: string;
  /** Só definir quando existir hero individual aprovada. */
  hero?: CategoryHeroData;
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
