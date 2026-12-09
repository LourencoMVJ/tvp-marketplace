import Image from "next/image";
import type { Category } from "@/data/types";

interface CategoryHeroProps {
  category: Category;
}

/**
 * Hero de categoria com a mesma composição e tamanho do card principal da home:
 * imagem a toda a largura como fundo, gradiente graphite à esquerda, título e subtítulo em HTML.
 */
export function CategoryHero({ category }: CategoryHeroProps) {
  const hero = category.hero;
  if (!hero) return null;

  return (
    <section
      aria-labelledby="category-hero-title"
      className="hero-enter mx-auto max-w-[1440px] px-3 pt-3 lg:px-6"
    >
      <div className="relative isolate overflow-hidden rounded-xl bg-graphite-deep">
        <Image
          src={hero.image}
          alt=""
          fill
          priority
          sizes="(min-width: 1440px) 1392px, 100vw"
          style={{ objectPosition: hero.objectPosition ?? "right center" }}
          className="-z-20 object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-graphite-deep/90 via-graphite-deep/60 to-transparent" />
        <div className="px-5 py-10 sm:px-10 lg:py-14 xl:px-14">
          <div className="max-w-[640px]">
            <h1 id="category-hero-title" className="text-4xl font-bold leading-tight text-white sm:text-5xl">
              {hero.title}
            </h1>
            <p className="mt-4 max-w-[520px] text-[16px] text-white/85">{hero.subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
