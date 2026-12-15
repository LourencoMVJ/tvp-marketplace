"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { LOCALE_COOKIE, THEME_COOKIE, translate, type Locale, type Theme } from "@/lib/i18n";

interface Preferences {
  locale: Locale;
  theme: Theme;
  setLocale: (l: Locale) => void;
  setTheme: (t: Theme) => void;
  t: (text: string, vars?: Record<string, string | number>) => string;
}

const Ctx = createContext<Preferences | null>(null);

const saveCookie = (name: string, value: string) => {
  document.cookie = `${name}=${value}; path=/; max-age=31536000; samesite=lax`;
};

/** Tema e idioma: iniciam com o cookie lido no servidor (sem flash) e guardam a escolha em cookie. */
export function PreferencesProvider({ initialLocale, initialTheme, children }: { initialLocale: Locale; initialTheme: Theme; children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [theme, setThemeState] = useState<Theme>(initialTheme);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    saveCookie(LOCALE_COOKIE, l);
    document.documentElement.lang = l === "en" ? "en" : "pt-MZ";
  }, []);
  const setTheme = useCallback((th: Theme) => {
    setThemeState(th);
    saveCookie(THEME_COOKIE, th);
    document.documentElement.dataset.theme = th;
  }, []);
  const t = useCallback((text: string, vars?: Record<string, string | number>) => translate(locale, text, vars), [locale]);

  const value = useMemo(() => ({ locale, theme, setLocale, setTheme, t }), [locale, theme, setLocale, setTheme, t]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePreferences(): Preferences {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePreferences fora do PreferencesProvider");
  return v;
}

export const useT = () => usePreferences().t;
