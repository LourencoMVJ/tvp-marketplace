import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface SectionHeadingProps {
  id: string;
  title: string;
  linkLabel?: string;
  href?: string;
}

export function SectionHeading({ id, title, linkLabel, href }: SectionHeadingProps) {
  return (
    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
      <div>
        <h2 id={id} className="text-xl font-bold text-graphite-deep">{title}</h2>
        <div aria-hidden className="mt-1 h-0.5 w-9 bg-gold" />
      </div>
      {linkLabel && href && (
        <Link href={href} className="flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-gold-hover hover:underline">
          {linkLabel} <ArrowRight aria-hidden className="size-4" />
        </Link>
      )}
    </div>
  );
}
