"use client";

import { Check, ImagePlus, X } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useT } from "@/components/PreferencesProvider";

type RequestType = "cotacao" | "personalizada";
interface Values {
  tipo: RequestType;
  produto: string;
  quantidade: string;
  prazo: string;
  detalhes: string;
  destino: string;
  nome: string;
  empresa: string;
  email: string;
  telefone: string;
  consentimento: boolean;
}
type Errors = Partial<Record<keyof Values, string>>;

const TIMEFRAMES = ["Urgente (o mais rápido possível)", "Até 2 meses", "Flexível"] as const;
const MAX_IMAGES = 5;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const field = "mt-1.5 h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-[#292a28]";
const label = "block text-xs font-semibold text-graphite-deep";

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.produto.trim()) e.produto = "Este campo é obrigatório.";
  if (!(Number(v.quantidade) > 0)) e.quantidade = "Indique uma quantidade maior que zero.";
  if (!v.destino) e.destino = "Este campo é obrigatório.";
  if (!v.nome.trim()) e.nome = "Este campo é obrigatório.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Indique um email válido.";
  if (!v.telefone.trim()) e.telefone = "Este campo é obrigatório.";
  if (!v.consentimento) e.consentimento = "Precisamos do seu consentimento para o contactar.";
  return e;
}

/** Cidades de destino de demonstração; a lista final é definida com a equipa. */
const CITIES = ["Maputo", "Matola", "Beira", "Nampula", "Quelimane", "Tete", "Pemba", "Xai-Xai", "Inhambane", "Outra"];

export function ProcurementForm({ initialProduct = "" }: { initialProduct?: string }) {
  const t = useT();
  const [values, setValues] = useState<Values>({
    tipo: initialProduct ? "cotacao" : "cotacao",
    produto: initialProduct,
    quantidade: "1",
    prazo: TIMEFRAMES[2],
    detalhes: "",
    destino: "",
    nome: "",
    empresa: "",
    email: "",
    telefone: "",
    consentimento: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const [images, setImages] = useState<Array<{ id: string; file: File; url: string }>>([]);
  const [imageError, setImageError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const imagesRef = useRef(images);
  imagesRef.current = images;

  // Liberta os URLs de pré-visualização ao sair da página.
  useEffect(() => () => imagesRef.current.forEach((i) => URL.revokeObjectURL(i.url)), []);

  const addImages = (ev: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(ev.target.files ?? []);
    ev.target.value = "";
    let message = "";
    const accepted: typeof images = [];
    for (const file of picked) {
      if (images.length + accepted.length >= MAX_IMAGES) { message = "Pode anexar até 5 imagens."; break; }
      if (!file.type.startsWith("image/")) { message = "Só são aceites ficheiros de imagem."; continue; }
      if (file.size > MAX_IMAGE_BYTES) { message = "Cada imagem pode ter no máximo 5 MB."; continue; }
      accepted.push({ id: `${file.name}-${file.size}-${file.lastModified}`, file, url: URL.createObjectURL(file) });
    }
    setImageError(message);
    if (accepted.length) setImages((prev) => [...prev, ...accepted]);
  };
  const removeImage = (id: string) => {
    setImages((prev) => {
      prev.filter((i) => i.id === id).forEach((i) => URL.revokeObjectURL(i.url));
      return prev.filter((i) => i.id !== id);
    });
    setImageError("");
  };

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) setDone(true);
  };

  const err = (key: keyof Values) =>
    errors[key] ? (
      <p id={`${key}-erro`} role="alert" className="mt-1 text-xs text-[#b3261e]">{t(errors[key] as string)}</p>
    ) : null;
  const aria = (key: keyof Values) => ({ "aria-invalid": Boolean(errors[key]) || undefined, "aria-describedby": errors[key] ? `${key}-erro` : undefined });

  if (done) {
    const rows: Array<[string, string]> = [
      [t("Tipo de pedido"), t(values.tipo === "cotacao" ? "Cotação de produto" : "Procura personalizada")],
      [t("Produto ou descrição"), values.produto],
      [t("Quantidade"), values.quantidade],
      [t("Prazo pretendido"), t(values.prazo)],
      [t("Cidade de destino em Moçambique"), values.destino],
      [t("Imagens anexadas"), images.length ? images.map((i) => i.file.name).join(", ") : "—"],
      [t("Nome"), values.nome],
      [t("Email"), values.email],
      [t("Telefone / WhatsApp"), values.telefone],
    ];
    return (
      <div role="status" className="rounded-2xl border border-line bg-white p-6">
        <p className="flex items-center gap-2 text-lg font-bold text-graphite-deep">
          <span className="grid size-7 place-items-center rounded-full bg-[#292a28] text-white"><Check aria-hidden className="size-4" /></span>
          {t("Pedido validado")}
        </p>
        <p className="mt-2 text-sm text-muted">{t("O envio à equipa ainda não está ligado: nesta fase o formulário apenas valida os dados. Nada foi cobrado nem registado.")}</p>
        <h2 className="mt-5 text-sm font-bold text-graphite-deep">{t("Resumo do pedido")}</h2>
        <dl className="mt-2 divide-y divide-line text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-2">
              <dt className="text-muted">{k}</dt>
              <dd className="text-right font-semibold text-graphite-deep">{v}</dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={() => setDone(false)} className="mt-5 inline-flex h-11 items-center rounded-xl border border-line px-5 text-sm font-semibold text-graphite-deep hover:border-[#292a28]">
          {t("Editar pedido")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      <fieldset>
        <legend className="text-sm font-bold text-graphite-deep">{t("Tipo de pedido")}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {([["cotacao", "Cotação de produto"], ["personalizada", "Procura personalizada"]] as const).map(([id, text]) => (
            <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold ${values.tipo === id ? "option-selected border-[#292a28]" : "border-line bg-white"}`}>
              <input type="radio" name="tipo" checked={values.tipo === id} onChange={() => set("tipo", id)} className="accent-[#292a28]" />
              {t(text)}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-sm font-bold text-graphite-deep">{t("O que pretende")}</legend>
        <div>
          <label htmlFor="produto" className={label}>{t("Produto ou descrição")}</label>
          <input id="produto" value={values.produto} onChange={(e) => set("produto", e.target.value)} placeholder={t("Ex.: gerador industrial 250 kVA")} className={field} {...aria("produto")} />
          {err("produto")}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="quantidade" className={label}>{t("Quantidade")}</label>
            <input id="quantidade" type="number" min={1} inputMode="numeric" value={values.quantidade} onChange={(e) => set("quantidade", e.target.value)} className={field} {...aria("quantidade")} />
            {err("quantidade")}
          </div>
          <div>
            <label htmlFor="prazo" className={label}>{t("Prazo pretendido")}</label>
            <select id="prazo" value={values.prazo} onChange={(e) => set("prazo", e.target.value)} className={field}>
              {TIMEFRAMES.map((p) => <option key={p} value={p}>{t(p)}</option>)}
            </select>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_11rem]">
          <div className="flex flex-col">
            <label htmlFor="detalhes" className={label}>{t("Especificações e referências")}</label>
            <textarea id="detalhes" value={values.detalhes} onChange={(e) => set("detalhes", e.target.value)} placeholder={t("Medidas, potência, material, ligações a produtos de referência...")} className={`${field} h-44 resize-none py-3 sm:h-44`} />
          </div>
          <div>
            <span className={label}>{t("Imagens (opcional)")}</span>
            <input ref={fileInput} type="file" accept="image/*" multiple onChange={addImages} className="sr-only" id="imagens" aria-describedby="imagens-ajuda" />
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="mt-1.5 flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#a3a099] bg-white px-3 text-center text-xs font-semibold text-graphite-deep transition-colors hover:border-[#292a28]"
            >
              <ImagePlus aria-hidden className="size-7" />
              {t("Anexar imagens")}
            </button>
          </div>
        </div>
        <div className="-mt-2">
          <p id="imagens-ajuda" className="text-xs text-muted">{t("Até 5 imagens, 5 MB cada (JPG, PNG, WebP).")}</p>
          {imageError && <p role="alert" className="mt-1 text-xs text-[#b3261e]">{t(imageError)}</p>}
          {images.length > 0 && (
            <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
              {images.map((img) => (
                <li key={img.id} className="relative aspect-square overflow-hidden rounded-xl border border-line bg-[var(--card-media)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.url} alt={img.file.name} className="size-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(img.id)}
                    aria-label={`${t("Remover imagem")}: ${img.file.name}`}
                    className="absolute right-1 top-1 grid size-6 place-items-center rounded-full bg-[#171819]/80 text-white hover:bg-[#171819]"
                  >
                    <X aria-hidden className="size-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="sm:max-w-xs">
          <label htmlFor="destino" className={label}>{t("Cidade de destino em Moçambique")}</label>
          <select id="destino" value={values.destino} onChange={(e) => set("destino", e.target.value)} className={field} {...aria("destino")}>
            <option value="">{t("Escolha")}</option>
            {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {err("destino")}
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-sm font-bold text-graphite-deep">{t("Os seus dados")}</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="nome" className={label}>{t("Nome")}</label>
            <input id="nome" autoComplete="name" value={values.nome} onChange={(e) => set("nome", e.target.value)} className={field} {...aria("nome")} />
            {err("nome")}
          </div>
          <div>
            <label htmlFor="empresa" className={label}>{t("Empresa (opcional)")}</label>
            <input id="empresa" autoComplete="organization" value={values.empresa} onChange={(e) => set("empresa", e.target.value)} className={field} />
          </div>
          <div>
            <label htmlFor="email" className={label}>{t("Email")}</label>
            <input id="email" type="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} className={field} {...aria("email")} />
            {err("email")}
          </div>
          <div>
            <label htmlFor="telefone" className={label}>{t("Telefone / WhatsApp")}</label>
            <input id="telefone" type="tel" autoComplete="tel" value={values.telefone} onChange={(e) => set("telefone", e.target.value)} className={field} {...aria("telefone")} />
            {err("telefone")}
          </div>
        </div>
        <div>
          <label className="flex items-start gap-3 text-sm text-ink">
            <input type="checkbox" checked={values.consentimento} onChange={(e) => set("consentimento", e.target.checked)} className="mt-0.5 size-4 accent-[#292a28]" {...aria("consentimento")} />
            {t("Aceito ser contactado pela equipa da The Vision Procurement sobre este pedido.")}
          </label>
          {err("consentimento")}
        </div>
      </fieldset>

      <button type="submit" className="inline-flex h-12 items-center rounded-xl bg-[#292a28] px-8 text-sm font-bold text-white transition hover:brightness-125">
        {t("Enviar pedido")}
      </button>
    </form>
  );
}
