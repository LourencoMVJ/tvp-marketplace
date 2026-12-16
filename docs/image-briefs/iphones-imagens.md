# Imagens da página de iPhones

Spec completa em [`iphones-imagens.json`](./iphones-imagens.json) (gerada por `gen_iphones.py`).

## O que gerar
- **36 imagens**, uma por modelo, lista em `modelos[]` (cada uma com `id`, `prompt` pronto a colar e `ficheiro`).
- Regras comuns no bloco `global`: quadrado 1:1, 1600 px, fundo branco puro, um telemóvel em 3/4, ecrã ligado com fundo abstrato sem texto, sem mãos, capas, logótipos ou marcas de água.
- **Consistência é o mais importante**: mesma escala, ângulo e luz nas 36, porque os cards ficam lado a lado.

## Ordem de prioridade
1. Destaques da página: `iphone-17-pro`, `iphone-17`, `iphone-16-pro`, `iphone-16`.
2. Restantes das gerações 17, 16, 15 e 14.
3. Gerações anteriores (SE, 13 a 8).
4. Opcional: vista de costas `{id}-costas.webp` (campo `prompt_costas_opcional`) para mostrar o módulo de câmara.

## Onde guardar
`public/images/marketplace/iphones/{id}.webp` e fazer commit. Depois ligamos cada imagem ao modelo pelo `id` em `data/iphones.ts`.

## Nota sobre os dados
As descrições de design (notch, Dynamic Island, câmaras, cores, tamanho de ecrã) são de conhecimento público; a pesquisa na web só confirmou parte (família 17, 16 base, 13 e SE). Conferir com fotos oficiais antes de aprovar as imagens. Os dados não dizem nada sobre preço, stock ou disponibilidade.
