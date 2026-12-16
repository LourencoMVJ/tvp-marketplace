import { asset } from "@/lib/asset";
import Image from "next/image";

export function MarketplaceHero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-[1440px] px-3 pt-3 lg:px-6">
      <div className="relative isolate overflow-hidden rounded-xl bg-graphite-deep">
        <Image
          src={asset("/images/marketplace/hero-marketplace.webp")}
          alt=""
          fill
          priority
          sizes="(min-width: 1440px) 1440px, 100vw"
          className="-z-20 object-cover object-right"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-graphite-deep/95 via-graphite-deep/70 to-transparent" />
        <div className="px-5 py-10 sm:px-10 lg:py-14 xl:px-14">
          <div className="max-w-[640px]">
            <h1 id="hero-title" className="text-4xl font-bold leading-tight text-white on-image-text sm:text-5xl">
              The Vision Marketplace
            </h1>
            <p className="mt-4 max-w-[520px] text-[16px] text-white/85 on-image-text">
              Encontre produtos, solicite cotações e conte com a nossa equipa para a aquisição e importação.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
