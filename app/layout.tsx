import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-MZ" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if(/Mac|iPhone|iPad/.test(navigator.userAgent))document.documentElement.dataset.os="mac"`,
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
