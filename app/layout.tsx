import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SupportFab } from "@/components/SupportFab";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import { LOCALE_COOKIE, THEME_COOKIE } from "@/lib/i18n";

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

/** Corre antes da pintura: aplica o tema e o idioma guardados em cookie, sem depender do servidor (site estático). */
const PREFS_SCRIPT = `(function(){var d=document.documentElement,c=document.cookie;
var m=function(n){var r=c.match(new RegExp("(?:^|; )"+n+"=([^;]*)"));return r&&r[1]};
if(m("${THEME_COOKIE}")==="dark")d.dataset.theme="dark";
if(m("${LOCALE_COOKIE}")==="en")d.lang="en";
if(/Mac|iPhone|iPad/.test(navigator.userAgent))d.dataset.os="mac"})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-MZ" className={jakarta.variable} data-surface="gallery" data-theme="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: PREFS_SCRIPT,
          }}
        />
      </head>
      <body className="antialiased">
        <PreferencesProvider>{children}
          <SupportFab />
        </PreferencesProvider>
      </body>
    </html>
  );
}
