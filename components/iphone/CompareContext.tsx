"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export const MAX_COMPARE = 3;

interface CompareState {
  ids: string[];
  isFull: boolean;
  has: (id: string) => boolean;
  toggle: (id: string) => void;
  remove: (id: string) => void;
}

const CompareContext = createContext<CompareState | null>(null);

/** Estado partilhado entre os cards do catálogo e o comparador (até 3 modelos). */
export function CompareProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  const value = useMemo<CompareState>(
    () => ({
      ids,
      isFull: ids.length >= MAX_COMPARE,
      has: (id) => ids.includes(id),
      toggle: (id) =>
        setIds((current) => {
          if (current.includes(id)) return current.filter((i) => i !== id);
          return current.length >= MAX_COMPARE ? current : [...current, id];
        }),
      remove: (id) => setIds((current) => current.filter((i) => i !== id)),
    }),
    [ids],
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare(): CompareState {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare deve ser usado dentro de CompareProvider");
  return ctx;
}
