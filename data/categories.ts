import { categoryHeroes } from "./category-heroes";
import type { Category } from "./types";

const img = (f: string) => `/images/marketplace/${f}`;

const base: Category[] = [
  { slug: "iphones", label: "iPhones", navLabel: "iPhones", href: "/iphones" },
  { slug: "industria", label: "Equipamentos industriais", navLabel: "Máquinas e Equipamentos", image: img("categoria-industria.webp") },
  { slug: "electronicos", label: "Electrónicos e acessórios", navLabel: "Electrónicos", image: img("categoria-electronicos.webp") },
  { slug: "construcao", label: "Materiais de construção", navLabel: "Construção", image: img("categoria-construcao.webp") },
  { slug: "vestuario", label: "Vestuário e calçado", navLabel: "Vestuário e Calçado", image: img("categoria-vestuario.webp") },
  { slug: "automovel", label: "Peças automóveis", navLabel: "Peças Automóveis", image: img("categoria-automovel.webp") },
  { slug: "mobiliario", label: "Mobiliário e decoração", navLabel: "Mobiliário", image: img("categoria-mobiliario.webp") },
  { slug: "embalagens", label: "Embalagens e promocionais", navLabel: "Embalagens", image: img("categoria-embalagens.webp") },
  { slug: "agricola", label: "Equipamento agrícola", navLabel: "Agrícola", image: img("categoria-agricola.webp") },
];

export const categories: Category[] = base.map((c) => ({ ...c, hero: categoryHeroes[c.slug] }));
