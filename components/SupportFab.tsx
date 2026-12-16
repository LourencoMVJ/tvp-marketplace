"use client";

import { Headset } from "lucide-react";
import Link from "next/link";
import { useT } from "./PreferencesProvider";
import { ROUTES } from "@/lib/routes";

/** Botão de acção flutuante de apoio: só o ícone em repouso; o texto abre ao passar o rato ou focar. */
export function SupportFab() {
  const t = useT();
  return (
    <Link
      href={ROUTES.support}
      aria-label={t("Apoio e Contactos")}
      className="group fixed bottom-24 right-5 z-50 flex h-14 items-center gap-0 overflow-hidden rounded-full bg-[#292a28] px-4 text-white shadow-[0_12px_28px_rgba(0,0,0,0.3)] transition-all duration-200 hover:gap-2 hover:brightness-125 focus-visible:gap-2 lg:bottom-6 lg:right-6"
    >
      <Headset aria-hidden className="size-6 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-200 group-hover:max-w-[200px] group-hover:opacity-100 group-focus-visible:max-w-[200px] group-focus-visible:opacity-100">
        {t("Apoio e Contactos")}
      </span>
    </Link>
  );
}
