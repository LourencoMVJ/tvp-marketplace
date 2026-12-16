/** Prefixo do site quando publicado numa subpasta (GitHub Pages); vazio em desenvolvimento. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Caminho de um ficheiro de /public, com o prefixo do site (as imagens não o recebem sozinhas). */
export const asset = (path: string): string => `${BASE_PATH}${path}`;
