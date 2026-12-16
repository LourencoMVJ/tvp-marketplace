"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

interface FilterPopoverProps {
  label: string;
  options: FilterOption[];
  selected: string[];
  onToggle: (value: string) => void;
}

/** Botão em pílula que abre uma lista de opções com contagens (estilo marketplace). */
export function FilterPopover({ label, options, selected, onToggle }: FilterPopoverProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = selected.length > 0;
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[13px] font-semibold transition-colors ${
          active ? "border-[#292a28] bg-[#292a28] text-white" : "border-line bg-white text-[#292a28] hover:border-[#292a28]"
        }`}
      >
        {label}
        {active && <span className="grid size-5 place-items-center rounded-full bg-white text-[11px] text-[#292a28]">{selected.length}</span>}
        <ChevronDown aria-hidden className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-multiselectable
          aria-label={label}
          className="absolute left-0 top-12 z-30 w-64 rounded-2xl border border-line bg-white p-2 shadow-[0_16px_36px_rgba(35,32,27,0.16)]"
        >
          {options.map((o) => {
            const isOn = selected.includes(o.value);
            const isDisabled = o.count === 0 && !isOn;
            return (
              <li key={o.value} role="option" aria-selected={isOn}>
                <button
                  type="button"
                  disabled={isDisabled}
                  onClick={() => onToggle(o.value)}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[13px] hover:bg-[var(--surface-page)] disabled:opacity-40"
                >
                  <span className={`grid size-4 shrink-0 place-items-center rounded border ${isOn ? "border-[#292a28] bg-[#292a28] text-white" : "border-[#c9ccd0]"}`}>
                    {isOn && <Check aria-hidden className="size-3" />}
                  </span>
                  <span className="flex-1">{o.label}</span>
                  <span className="text-xs text-muted">{o.count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
