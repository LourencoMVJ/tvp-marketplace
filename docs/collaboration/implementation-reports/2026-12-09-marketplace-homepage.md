# Relatório de implementação — Homepage do Marketplace

Data: 2026-12-09 · Autor: Claude Code · Estado visual: **aguarda revisão do ChatGPT e aprovação do Product Owner** (regra 9).

## Âmbito
Homepage do Marketplace conforme `INSTRUCOES_PARA_IA_LOCAL.md` e `referencias/wireframe-homepage-aprovado.png`.

## Ficheiros
- `app/`: `layout.tsx`, `globals.css` (tokens), `page.tsx`, `catalogo/page.tsx`, `procurement/page.tsx`, `info/[slug]/page.tsx`
- `components/`: Logo, SearchBar, MarketplaceHeader, MarketplaceHero, CategoryCarousel, ProductCard, FeaturedProductGrid, ProcurementBanner, HowItWorks, MarketplaceFooter, SectionHeading
- `data/`: `types.ts`, `categories.ts`, `products.ts` (fixtures de demonstração)
- `lib/`: `routes.ts`, `search.ts`

## Verificação
- `npm run typecheck`: OK · `npm run lint`: 0 erros, 1 aviso (eslint.config.mjs) · `npm run build`: OK
- Capturas feitas a 1440, 768 e 390 px (Chrome/Playwright). Não ficam versionadas.
- Sem testes automatizados nesta fase.

## Funcionalidades reais
Pesquisa e filtros por categoria em `/catalogo` (sobre fixtures), estado vazio, navegação por teclado com foco visível, `prefers-reduced-motion`.

## Incompleto / não integrado
- Pedido de cotação e procurement: `/procurement` é apenas um aviso, sem formulário.
- Carrinho, favoritos, contacto telefónico e redes sociais: omitidos (sem dados/implementação).
- Páginas `/info/*` (entrar, contactos, sobre, FAQ, termos, privacidade): marcadas como pendentes.
- Preços, stock, logística e fornecedores: nada integrado; nenhum preço final; sem cálculo logístico.

## Desvios visuais conhecidos face ao wireframe
- Logótipo é um SVG aproximado; substituir pelo oficial.
- Hero mais alta que a do wireframe; sem indicadores de slider (decisão das instruções).
- Imagens de produto/categoria ilustrativas, algumas recortadas de uma prancha.

## Em falta para o protocolo
`docs/collaboration/DESIGN_SYSTEM.md`, `APPROVED_DECISIONS.md` e `design-specs/` ainda não existem (a produzir pelo ChatGPT). Os tokens actuais estão em `app/globals.css`.
