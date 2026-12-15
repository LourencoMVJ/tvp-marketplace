# Imagens de produto: especificação para geração

Esta pasta descreve, ao pormenor, as 28 imagens de produto de que o marketplace precisa. A especificação completa está em [`produtos-imagens.json`](./produtos-imagens.json), que é a fonte de verdade.

## Como usar

1. Ler `estilo_global` do JSON: aplica-se a **todas** as imagens (fundo branco puro, luz, enquadramento, ângulo, formato).
2. Para cada item de `produtos`, gerar uma imagem a partir de `descricao` + `vista`, juntando `estilo_global` e respeitando a lista `negativo`.
3. Guardar o ficheiro exactamente no caminho indicado em `saida` (por exemplo `public/images/marketplace/produtos/tenis-desportivos-unissexo.png`).
4. O `id` de cada item é igual ao `id` do produto em `data/products.ts`. Depois de as imagens estarem no repositório, liga-se cada uma ao seu produto.

## Regras que não podem falhar

- Fundo **branco puro `#FFFFFF`** nos quatro cantos, PNG sem transparência. O fundo tem de se fundir com o cartão do produto.
- **Sem texto, sem logótipos, sem marcas reais, sem marcas de água.** As imagens são ilustrativas.
- Um só produto (ou um conjunto coerente) por imagem, **inteiro e centrado**, com margem à volta.
- Formato **1:1**, 1600 x 1600 px, sRGB.
- Mesma luz, mesmo contraste e mesmo ângulo aproximado em todas, para a grelha parecer uma colecção.

## Prompt-base sugerido

```
Fotografia de produto de e-commerce, fotorrealista, em estúdio. {descricao}
Vista: {vista}. Fundo branco puro e contínuo (#FFFFFF) sem gradiente, sombra de
contacto suave e curta por baixo do produto, luz difusa de estúdio, produto
inteiro e centrado a ocupar cerca de 75% da imagem, formato quadrado 1:1.
Sem texto, sem logótipos, sem marcas, sem pessoas, sem cenário.
```

## Lista (28)

| Categoria | Produtos |
|---|---|
| Vestuário e calçado | Ténis desportivos, botas de segurança, fardamento, jaqueta impermeável, camisetas, sandálias |
| Peças automóveis | Pastilhas de travão, amortecedores, filtros de óleo, bateria 70 Ah, faróis LED, jantes de liga |
| Embalagens | Caixas de cartão, sacos de papel, fita-cola, película extensível, frascos PET, brindes |
| Agrícola | Motocultivador, bomba solar, pulverizador, debulhadora, kit gota a gota, estufa túnel |
| Mobiliário | Secretária com gavetas, estante metálica |
| Electrónicos | Router Wi-Fi 6, câmaras IP |

## Entrega e verificação

Depois de gerar, confirmar para cada ficheiro: fundo `#FFFFFF` nos cantos, produto inteiro sem cortes, ausência de texto ou logótipo, e nome de ficheiro igual a `{id}.png`. As imagens que falharem devem ser regeneradas, sem alterar o `id`.
