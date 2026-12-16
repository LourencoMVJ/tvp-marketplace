/**
 * Catálogo de iPhones (modelo B: importação mediante encomenda).
 * Só entram dados verificáveis: gerações, modelos, capacidades de armazenamento e ecrã/processador
 * públicos. Preço, estado, cor, fornecedor, bateria e câmara ficam por preencher (campos opcionais
 * não aparecem na interface). Nenhum stock local é assumido.
 */
export const GENERATIONS = ["iPhone 17", "iPhone 16", "iPhone 15", "iPhone 14", "Gerações anteriores"] as const;
export type Generation = (typeof GENERATIONS)[number];

export interface IPhoneProduct {
  id: string;
  name: string;
  generation: Generation;
  /** Só quando confirmado; sem dados, o campo não aparece. */
  storages?: string[];
  display?: string;
  chip?: string;
  featured?: boolean;
  /** Fotografia real do produto. Sem ficheiro, o cartão mostra o fallback. */
  image?: string;
  condition?: "Novo" | "Recondicionado" | "Usado";
  /** Só quando preço e condições estiverem confirmados. */
  price?: number;
}

export const GENERATION_NOTES: Record<Generation, string> = {
  "iPhone 17": "Geração mais recente",
  "iPhone 16": "Desempenho e inovação",
  "iPhone 15": "Experiência moderna",
  "iPhone 14": "Desempenho comprovado",
  "Gerações anteriores": "Explore modelos anteriores",
};

/** Todos os modelos de iPhone, do mais recente até ao iPhone 8. */
export const iphones: IPhoneProduct[] = [
  { id: "iphone-17-pro-max", name: "iPhone 17 Pro Max", generation: "iPhone 17" },
  { id: "iphone-17-pro", name: "iPhone 17 Pro", generation: "iPhone 17", storages: ["256 GB", "512 GB", "1 TB"], display: '6,3"', chip: "A19 Pro", featured: true },
  { id: "iphone-air", name: "iPhone Air", generation: "iPhone 17" },
  { id: "iphone-17", name: "iPhone 17", generation: "iPhone 17", storages: ["256 GB", "512 GB"], display: '6,3"', chip: "A19", featured: true },
  { id: "iphone-16-pro-max", name: "iPhone 16 Pro Max", generation: "iPhone 16" },
  { id: "iphone-16-pro", name: "iPhone 16 Pro", generation: "iPhone 16", storages: ["128 GB", "256 GB", "512 GB", "1 TB"], display: '6,3"', chip: "A18 Pro", featured: true },
  { id: "iphone-16-plus", name: "iPhone 16 Plus", generation: "iPhone 16" },
  { id: "iphone-16", name: "iPhone 16", generation: "iPhone 16", storages: ["128 GB", "256 GB", "512 GB"], display: '6,1"', chip: "A18", featured: true },
  { id: "iphone-16e", name: "iPhone 16e", generation: "iPhone 16" },
  { id: "iphone-15-pro-max", name: "iPhone 15 Pro Max", generation: "iPhone 15" },
  { id: "iphone-15-pro", name: "iPhone 15 Pro", generation: "iPhone 15" },
  { id: "iphone-15-plus", name: "iPhone 15 Plus", generation: "iPhone 15" },
  { id: "iphone-15", name: "iPhone 15", generation: "iPhone 15", storages: ["128 GB", "256 GB", "512 GB"], display: '6,1"', chip: "A16 Bionic" },
  { id: "iphone-14-pro-max", name: "iPhone 14 Pro Max", generation: "iPhone 14" },
  { id: "iphone-14-pro", name: "iPhone 14 Pro", generation: "iPhone 14" },
  { id: "iphone-14-plus", name: "iPhone 14 Plus", generation: "iPhone 14" },
  { id: "iphone-14", name: "iPhone 14", generation: "iPhone 14", storages: ["128 GB", "256 GB", "512 GB"], display: '6,1"', chip: "A15 Bionic" },
  { id: "iphone-se-3-geracao", name: "iPhone SE (3.ª geração)", generation: "Gerações anteriores" },
  { id: "iphone-13-pro-max", name: "iPhone 13 Pro Max", generation: "Gerações anteriores" },
  { id: "iphone-13-pro", name: "iPhone 13 Pro", generation: "Gerações anteriores" },
  { id: "iphone-13", name: "iPhone 13", generation: "Gerações anteriores" },
  { id: "iphone-13-mini", name: "iPhone 13 mini", generation: "Gerações anteriores" },
  { id: "iphone-12-pro-max", name: "iPhone 12 Pro Max", generation: "Gerações anteriores" },
  { id: "iphone-12-pro", name: "iPhone 12 Pro", generation: "Gerações anteriores" },
  { id: "iphone-12", name: "iPhone 12", generation: "Gerações anteriores" },
  { id: "iphone-12-mini", name: "iPhone 12 mini", generation: "Gerações anteriores" },
  { id: "iphone-se-2-geracao", name: "iPhone SE (2.ª geração)", generation: "Gerações anteriores" },
  { id: "iphone-11-pro-max", name: "iPhone 11 Pro Max", generation: "Gerações anteriores" },
  { id: "iphone-11-pro", name: "iPhone 11 Pro", generation: "Gerações anteriores" },
  { id: "iphone-11", name: "iPhone 11", generation: "Gerações anteriores" },
  { id: "iphone-xs-max", name: "iPhone XS Max", generation: "Gerações anteriores" },
  { id: "iphone-xs", name: "iPhone XS", generation: "Gerações anteriores" },
  { id: "iphone-xr", name: "iPhone XR", generation: "Gerações anteriores" },
  { id: "iphone-x", name: "iPhone X", generation: "Gerações anteriores" },
  { id: "iphone-8-plus", name: "iPhone 8 Plus", generation: "Gerações anteriores" },
  { id: "iphone-8", name: "iPhone 8", generation: "Gerações anteriores" },
];
