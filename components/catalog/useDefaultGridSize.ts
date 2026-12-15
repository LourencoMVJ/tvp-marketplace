"use client";

import { useSyncExternalStore } from "react";

export type GridSize = "pequena" | "media" | "grande";

/** A partir desta largura de janela (monitor grande) o catálogo abre com cards pequenos. */
const LARGE_MONITOR_QUERY = "(min-width: 1920px)";

const subscribe = (notify: () => void) => {
  const mq = window.matchMedia(LARGE_MONITOR_QUERY);
  mq.addEventListener("change", notify);
  return () => mq.removeEventListener("change", notify);
};

/** Tamanho de grelha por omissão: M no portátil, P em monitor grande. Um `tamanho` no URL tem prioridade. */
export function useDefaultGridSize(): GridSize {
  const isLargeMonitor = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(LARGE_MONITOR_QUERY).matches,
    () => false,
  );
  return isLargeMonitor ? "pequena" : "media";
}
