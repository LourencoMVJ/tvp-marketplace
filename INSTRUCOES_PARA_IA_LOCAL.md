# COMANDO MESTRE — THE VISION PROCUREMENT / MARKETPLACE HOMEPAGE

## Missão
Trabalha como designer de produto sénior e engenheiro frontend sénior. Implementa a Homepage do Marketplace da **The Vision Procurement** de forma visualmente muito fiel à referência `referencias/wireframe-homepage-aprovado.png`. A imagem é REFERÊNCIA DE LAYOUT, não deverá ser utilizada como fundo integral nem incorporada como uma única captura. Todos os textos, navegação, cartões, filtros, botões e secções devem ser elementos HTML acessíveis, editáveis e responsivos. Usa as imagens reais de `public/images/marketplace/` conforme o manifest. Usa o logótipo oficial já presente no repositório se existir; `logo-original-referencia.png` é apenas um recurso de apoio.

## Contexto comercial e regras inegociáveis
- Marca: THE VISION PROCUREMENT. Serviço China → Moçambique, com procura de fornecedores, compra, importação e acompanhamento.
- Marketplace híbrido: **(1) compra directa apenas quando preço total e condições estiverem confirmados; (2) pedido de cotação; (3) pedido personalizado de procurement.**
- Os produtos são adquiridos por encomenda na China; não afirmar stock físico disponível em Moçambique.
- **Nesta fase NÃO existe motor de cálculo logístico automático.** Não gerar simuladores de frete, impostos, tarifas, estimativas automáticas ou falsas integrações. O custo de transporte é tratado pela equipa manualmente e o checkout deve ser bloqueado para valores não confirmados.
- Não inventar fornecedores verificados, avaliações, quantidades vendidas, rastreio em tempo real, prazos garantidos, descontos, preços finais ou meios de pagamento integrados. Fotografias de produtos são demonstrações e devem ser substituíveis por dados reais.
- Não alterar a homepage institucional nem rotas já existentes; implementar na rota apropriada do Marketplace, conforme a arquitectura actual. Não substituir código funcional por protótipos estáticos.

## Stack e implementação
- Detecta a estrutura do projecto existente ANTES de começar. Se estiver presente Next.js 15 App Router / TypeScript / Tailwind / shadcn/ui, usa estes recursos nativos e as convenções existentes.
- Se a estrutura for diferente, adapta sem instalar um novo framework nem duplicar dependências.
- Componentes sugeridos: `MarketplaceHeader`, `CategoryNavigation`, `MarketplaceHero`, `CategoryCarousel`, `FeaturedProductGrid`, `ProductCard`, `ProcurementBanner`, `HowItWorks`, `BenefitsGrid`, `MarketplaceFooter`.
- Dados de categorias e produtos em arrays tipados ou fixtures separadas, para posterior ligação à BD. Nunca integrar preços fictícios em campos comerciais como se fossem reais.
- Usa `next/image` com `sizes` adequados, imagens locais de `/public/images/marketplace`, alt descritivo, lazy loading abaixo da dobra e `priority` na hero.
- Iconografia: lucide-react ou biblioteca de ícones já aprovada. Não usar emojis como substitutos de ícones.
- Não reescrever componentes globais sem necessidade. Reutilizar o design system, tokens, tipografia e componentes já existentes quando disponíveis.

## Design system obrigatório
- Graphite Premium equilibrado com superfícies claras e dourado suave. Não usar navy, azul-escuro ou ciano como cor de identidade.
- Base: `#F6F3ED`; branco: `#FFFFFF`; Satin Silver: `#E8E8E5`; Graphite: `#222325`; Graphite escuro: `#171819`; gold: `#BE9C50`; gold hover: `#AA873A`; texto: `#202124`; secundário: `#676761`; borda: `#DEDAD3`.
- Tipografia: Plus Jakarta Sans (ou font já aprovada e presente no projecto), pesos 400/500/600/700.
- Cantos dos cards: 12–20 px. Botões: primário gold, secundário outline, alternativo graphite; alturas 44–48 px, foco visível.
- Luz e fotografia cinematográfica: iluminação dourada mais forte à direita, preservando legibilidade do conteúdo à esquerda; imagens com `object-fit:cover` e overlay em gradiente. Não exagerar no blur/glow.
- Motion discreto: hover cards `translateY(-4px)` + sombra, zoom interno de imagem 1.02–1.04, reveal opcional sem ocultar conteúdo; respeitar `prefers-reduced-motion`.

## Layout desktop — seguir ORDEM da referência aprovada
### 1. Header de navegação em duas linhas
- Primeira barra em fundo branco claro, contida no max-width ~1440 px: logótipo completo à esquerda, selector/título Marketplace, pesquisa horizontal na zona central, apoio/contactos (não inventar número), entrar/criar conta e carrinho (contagem real ou 0).
- Segunda linha de categorias: botão gold discreto `Todas as categorias`, links para Electrónicos, Máquinas e Equipamentos, Construção, Vestuário e Calçado, Peças Automóveis, Mobiliário, Embalagens, Agrícola, Outros; CTA secundário `Pedir um produto`.
- Não criar dropdowns inertes; links de categoria devem aplicar filtros ou navegar para páginas existentes. Navegação sticky opcional com altura reduzida ao scroll.

### 2. Hero Editorial Search
- Banner largo com cantos de ~12px e imagem `hero-marketplace.webp`.
- Overlay graphite esquerda→transparente para permitir headline branca. Texto superior `THE VISION MARKETPLACE`, título `Da China para o seu negócio.`, subtítulo `Encontre produtos, solicite cotações e conte com a nossa equipa para a aquisição e importação.`
- Barra de pesquisa grande e funcional com placeholder `Pesquise o produto que procura...` e CTA `Pesquisar`; submeter encaminha para rota catálogo com query encoded ou filtra produtos existentes sem inventar backend.
- Dois CTAs abaixo: `Explorar produtos` (primary gold) e `Solicitar procurement` (outline claro).
- À direita no desktop, painel graphite translúcido com quatro benefícios curtos: `Fornecedores avaliados`, `Cotação transparente`, `Acompanhamento do processo`, `Suporte em Moçambique`. Evitar alegar verificações formais ou garantias não documentadas.
- Imagem é decorativa e não deve receber textos baked-in. Não implementar slider automático só por existir indicador visual na referência: slider apenas se existirem vários banners genuínos e for solicitado.

### 3. Explore por categoria
- Fundo Champagne Pearl. Header com título `Explore por categoria` e link `Ver todas as categorias`.
- Grelha/carrossel de 8–9 cartões compactos fotográficos, aproximadamente quadrados: industrial, electrónicos, construção, vestuário, automóvel, mobiliário, embalagens, agrícola e outros.
- Imagens específicas do manifest. A categoria `Outros` pode ser cartão neutral com ícone lucide, sem imagem falsa.
- Labels centradas em duas linhas onde necessário; cards brancos com borda e sombra quase imperceptíveis.

### 4. Produtos em destaque
- Título `Produtos em destaque` + link `Ver catálogo completo`.
- Grelha de 6 cards desktop, 3 tablet, 2 mobile (ou 1 se a largura for curta). Produtos ilustrativos: Portátil profissional 15,6", Gerador industrial 250 kVA, Máquina CNC, Cadeira ergonómica, Painel solar 550 W, Contentor habitacional 20 ft.
- Imagens específicas do manifest; badge `Por encomenda` ou `Sob cotação` segundo fixtures de demonstração. Em nenhum card inventar preço final. Textos: `Preço mediante confirmação` ou `Configuração e preço sob consulta`.
- Cards sem preço confirmado têm CTA `Ver produto` ou `Solicitar cotação`; `Comprar agora` apenas se a API real fornecer `finalPriceConfirmed===true` e condições logísticas completas.
- Hover subtil, foco por teclado, `aria-label` claros.

### 5. Banner horizontal Procurement Assistido
- Graphite Premium com fotografia `procurement-banner.webp`, overlay escuro, texto branco à esquerda.
- Título `Não encontrou o que procura?` e descrição `Diga-nos o produto que pretende. A nossa equipa pesquisa, negoceia e trata da aquisição e importação da China até Moçambique.`
- Botão gold `Solicitar procura` e outline `Como funciona`.

### 6. Como comprar e importar + Porque escolher
- Desktop em duas zonas lado a lado (divisor vertical subtil), como na referência.
- 4 passos numerados e com ícone, na esquerda: 01 Encontre; 02 Solicite; 03 Confirme; 04 Acompanhe. Descrições breves e exactas, sem prometer automatismo.
- Direita: 5 benefícios com cards compactos: fornecedores avaliados, condições comerciais claras, coordenação da importação, suporte em Moçambique, soluções para particulares e empresas.
- Em mobile transformar em duas secções empilhadas, passos numa grelha 2x2 ou timeline legível.

### 7. Footer / CTA final
- Faixa Graphite Premium com textura fotográfica discreta `footer-port.webp`, logótipo real, texto `Pronto para importar da China?`, subtítulo breve, dois CTAs.
- Links úteis para marketplace, como funciona, sobre nós, perguntas frequentes, contactos, termos e privacidade; usar só links existentes, caso contrário criar rotas reais ou deixar claramente pendente, nunca href `#` sem comportamento.
- Ícones sociais apenas para canais confirmados; sem inventar contactos.

## Responsividade
- Desktop >= 1280: max-width 1440, margens fluidas e hero com painel lateral.
- Tablet 768–1279: ocultar links excedentes atrás de menu; layout e grelhas adaptativos, pesquisa visível.
- Mobile <= 767: header com logo, pesquisa e carrinho/menu; categorias em scroll horizontal; Hero vertical, texto e pesquisa acima de imagem ou imagem em fundo com overlay legível; sem painel flutuante a ocupar metade da tela; produtos 2 colunas se couber, senão 1; CTA full width onde necessário; footer em coluna.
- Não provocar scroll horizontal; testar 390px, 768px, 1440px.

## Funcionalidade mínima verificável
- Pesquisa por título/categoria com resultados e estado vazio `Não encontrámos resultados. Pode solicitar procura personalizada.`
- Filtros de categorias funcionais; links/CTAs encaminhados para rotas reais ou formulários adequados.
- Favoritos e carrinho só se existirem implementações reais; caso não, manter ocultos ou implementar estado local expressamente demonstrativo sem simular compras reais.
- Solicitar procurement abre fluxo de pedido / rota existente; se exigir autenticação, preservar retorno após login.
- CTAs de cotação criam pedido ou levam a formulário (não cobrar).
- Revisar estados loading, error, empty, keyboard focus e reduced motion.

## Entregáveis obrigatórios
1. Código implementado dentro do repositório existente, sem destruir páginas atuais.
2. Componentes reutilizáveis, dados tipados, imagens locais bem referenciadas.
3. Homepage em desktop e mobile fiel à referência visual.
4. Relatório breve listando ficheiros criados/alterados, rotas e funcionalidades realmente implementadas.
5. Comandos reais para executar, testar e compilar (seguir package.json existente).
6. Capturas de 1440×900 e 390×844 para comparação com a referência, se ferramentas de browser locais estiverem disponíveis.
7. Não declarar como integrado o que continua mockado: pagamentos, preços confirmados, logística e fornecedor.

## Critérios de aceitação
- Ordem, densidade, hierarquia e estilo visual muito próximos do wireframe aprovado.
- Imagens individuais reais nos locais indicados (nunca a imagem inteira do wireframe como interface).
- Pesquisa, links e estados principais funcionam; os restantes identificados como não implementados.
- Design system Champagne & Graphite, sem navy/ciano.
- Nenhum cálculo logístico automático.
- Navegação responsiva, sem sobreposição de texto ou elementos.
- O site apresenta compras directas apenas quando condições e total final tiverem sido efectivamente confirmados.

Começa por inspeccionar a estrutura existente, depois implementa e testa a Homepage. Não peças novamente as decisões já aprovadas.
