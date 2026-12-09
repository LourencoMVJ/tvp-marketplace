# Guia de imagens — Heroes por categoria (The Vision Marketplace)
**Estado:** instruções para Claude Code. Imagens serão colocadas manualmente pelo Product Owner. **Não** foram carregadas neste commit.
**Direcção aprovada:** Premium Studio, Champagne Pearl + Graphite Premium equilibrado, dourado suave.

## 1. Objectivo
Cada página de categoria deve começar com uma hero editorial fotográfica, com **texto HTML à esquerda** e **composição de produtos à direita**. A imagem fornecida é somente o fundo/asset: não inserir o título, a descrição, o botão, a pesquisa ou as etiquetas na imagem. Esses elementos devem ser React/HTML acessíveis.

O design partilha entre todas as categorias: fundo champagne/beige, iluminação quente proveniente do canto superior direito, sombras suaves, plataformas ou ambientes premium, objetos agrupados à direita e área livre à esquerda. Não aplicar texturas/curvas adicionais de forma indiscriminada; os arcos de luz existentes nas imagens já integram a fotografia.

## 2. Onde colocar os ficheiros
Guardar imagens individuais em `public/images/marketplace/heroes/`. Nomear **exactamente** segundo a tabela abaixo (WebP preferível; PNG também funciona, desde que o código corresponda à extensão). Se as imagens entregues pelo Product Owner já estiverem no formato adequado, converter/optimizar apenas com autorização e preservando os originais.

### Mapeamento das imagens geradas nesta conversa
| Categoria visual | Slug existente no código | Ficheiro recomendado | Descrição da imagem | Situação |
|---|---|---|---|---|
| Electrónicos | `electronicos` | `hero-electronicos.webp` | Laptop grande, smartphone, tablet, relógio e auriculares sobre plataformas champagne à direita. | Hero individual criada |
| Equipamentos Industriais | `industria` | `hero-industria.webp` | Bomba azul, motor cinza, painel de controlo, gerador amarelo, válvula e rolamentos. | Hero individual criada |
| Materiais de Construção | `construcao` | `hero-construcao.webp` | Tijolos, blocos, tubos, varões, ferramentas, cimento, capacete e chapa metálica. | Hero individual criada |
| Mobiliário | `mobiliario` | `hero-mobiliario.webp` | Escritório/cadeira executiva, mesa, estante, candeeiro, poltrona e móveis. | Hero individual criada |
| Diversos / electrodomésticos | `outros` **apenas se aprovado** | `hero-outros.webp` | Contentor, frigorífico, máquina de lavar, TV, ar-condicionado, painel solar, pneus e caixas. | Imagem individual criada; enquadramento comercial a validar |
| Peças automóveis | `automovel` | `hero-automovel.webp` | Pneus, travão, suspensão, farol e acessórios mecânicos em prancha 2×2. | **Apenas recorte de referência**, necessita hero individual horizontal |
| Equipamento agrícola | `agricola` | `hero-agricola.webp` | Tractor, bomba, rega, ferramentas e materiais agrícolas em prancha. | **Apenas recorte de referência**, necessita hero individual horizontal |
| Embalagens e promocionais | `embalagens` | `hero-embalagens.webp` | Ainda não existe hero individual específica. Não usar automaticamente uma composição de electrodomésticos/contentores como se fosse a categoria de embalagens. | Pendente |
| Vestuário e calçado | `vestuario` | `hero-vestuario.webp` | Ainda não existe composição individual de vestuário/calçado no mesmo sistema. | Pendente |

**Importante:** as duas pranchas de 4 imagens são **moodboards/referências**, não oito ficheiros finais. Não colocar a prancha completa numa única hero, nem fazer crop 1:1 de quadrantes e assumir que cumprem o layout horizontal (perderiam a área livre à esquerda e qualidade). Peças Automóveis, Agricultura, Logística, Equipamento Médico, Energia e áreas adicionais de Indústria devem ser avaliadas como futuras categorias/subcategorias antes de criação de novas rotas. Não criar slugs novos sem autorização.

### Relação com os assets existentes
`data/categories.ts` usa `/images/marketplace/categoria-*.webp` para miniaturas no carrossel. **Preservar essas imagens.** As novas heroes são assets diferentes, de maior largura, usados no topo da página filtrada de catálogo.

## 3. Implementação no projecto actual
Verificado no código da branch main em 09/12/2026:
- `data/categories.ts`: slugs e miniaturas existentes.
- `data/types.ts`: interface `Category` com `slug`, `label`, `navLabel`, `image?`.
- `app/catalogo/page.tsx`: recebe `searchParams.categoria`, filtra produtos, mostra título genérico `Catálogo`, chips e grelha (2/3/6 colunas).
- `components/CategoryCarousel.tsx`: links por slug para `/catalogo?categoria=...`.

Recomendação de implementação (após confirmação de assets):
1. Adicionar o campo opcional `heroImage?: string` (ou `hero?: {image,title,subtitle,...}`) ao modelo `Category`; manter backward compatibility.
2. Criar um componente reutilizável `components/CategoryHero.tsx` com título, texto, CTAs e imagem separados, usando `next/image`, com o posicionamento editorial.
3. Na rota `/catalogo?categoria=<slug>`, renderizar a hero **apenas para a categoria seleccionada e com imagem realmente fornecida**. Para `/catalogo`, manter título genérico, pesquisa/filtros e grelha sem uma hero de categoria arbitrária.
4. Manter pesquisa e filtros abaixo da hero; não remover nem alterar a pesquisa funcional. Preservar os parâmetros de busca quando apropriado.
5. O CTA principal faz scroll para `#produtos`. O CTA secundário aponta para o fluxo de `/procurement` já existente, sem inventar checkout ou cotação automática.
6. Testar cortes e alinhamentos de cada imagem; configurar posição por categoria, se necessário, sem repetir regras CSS globais frágeis.
7. Quando faltarem assets, usar uma apresentação elegante sem imagem ou continuar com o cabeçalho actual; **não exibir imagem quebrada**.
8. Evitar tratar categorias existentes como páginas comercialmente confirmadas com stock. São produtos por encomenda/solicitação.

## 4. Layout recomendado
**Desktop:** container max 1440px; hero full width do contentor, altura aproximadamente 430–520px, raio 20–24px. Zona de texto à esquerda com aprox. 40–45% da largura; zona de imagem dominante à direita. Título e acções em alto contraste, nunca dependentes dos pixels da imagem. A luz da arte deve vir da zona superior direita.

**Tablet:** ajustar tamanho da fonte, largura do texto e `object-position`. Evitar sobreposição com os produtos.

**Mobile:** prioritariamente criar art direction com `<picture>`/imagem vertical disponibilizada pela equipa; se só houver asset horizontal, colocar texto num bloco champagne separado no topo, seguido por área de imagem com crop central-direita e altura apropriada; jamais deixar o texto sobre os produtos. Não simplesmente aplicar `background-size: cover` de forma que corte todos os produtos. Sem scroll horizontal.

**Acessibilidade:** títulos H1/H2 segundo a página, texto HTML seleccionável, `alt` descritivo se imagem informativa ou `alt=""` se puramente decorativa, contraste suficiente, focus visível; respeitar reduced motion.

**Motion:** entrada suave e discreta, sem parallax obrigatório. Imagens já incluem arcos e reflexos; não adicionar um segundo feixe de luz inconsistente.

## 5. Copy base (editável)
- Electrónicos: “Tecnologia para todas as possibilidades.” / “Explore computadores, dispositivos e acessórios com aquisição e importação assistidas.”
- Indústria: “Soluções industriais para operações exigentes.” / “Encontre máquinas, equipamentos e componentes com apoio especializado na procura e aquisição.”
- Construção: “Materiais para construir com confiança.” / “Procure materiais e ferramentas para projectos de diferentes dimensões.”
- Mobiliário: “Mobiliário para espaços que evoluem.” / “Soluções para escritórios e ambientes profissionais, disponíveis por encomenda.”
- Outras: texto genérico contextual até aprovação; não prometer disponibilidade, tempo de entrega ou custos.

## 6. Verificações obrigatórias para Claude Code
- Confirmar com o Product Owner o nome real dos ficheiros colocados na pasta; mapear nomes/formatos sem assumir que PNG foi convertido para WebP.
- Não sobrepor palavras aos fundos de imagem; texto e CTA são DOM.
- Não inventar reviews, descontos, preços, disponibilidade, marcas, fornecedores ou velocidade de transporte.
- Não integrar motor de cálculo logístico.
- Testar em 1440, 768 e 390px; capturas para cada categoria com hero carregada.
- `npm run build` e `tsc --noEmit` (ou scripts equivalentes existentes).
- Relatório em `docs/collaboration/implementation-reports/` com assets efectivos, rotas, decisões de cropping, testes e pendências.
- Preservar o site actual e abrir PR para aprovação, não efectuar merge automático.

## 7. Instrução de activação para Claude Code
“Lê `docs/collaboration/CATEGORY_HERO_IMAGE_GUIDE.md` e os documentos de design. Analisa os assets que coloquei em `public/images/marketplace/heroes/`. Cria uma CategoryHero reutilizável e integra-a na rota filtrada `/catalogo?categoria=...`, respeitando o mapeamento e as categorias ainda sem imagem final. Não alteres o checkout/backend nem os preços. Mostra capturas desktop e mobile e abre PR; não faças merge até aprovação.”
