export const ROUTES = {
  home: "/",
  catalog: "/catalogo",
  procurement: "/procurement",
  suppliers: "/fornecedores",
  howItWorks: "/#como-funciona",
  login: "/info/entrar",
  support: "/info/contactos",
} as const;

export const INFO_PAGES: Record<string, string> = {
  entrar: "Entrar / Criar conta",
  contactos: "Contactos",
  "sobre-nos": "Sobre nós",
  "perguntas-frequentes": "Perguntas frequentes",
  termos: "Termos de Utilização",
  privacidade: "Política de Privacidade",
};

export const catalogHref = (params: { q?: string; categoria?: string }) => {
  const sp = new URLSearchParams();
  if (params.q) sp.set("q", params.q);
  if (params.categoria) sp.set("categoria", params.categoria);
  const s = sp.toString();
  return s ? `${ROUTES.catalog}?${s}` : ROUTES.catalog;
};
