import { iphones } from "@/data/iphones";
import { IPhoneProductCard } from "./IPhoneProductCard";

export function FeaturedIPhones() {
  const featured = iphones.filter((p) => p.featured);
  if (featured.length === 0) return null;
  return (
    <section aria-labelledby="featured-ip-title" className="mx-auto max-w-[1440px] px-4 pt-10 lg:px-8">
      <h2 id="featured-ip-title" className="text-xl font-bold text-graphite-deep">iPhones em destaque</h2>
      <p className="mt-1 text-sm text-muted">Explore os modelos em destaque.</p>
      <ul className="-mx-4 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 lg:mx-0 lg:px-0 [scrollbar-width:none]">
        {featured.map((p) => (
          <li key={p.id} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[calc(25%-9px)]">
            <IPhoneProductCard product={p} featured />
          </li>
        ))}
      </ul>
    </section>
  );
}
