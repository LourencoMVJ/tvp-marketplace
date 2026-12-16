import type { CategoryHeroData, CategorySlug } from "./types";

import { asset } from "@/lib/asset";
const img = (f: string) => asset(`/images/marketplace/heroes/${f}`);

/**
 * Heroes individuais aprovadas (ver docs/collaboration/CATEGORY_HERO_IMAGE_GUIDE.md).
 * Sem hero: automovel, agricola, embalagens (pendentes).
 */
export const categoryHeroes: Partial<Record<CategorySlug, CategoryHeroData>> = {
  electronicos: {
    image: img("hero-electronicos.png"),
    width: 1672,
    height: 941,
    title: "Tecnologia para todas as possibilidades.",
    subtitle: "Explore computadores, dispositivos e acessórios com aquisição e importação assistidas.",
  },
  industria: {
    image: img("hero-industria.png"),
    width: 1774,
    height: 887,
    title: "Soluções industriais para operações exigentes.",
    subtitle: "Encontre máquinas, equipamentos e componentes com apoio especializado na procura e aquisição.",
  },
  construcao: {
    image: img("hero-construcao.png"),
    width: 1774,
    height: 887,
    title: "Materiais para construir com confiança.",
    subtitle: "Procure materiais e ferramentas para projectos de diferentes dimensões.",
  },
  mobiliario: {
    image: img("hero-mobiliario.png"),
    width: 1774,
    height: 887,
    title: "Mobiliário para espaços que evoluem.",
    subtitle: "Soluções para escritórios e ambientes profissionais, disponíveis por encomenda.",
  },
  vestuario: {
    image: img("hero-vestuario.png"),
    width: 1774,
    height: 887,
    title: "Moda e acessórios para todos os estilos.",
    subtitle: "Explore vestuário, calçado e acessórios com aquisição e importação assistidas.",
  },
};
