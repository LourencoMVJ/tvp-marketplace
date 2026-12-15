import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SupportFab } from "@/components/SupportFab";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import { LOCALE_COOKIE, THEME_COOKIE, type Locale, type Theme } from "@/lib/i18n";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Marketplace | THE VISION PROCUREMENT",
  description:
    "Encontre produtos, solicite cotações e conte com a nossa equipa para a aquisição e importação da China para Moçambique.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const store = await cookies();
  const locale: Locale = store.get(LOCALE_COOKIE)?.value === "en" ? "en" : "pt";
  const theme: Theme = store.get(THEME_COOKIE)?.value === "dark" ? "dark" : "light";
  return (
    <html lang={locale === "en" ? "en" : "pt-MZ"} className={jakarta.variable} data-surface="gallery" data-theme={theme} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if(/Mac|iPhone|iPad/.test(navigator.userAgent))document.documentElement.dataset.os="mac"`,
          }}
        />
      </head>
      <body className="antialiased">
        <PreferencesProvider initialLocale={locale} initialTheme={theme}>{children}
          <SupportFab />
        </PreferencesProvider>
      </body>
    </html>
  );
}
