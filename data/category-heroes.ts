import type { CategoryHeroData, CategorySlug } from "./types";

const img = (f: string) => `/images/marketplace/heroes/${f}`;

/**
 * Heroes individuais aprovadas (ver docs/collaboration/CATEGORY_HERO_IMAGE_GUIDE.md).
 * Sem hero: automovel, agricola, embalagens (pendentes) e outros (enquadramento por validar;
 * o ficheiro hero-outros.png existe mas NÃO está activado).
 */
export const categoryHeroes: Partial<Record<CategorySlug, CategoryHeroData>> = {
  electronicos: {
    image: img("hero-electronicos.png"),
    title: "Tecnologia para todas as possibilidades.",
    subtitle: "Explore computadores, dispositivos e acessórios com aquisição e importação assistidas.",
    objectPosition: "right 65%",
  },
  industria: {
    image: img("hero-industria.png"),
    title: "Soluções industriais para operações exigentes.",
    subtitle: "Encontre máquinas, equipamentos e componentes com apoio especializado na procura e aquisição.",
    objectPosition: "right 65%",
  },
  construcao: {
    image: img("hero-construcao.png"),
    title: "Materiais para construir com confiança.",
    subtitle: "Procure materiais e ferramentas para projectos de diferentes dimensões.",
    objectPosition: "right 65%",
  },
  mobiliario: {
    image: img("hero-mobiliario.png"),
    title: "Mobiliário para espaços que evoluem.",
    subtitle: "Soluções para escritórios e ambientes profissionais, disponíveis por encomenda.",
    objectPosition: "right 65%",
  },
  vestuario: {
    image: img("hero-vestuario.png"),
    title: "Moda e acessórios para todos os estilos.",
    subtitle: "Explore vestuário, calçado e acessórios com aquisição e importação assistidas.",
    objectPosition: "right 65%",
  },
};
