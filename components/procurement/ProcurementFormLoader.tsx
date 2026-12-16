"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import { ProcurementForm } from "./ProcurementForm";

function FormWithProduct() {
  const produto = useSearchParams().get("produto");
  const initialProduct = products.find((p) => p.id === produto)?.title ?? "";
  // key: se o produto da URL mudar, o formulário reinicia com o novo valor.
  return <ProcurementForm key={initialProduct} initialProduct={initialProduct} />;
}

/** Lê ?produto= no cliente, para a página poder ser estática. */
export function ProcurementFormLoader() {
  return (
    <Suspense fallback={null}>
      <FormWithProduct />
    </Suspense>
  );
}
