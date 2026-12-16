"use client";

import { useT } from "./PreferencesProvider";

/** Traduz um texto fixo dentro de componentes de servidor: <T>Ver produtos</T>. */
export function T({ children }: { children: string }) {
  return <>{useT()(children)}</>;
}
