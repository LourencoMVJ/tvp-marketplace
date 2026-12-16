"use client";

import { Languages, Moon, Sun } from "lucide-react";
import { usePreferences } from "./PreferencesProvider";

const btn = "inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-xs font-semibold text-ink transition-colors hover:border-gold";

/** Botões de tema (claro/escuro) e idioma (PT/EN) do cabeçalho. */
export function PreferenceToggles() {
  const { locale, setLocale, theme, setTheme, t } = usePreferences();
  const isDark = theme === "dark";
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => setLocale(locale === "pt" ? "en" : "pt")}
        aria-label={`${t("Idioma")}: ${locale === "pt" ? "English" : "Português"}`}
        title={t("Idioma")}
        className={btn}
      >
        <Languages aria-hidden className="size-4" />
        {locale === "pt" ? "PT" : "EN"}
      </button>
      <button
        type="button"
        onClick={() => setTheme(isDark ? "light" : "dark")}
        aria-label={isDark ? t("Tema claro") : t("Tema escuro")}
        title={isDark ? t("Tema claro") : t("Tema escuro")}
        aria-pressed={isDark}
        className={`${btn} w-9 justify-center px-0`}
      >
        {isDark ? <Sun aria-hidden className="size-4" /> : <Moon aria-hidden className="size-4" />}
      </button>
    </div>
  );
}
