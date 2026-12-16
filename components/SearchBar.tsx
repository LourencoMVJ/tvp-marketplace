"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { catalogHref } from "@/lib/routes";
import { useT } from "./PreferencesProvider";

interface SearchBarProps {
  placeholder: string;
  buttonLabel?: string;
  initial?: string;
  className?: string;
  variant?: "box" | "pill";
}

export function SearchBar({ placeholder, buttonLabel, initial = "", className = "", variant = "box" }: SearchBarProps) {
  const t = useT();
  const router = useRouter();
  const [value, setValue] = useState(initial);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    router.push(catalogHref({ q: value.trim() }));
  };

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className={`flex items-center gap-2 border border-line bg-white ${
        variant === "pill" ? "rounded-full px-3 shadow-sm" : "rounded-xl p-1.5"
      } ${className}`}
    >
      <Search aria-hidden className="ml-2 size-5 shrink-0 text-ink" />
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={t(placeholder)}
        aria-label={t("Pesquisar produtos")}
        className={`h-10 min-w-0 flex-1 bg-transparent px-1 text-sm text-ink outline-none placeholder:text-muted`}
      />
      {buttonLabel ? (
        <button type="submit" className="h-10 shrink-0 rounded-lg bg-gold px-5 text-sm font-semibold text-graphite-deep transition-colors hover:bg-gold-hover">
          {buttonLabel}
        </button>
      ) : (
        <button type="submit" className="sr-only">{t("Pesquisar")}</button>
      )}
    </form>
  );
}
