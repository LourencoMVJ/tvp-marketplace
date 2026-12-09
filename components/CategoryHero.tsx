import { Box, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/data/types";
import { ROUTES } from "@/lib/routes";

interface CategoryHeroProps {
  category: Category;
  /** id da secção de produtos para o CTA principal. */
  productsId?: string;
}

/** Hero editorial de categoria: texto e CTAs em HTML, imagem apenas decorativa. */
export function CategoryHero({ category, productsId = "produtos" }: CategoryHeroProps) {
  const hero = category.hero;
  if (!hero) return null;

  return (
    <section
      aria-labelledby="category-hero-title"
      className="hero-enter mx-auto max-w-[1440px] px-3 pt-3 lg:px-6"
    >
      <div className="relative isolate overflow-hidden rounded-[20px] bg-gradient-to-br from-hero-from to-hero-to lg:aspect-[2.05/1]">
        {/* Desktop: imagem como fundo à direita */}
        <Image
          src={hero.image}
          alt=""
          fill
          priority
          sizes="(min-width: 1440px) 1392px, 100vw"
          style={{ objectPosition: hero.objectPosition ?? "right center" }}
          className="-z-10 hidden object-cover lg:block"
        />
        <div className="relative px-5 py-8 sm:px-10 lg:flex lg:h-full lg:w-[42%] lg:flex-col lg:justify-center lg:px-12 lg:py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">{category.label}</p>
          <h1 id="category-hero-title" className="mt-2 text-3xl font-bold leading-tight text-graphite-deep sm:text-4xl xl:text-[44px]">
            {hero.title}
          </h1>
          <p className="mt-4 max-w-[480px] text-[15px] leading-relaxed text-ink sm:text-[16px]">{hero.subtitle}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={`#${productsId}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gold px-6 text-sm font-semibold text-graphite-deep hover:bg-gold-hover"
            >
              <ShoppingCart aria-hidden className="size-5" /> Ver produtos
            </a>
            <Link
              href={ROUTES.procurement}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-graphite/40 bg-white/60 px-6 text-sm font-semibold text-graphite-deep hover:bg-white"
            >
              <Box aria-hidden className="size-5" /> Solicitar procurement
            </Link>
          </div>
        </div>
        {/* Mobile/tablet: imagem abaixo do texto, sem sobreposição */}
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:hidden">
          <Image
            src={hero.image}
            alt=""
            fill
            sizes="100vw"
            style={{ objectPosition: "right 70%" }}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
