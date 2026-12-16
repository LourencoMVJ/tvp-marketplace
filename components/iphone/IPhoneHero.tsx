import { asset } from "@/lib/asset";
import Image from "next/image";

/** Imagem de hero com os iPhones já compostos; todo o texto é HTML, sobre o espaço livre à esquerda. */
export function IPhoneHero() {
  return (
    <section aria-labelledby="iphone-hero-title" className="mx-auto max-w-[1440px] px-4 lg:px-8">
      <div className="relative isolate flex flex-col overflow-hidden rounded-[20px] bg-[#e9dccd] lg:block lg:min-h-[480px]">
        {/* A imagem cobre o cartão; o enquadramento vertical (40%) mantém os três telemóveis inteiros. */}
        <div className="relative order-2 aspect-[1672/941] w-full lg:absolute lg:inset-0 lg:aspect-auto">
          <Image
            src={asset("/images/marketplace/iphones/hero-iphones.png")}
            alt=""
            fill
            priority
            sizes="1440px"
            className="object-cover object-[center_40%]"
          />
        </div>
        <div className="relative z-10 order-1 max-w-[560px] px-6 py-10 sm:px-12 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:flex-col lg:justify-center lg:px-16 lg:py-0">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8a6d3b]">A COLECÇÃO APPLE</p>
          <h1 id="iphone-hero-title" className="mt-3 text-4xl font-bold leading-tight text-[#292D33] lg:text-5xl">
            Descubra o iPhone.
          </h1>
          <p className="mt-4 text-[16px] text-[#3b3f46]">
            Explore a nossa selecção de iPhones, descubra diferentes gerações e encontre o equipamento ideal para as suas necessidades.
          </p>
        </div>
      </div>
    </section>
  );
}
