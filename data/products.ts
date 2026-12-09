import type { Product } from "./types";

const img = (f: string) => `/images/marketplace/${f}`;

/** Fixtures de demonstração: nenhum preço é final nem confirmado. */
export const products: Product[] = [
  { id: "portatil-15", title: 'Portátil profissional 15,6"', category: "electronicos", image: img("produto-portatil.webp"), mode: "Por encomenda", priceNote: "Preço mediante confirmação", finalPriceConfirmed: false, cta: "Ver produto" },
  { id: "gerador-250", title: "Gerador industrial 250 kVA", category: "industria", image: img("produto-gerador.webp"), mode: "Sob cotação", priceNote: "Configuração e preço sob consulta", finalPriceConfirmed: false, cta: "Solicitar cotação" },
  { id: "cnc", title: "Máquina CNC de precisão", category: "industria", image: img("produto-cnc.webp"), mode: "Sob cotação", priceNote: "Várias configurações disponíveis", finalPriceConfirmed: false, cta: "Solicitar cotação" },
  { id: "cadeira", title: "Cadeira ergonómica executiva", category: "mobiliario", image: img("produto-cadeira.webp"), mode: "Por encomenda", priceNote: "Preço mediante confirmação", finalPriceConfirmed: false, cta: "Ver produto" },
  { id: "painel-solar", title: "Painel solar 550 W", category: "construcao", image: img("produto-painel-solar.webp"), mode: "Por encomenda", priceNote: "Preço mediante confirmação", finalPriceConfirmed: false, cta: "Ver produto" },
  { id: "contentor", title: "Contentor habitacional 20 ft", category: "construcao", image: img("produto-contentor.webp"), mode: "Sob cotação", priceNote: "Personalização sob consulta", finalPriceConfirmed: false, cta: "Solicitar cotação" },
];
