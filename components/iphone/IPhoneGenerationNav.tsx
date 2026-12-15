import Link from "next/link";
import { GENERATIONS, GENERATION_NOTES } from "@/data/iphones";

export function IPhoneGenerationNav() {
  return (
    <section aria-labelledby="gen-title" className="mx-auto max-w-[1440px] px-4 pt-10 lg:px-8">
      <h2 id="gen-title" className="text-xl font-bold text-graphite-deep">Explore por geração</h2>
      <p className="mt-1 text-sm text-muted">Encontre rapidamente a geração de iPhone que procura.</p>
      <ul className="mt-5 flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible [scrollbar-width:none]">
        {GENERATIONS.map((g) => {
          return (
            <li key={g} className="w-[200px] shrink-0 lg:w-auto">
              <Link
                href={`/iphones?geracao=${encodeURIComponent(g)}#iphone-catalog`}
                className="block rounded-2xl border border-[#DCE2EA] bg-white p-5 transition-[transform,border-color] duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#2563B8] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="block text-lg font-semibold text-graphite-deep">{g}</span>
                <span className="mt-1 block text-xs text-muted">{GENERATION_NOTES[g]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
