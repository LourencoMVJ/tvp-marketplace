import { categoryHeroes } from "./category-heroes";
import type { Category } from "./types";

import { asset } from "@/lib/asset";
const img = (f: string) => asset(`/images/marketplace/${f}`);

const base: Category[] = [
  { slug: "iphones", label: "iPhones", navLabel: "iPhones", href: "/iphones" },
  { slug: "industria", label: "Equipamentos industriais", navLabel: "Máquinas e Equipamentos", image: img("categoria-industria.webp") },
  { slug: "electronicos", label: "Electrónicos e acessórios", navLabel: "Electrónicos", image: img("categorias/electronicos.webp") },
  { slug: "construcao", label: "Materiais de construção", navLabel: "Construção", image: img("categoria-construcao.webp") },
  { slug: "vestuario", label: "Vestuário e calçado", navLabel: "Vestuário e Calçado", image: img("categorias/vestuario-v4.webp") },
  { slug: "automovel", label: "Peças automóveis", navLabel: "Peças Automóveis", image: img("categorias/automovel.webp") },
  { slug: "mobiliario", label: "Mobiliário e decoração", navLabel: "Mobiliário", image: img("categorias/mobiliario.webp") },
  { slug: "embalagens", label: "Embalagens e promocionais", navLabel: "Embalagens", image: img("categorias/embalagens.webp") },
  { slug: "agricola", label: "Equipamento agrícola", navLabel: "Agrícola", image: img("categorias/agricola.webp") },
];

export const categories: Category[] = base.map((c) => ({ ...c, hero: categoryHeroes[c.slug] }));
