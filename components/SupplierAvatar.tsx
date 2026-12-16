import { Building2, Factory, Store, UserRound } from "lucide-react";

const ICONS = [UserRound, Store, Building2, Factory];

/** Avatar de perfil: um ícone por fornecedor (sem logótipos inventados). */
export function SupplierAvatar({ position, className = "" }: { position: number; className?: string }) {
  const Icon = ICONS[(position - 1) % ICONS.length];
  return (
    <span aria-hidden className={`grid shrink-0 place-items-center bg-gold text-graphite-deep ${className}`}>
      <Icon className="size-1/2" strokeWidth={1.75} />
    </span>
  );
}
