"""Gera iphones-imagens.json a partir da tabela abaixo (python docs/image-briefs/gen_iphones.py)."""
import json
# id, nome, ecrã", frente, moldura, câmaras traseiras (para o ficheiro -back), cor principal, outras cores, nota de confiança
M = [
("iphone-17-pro-max","iPhone 17 Pro Max",6.9,"Dynamic Island","alumínio unibody, cantos arredondados","plateau de câmara a toda a largura das costas, 3 lentes + flash + LiDAR, painel traseiro mais claro em vidro","Cosmic Orange","Silver, Deep Blue"),
("iphone-17-pro","iPhone 17 Pro",6.3,"Dynamic Island","alumínio unibody","plateau de câmara a toda a largura, 3 lentes + flash + LiDAR","Deep Blue","Silver, Cosmic Orange"),
("iphone-air","iPhone Air",6.5,"Dynamic Island","titânio, perfil ultrafino (5,6 mm), muito fino lateralmente","barra de câmara horizontal estreita no topo, UMA só lente","Sky Blue","Space Black, Cloud White, Light Gold"),
("iphone-17","iPhone 17",6.3,"Dynamic Island","alumínio, cantos arredondados","módulo de câmara dupla na vertical, canto superior esquerdo, 2 lentes + flash","Lavender","Mist Blue, Black, White, Sage"),
("iphone-16-pro-max","iPhone 16 Pro Max",6.9,"Dynamic Island, margens do ecrã muito finas","titânio, acabamento escovado","módulo triplo quadrado, 3 lentes + flash + LiDAR","Desert Titanium","Natural Titanium, White Titanium, Black Titanium"),
("iphone-16-pro","iPhone 16 Pro",6.3,"Dynamic Island, margens muito finas","titânio escovado","módulo triplo quadrado, 3 lentes + flash + LiDAR","Natural Titanium","Desert Titanium, White Titanium, Black Titanium"),
("iphone-16-plus","iPhone 16 Plus",6.7,"Dynamic Island","alumínio, costas em vidro colorido","câmara dupla em pílula vertical, canto superior esquerdo","Teal","Ultramarine, Pink, White, Black"),
("iphone-16","iPhone 16",6.1,"Dynamic Island","alumínio, costas em vidro colorido","câmara dupla em pílula vertical, canto superior esquerdo","Ultramarine","Teal, Pink, White, Black"),
("iphone-16e","iPhone 16e",6.1,"notch largo (Face ID) e não Dynamic Island","alumínio, costas planas","UMA lente traseira, no canto superior esquerdo, sem módulo saliente grande","Black","White"),
("iphone-15-pro-max","iPhone 15 Pro Max",6.7,"Dynamic Island","titânio, bordas ligeiramente curvas","módulo triplo quadrado, 3 lentes + flash + LiDAR","Natural Titanium","Blue Titanium, White Titanium, Black Titanium"),
("iphone-15-pro","iPhone 15 Pro",6.1,"Dynamic Island","titânio, bordas ligeiramente curvas","módulo triplo quadrado, 3 lentes + flash + LiDAR","Blue Titanium","Natural Titanium, White Titanium, Black Titanium"),
("iphone-15-plus","iPhone 15 Plus",6.7,"Dynamic Island","alumínio, costas em vidro fosco colorido","câmara dupla na diagonal, canto superior esquerdo","Pink","Yellow, Green, Blue, Black"),
("iphone-15","iPhone 15",6.1,"Dynamic Island","alumínio, costas em vidro fosco colorido","câmara dupla na diagonal, canto superior esquerdo","Blue","Pink, Yellow, Green, Black"),
("iphone-14-pro-max","iPhone 14 Pro Max",6.7,"Dynamic Island (primeira geração)","aço inoxidável polido, brilhante","módulo triplo quadrado, 3 lentes + flash + LiDAR","Deep Purple","Gold, Silver, Space Black"),
("iphone-14-pro","iPhone 14 Pro",6.1,"Dynamic Island","aço inoxidável polido, brilhante","módulo triplo quadrado, 3 lentes + flash + LiDAR","Deep Purple","Gold, Silver, Space Black"),
("iphone-14-plus","iPhone 14 Plus",6.7,"notch, sem Dynamic Island","alumínio, bordas planas","câmara dupla na diagonal, canto superior esquerdo","Blue","Purple, Midnight, Starlight, (PRODUCT)RED, Yellow"),
("iphone-14","iPhone 14",6.1,"notch, sem Dynamic Island","alumínio, bordas planas","câmara dupla na diagonal","Purple","Blue, Midnight, Starlight, (PRODUCT)RED, Yellow"),
("iphone-se-3-geracao","iPhone SE (3.ª geração)",4.7,"botão Touch ID físico em baixo, margens grossas em cima e em baixo, sem notch","alumínio, bordas planas arredondadas","UMA lente traseira, sem módulo saliente","Midnight","Starlight, (PRODUCT)RED"),
("iphone-13-pro-max","iPhone 13 Pro Max",6.7,"notch (mais estreito que no 12)","aço inoxidável polido","módulo triplo quadrado, 3 lentes + flash + LiDAR","Sierra Blue","Graphite, Gold, Silver, Alpine Green"),
("iphone-13-pro","iPhone 13 Pro",6.1,"notch estreito","aço inoxidável polido","módulo triplo quadrado","Sierra Blue","Graphite, Gold, Silver, Alpine Green"),
("iphone-13","iPhone 13",6.1,"notch estreito","alumínio, bordas planas","câmara dupla na DIAGONAL, canto superior esquerdo","Pink","Blue, Midnight, Starlight, (PRODUCT)RED, Green"),
("iphone-13-mini","iPhone 13 mini",5.4,"notch estreito, formato compacto","alumínio, bordas planas","câmara dupla na diagonal","Blue","Pink, Midnight, Starlight, (PRODUCT)RED, Green"),
("iphone-12-pro-max","iPhone 12 Pro Max",6.7,"notch largo","aço inoxidável polido, bordas planas","módulo triplo quadrado + LiDAR","Pacific Blue","Graphite, Silver, Gold"),
("iphone-12-pro","iPhone 12 Pro",6.1,"notch largo","aço inoxidável polido, bordas planas","módulo triplo quadrado + LiDAR","Pacific Blue","Graphite, Silver, Gold"),
("iphone-12","iPhone 12",6.1,"notch largo","alumínio, bordas planas","câmara dupla na VERTICAL, canto superior esquerdo","Blue","Purple, Green, Black, White, (PRODUCT)RED"),
("iphone-12-mini","iPhone 12 mini",5.4,"notch largo, formato compacto","alumínio, bordas planas","câmara dupla na vertical","Blue","Purple, Green, Black, White, (PRODUCT)RED"),
("iphone-se-2-geracao","iPhone SE (2.ª geração)",4.7,"botão Touch ID físico, margens grossas, sem notch","alumínio, bordas curvas (estilo iPhone 8)","UMA lente traseira","White","Black, (PRODUCT)RED"),
("iphone-11-pro-max","iPhone 11 Pro Max",6.5,"notch largo","aço inoxidável com costas em vidro fosco","módulo triplo quadrado, 3 lentes","Midnight Green","Space Gray, Silver, Gold"),
("iphone-11-pro","iPhone 11 Pro",5.8,"notch largo","aço inoxidável com costas em vidro fosco","módulo triplo quadrado, 3 lentes","Midnight Green","Space Gray, Silver, Gold"),
("iphone-11","iPhone 11",6.1,"notch largo, margem inferior ligeiramente mais grossa (LCD)","alumínio, costas em vidro colorido","câmara dupla na diagonal em módulo quadrado","Purple","Green, Yellow, Black, White, (PRODUCT)RED"),
("iphone-xs-max","iPhone XS Max",6.5,"notch largo","aço inoxidável polido, bordas curvas","câmara dupla na VERTICAL","Gold","Space Gray, Silver"),
("iphone-xs","iPhone XS",5.8,"notch largo","aço inoxidável polido","câmara dupla na vertical","Gold","Space Gray, Silver"),
("iphone-xr","iPhone XR",6.1,"notch largo, margens ligeiramente mais grossas (LCD)","alumínio, bordas curvas","UMA lente traseira","Coral","Blue, Yellow, White, Black, (PRODUCT)RED"),
("iphone-x","iPhone X",5.8,"notch largo","aço inoxidável polido","câmara dupla na vertical","Silver","Space Gray"),
("iphone-8-plus","iPhone 8 Plus",5.5,"botão home físico com Touch ID, margens grossas em cima e em baixo, sem notch","alumínio com costas em vidro, bordas curvas","câmara dupla na horizontal (canto superior esquerdo)","Gold","Space Gray, Silver"),
("iphone-8","iPhone 8",4.7,"botão home físico com Touch ID, margens grossas, sem notch","alumínio com costas em vidro","UMA lente traseira","Gold","Space Gray, Silver"),
]
GLOBAL = {
 "formato":"PNG ou WebP, quadrado 1:1, 1600x1600 px",
 "fundo":"branco puro #FFFFFF, uniforme, sem gradiente nem chão. Se o gerador não der branco puro, aceitar PNG com fundo transparente",
 "composicao":"um único telemóvel, centrado, a ocupar cerca de 78% da altura da imagem, ligeiramente rodado em 3/4 (cerca de 18 graus) para se ver o ecrã e a lateral",
 "sombra":"sombra de contacto muito suave por baixo, sem reflexo de chão",
 "iluminacao":"estúdio suave, produto realista, sem brilhos estourados",
 "ecra":"ligado, com fundo de ecrã neutro e abstrato em cinzento ou azul claro, sem texto, sem apps, sem hora nem notificações",
 "proibido":["logótipos de terceiros e a marca da maçã em destaque", "texto e marcas de água", "mãos, capas, acessórios, cabos", "vários telemóveis na mesma imagem", "reflexos de pessoas ou cenários"],
 "consistencia":"MESMA escala, mesmo ângulo, mesma luz e mesma sombra em todas as 36 imagens para a grelha ficar uniforme",
 "ficheiro":"public/images/marketplace/iphones/{id}.webp (o id é o do modelo; ver campo id)",
 "ficheiro_opcional_costas":"public/images/marketplace/iphones/{id}-costas.webp, mesma regra de fundo, vista traseira para mostrar o módulo de câmara",
}
PROMPT = ("Fotografia de produto de estúdio de um {nome} na cor {cor}, fundo branco puro, quadrado 1:1. Um único telemóvel centrado, ligeiramente rodado em 3/4 (cerca de 18 graus), "
 "ecrã ligado com fundo de ecrã abstrato neutro sem texto. Frente: {frente}. Moldura: {moldura}. Ecrã de {tam} polegadas. "
 "Sombra de contacto suave, iluminação de estúdio, realista, sem mãos, sem capa, sem texto, sem marcas de água.")
PROMPT_BACK = ("Fotografia de produto de estúdio das costas de um {nome} na cor {cor}, fundo branco puro, quadrado 1:1, telemóvel centrado e direito. "
 "Câmaras: {cam}. Sem mãos, sem capa, sem texto, sem marcas de água, sombra de contacto suave.")
out={"descricao":"Spec das imagens de modelo da página /iphones. Geradas com ChatGPT. Os dados de design são de conhecimento público e devem ser conferidos com as fotos oficiais; não afirmam nada sobre stock, preço ou disponibilidade.",
     "global":GLOBAL,"total":len(M),"modelos":[]}
for id_,nome,tam,frente,moldura,cam,cor,outras in M:
    out["modelos"].append(dict(id=id_,nome=nome,ficheiro=f"public/images/marketplace/iphones/{id_}.webp",
      ecra_polegadas=tam,frente=frente,moldura=moldura,camara_traseira=cam,cor_principal=cor,outras_cores=outras,
      prompt=PROMPT.format(nome=nome,cor=cor,frente=frente,moldura=moldura,tam=str(tam).replace('.',',')),
      prompt_costas_opcional=PROMPT_BACK.format(nome=nome,cor=cor,cam=cam)))
json.dump(out,open("docs/image-briefs/iphones-imagens.json","w",encoding="utf8"),ensure_ascii=False,indent=2)
print(len(M))
