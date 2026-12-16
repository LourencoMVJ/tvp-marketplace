# Relatório de implementação — Heroes por categoria

Data: 2026-12-09 · Autor: Claude Code · Branch: `feat/category-heroes` · Guia: `docs/collaboration/CATEGORY_HERO_IMAGE_GUIDE.md` (PR #2)
Estado visual: **aguarda revisão do ChatGPT e aprovação do Product Owner** (regra 9). Sem merge.

## Imagens e mapeamento
Copiadas de Downloads (originais preservados, sem conversão; PNG usado tal como entregue, `next/image` optimiza em serviço).

| Slug | Ficheiro | Origem | Estado |
|---|---|---|---|
| electronicos | `heroes/hero-electronicos.png` | Eletrônicos Premium em Tons Champagne (1).png (idêntica à sem "(1)", mesmo SHA-1) | activa |
| industria | `heroes/hero-industria.png` | Equipamentos Industriais em Destaque (1).png | activa |
| construcao | `heroes/hero-construcao.png` | Materiais de Construção em Exposição.png | activa |
| mobiliario | `heroes/hero-mobiliario.png` | Escritório Executivo Moderno em Tons Dourados.png | activa |
| vestuario | `heroes/hero-vestuario.png` | Elegância em Moda e Acessórios.png (indicada pelo PO) | activa; copy própria (o guia não tinha) |
| outros | `heroes/hero-outros.png` | Centro Logístico de Produtos Diversos.png | **ficheiro presente, NÃO activada** (enquadramento por validar) |
| automovel, agricola, embalagens | n/a | só em prancha | sem hero; cabeçalho genérico |

Pranchas de referência (não usadas como hero): `referencias/heroes/prancha-*.png`.

## Alterações
- Novo `components/CategoryHero.tsx`: texto e CTAs em HTML, imagem decorativa (`alt=""`), `priority`. Desktop: imagem como fundo à direita (`aspect-[2.05/1]` para não cortar produtos). Mobile/tablet (<lg): bloco champagne com texto e imagem por baixo, sem sobreposição.
- `data/category-heroes.ts` (novo) + `data/types.ts` (`CategoryHeroData`, `Category.hero?`) + `data/categories.ts` (junta as heroes).
- `app/catalogo/page.tsx`: hero só com `?categoria=` e hero definida; âncora `#produtos`; pesquisa, chips e grelha intactos; sem hero mantém o título "Catálogo".
- Home: removidos o card de benefícios da hero, a barra de pesquisa e os dois botões; título passou a "The Vision Marketplace" (eyebrow redundante removido).
- Removido o traço dourado sob os títulos de secção.
- Miniaturas de categoria com margens esbatidas (máscara) para os cortes da prancha não ficarem visíveis.
- Aplicação da skill dashboard-smoke: tokens `--gold-text` (#775B1E, contraste 4,9 a 6,0:1) para texto pequeno dourado, `--hero-from/to`; movimento 300 ms. Zoom 80% (não Mac, >=768 px) mantido a pedido.

## Verificação
- `tsc --noEmit` OK; `npm run build` OK; lint 0 erros, 1 aviso.
- Playwright (Chrome) a 390/768/1440 em 7 rotas: sem scroll horizontal, sem imagens quebradas, estado 200; consola sem erros (um 404 isolado no primeiro carregamento, não reproduzido).
- Capturas: revistas em 1440, 1024, 768 e 390 para as heroes; não versionadas.

## Pendências / riscos
- Peças automóveis, agrícola, embalagens e outros sem hero individual aprovada.
- Altura da hero a 1440 (~680 px CSS) excede os 430–520 px do guia, para não cortar produtos.
- As miniaturas de categoria continuam a ser recortes de prancha: substituir por fotos individuais.
- Contraste do dourado de botões/ícones não alterado; logótipo oficial ainda pendente.
- Sem testes automatizados.

## Actualização: heroes com a composição do card principal da home
Por pedido do Product Owner, `CategoryHero` passou a espelhar o card da home: mesmo contentor (max 1440, `rounded-xl`), imagem a toda a largura como fundo em todos os breakpoints, gradiente graphite à esquerda, título (36/48 px) e subtítulo (16 px) brancos em HTML, sem eyebrow nem botões. Altura medida: ~236 px a 1440 (igual à home). Consequência: com proporção ~5,9:1 as imagens (2:1) são recortadas na vertical (`object-position: right 65%`); os produtos ficam visíveis mas com topos cortados. Se for preferível não cortar, voltar à proporção da imagem (commit anterior).
