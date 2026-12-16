export type CategorySlug =
  | "industria" | "electronicos" | "construcao" | "vestuario" | "automovel"
  | "mobiliario" | "embalagens" | "agricola" | "iphones";

/** Hero editorial de uma categoria. A imagem é só fundo: todo o texto é HTML. */
export interface CategoryHeroData {
  image: string;
  /** Dimensões reais do ficheiro (para a caixa da imagem acompanhar o desenho). */
  width: number;
  height: number;
  title: string;
  subtitle: string;
}

export interface Category {
  slug: CategorySlug;
  label: string;
  navLabel: string;
  image?: string;
  /** Destino próprio quando a categoria tem página dedicada (ex.: /iphones). */
  href?: string;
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
  /** Etiqueta de promoção. Sem percentagens nem preços: condições confirmadas pela equipa. */
  promo?: string;
}
