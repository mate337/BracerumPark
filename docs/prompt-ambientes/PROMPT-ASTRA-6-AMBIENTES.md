# Prompts — fotos editoriais dos ambientes do Bracerum Park (ChatGPT Astra-6)

Objetivo: imagens dos ambientes do parque — **galpões logísticos, apartamentos (Bracerum Residence),
casas (Bracerum Resort) e shopping (Bracerum Outlet Premium e Bracerum Market)** — com a linguagem
das seis referências enviadas pelo cliente em 2026-12-15: fotografia de arquitetura de revista
(quatro posts AD100 e dois renders de torres residenciais), e não o render publicitário dos folders.

A arquitetura continua a dos folders V3 (Park, Residence, Residence Casas e Business Center V03),
que são o que o cliente já aprovou. Muda a forma de fotografar.

## Como usar

> **Desde 21/12 a regra "zero vermelho, laranja ou rosa" não vale para as imagens** (pedido do cliente: não faz
> sentido nas fotos — flores, roupas e carros podem ter a cor que tiverem). Ela continua só no site. Ao usar um prompt
> antigo, apague essa frase da linha REGRAS. Continua valendo: **nada amarelado ou alaranjado na luz**, e luz de
> loja e de interior **branca e neutra**, nunca âmbar.

1. Abra uma conversa nova no ChatGPT (Astra-6) para cada imagem, ou pelo menos uma para cada
   ambiente. Na mesma conversa, a imagem seguinte tende a copiar a anterior.
2. Anexe a referência de arquitetura indicada no prompt (os arquivos `ref-*.jpg` desta pasta). Ela
   segura a forma e os materiais do prédio. O prompt diz para **não** copiar o estilo de render dela.
3. **Anexe sempre uma ou duas fotos de estilo** (`estilo-1` a `estilo-4`: as AD100 do cliente
   recortadas sem o logo — enviadas à parte, **não ficam no repositório**). Na primeira tentativa (A3,
   16/12), só com o texto, a imagem saiu amarelada e com cara de render. Antes do prompt, escreva:
   "as imagens de estilo servem só para a fotografia — cor, luz, contraste, textura —, não para os
   objetos". Use a foto 1 (encoberto) ou a 3 (escada) para cenas com sombra e madeira; a 2 (pergolado
   ao sol) para cenas de sol; a 4 (jardim em camadas) para fachadas vistas através da vegetação.
4. Cole o prompt inteiro (o bloco `text`) e envie.
5. Confira com o **checklist** (seção 5). Para corrigir, use os **ajustes** (seção 4) na mesma
   conversa, **um problema por vez**.
6. Aprovada a imagem, peça a versão final no maior tamanho disponível.

**Formato.** Os prompts pedem **vertical 4:5** (o formato das referências e do feed do Instagram).
Se o Astra-6 não tiver 4:5, ele usa 2:3. Para site, folder ou capa de LP, cada prompt tem uma
variação horizontal 3:2 na seção 4.

---

## 1. Leitura das referências

### 1.1 Foto a foto

**Foto 1 — varanda coberta com deck (AD100).**
- **Enquadramento:** perspectiva de um ponto de fuga. O deck de madeira, o corrimão e a fileira de
  pilares finos correm para o mesmo ponto e levam o olho até as espreguiçadeiras e a vista.
- **Planos:** o forro de madeira escura ocupa o terço de cima e funciona como moldura. A pedra do
  pilar segura a borda esquerda e os canteiros fecham a de baixo. A paisagem só aparece no recorte
  claro do centro.
- **Luz:** céu encoberto de manhã, difusa. O céu estoura quase em branco e o forro fica em sombra
  com detalhe, sem contraluz duro. O deck está **molhado ou recém-oleado** e reflete o céu.
- **Materiais:** forro de madeira em réguas, pilares de aço muito finos em grafite, corrimão de
  cabos horizontais, pilar revestido de pedra escura em lâminas, deck em réguas estreitas.
- **Paisagismo:** canteiro baixo, com pedrisco escuro, colado à passarela, com bananeiras,
  helicônias e folhagens largas. A vegetação encosta na arquitetura.
- **Humanização:** nenhuma pessoa. Duas espreguiçadeiras e uma mesinha lateral bastam.

**Foto 2 — pergolado, balanço e piscina (AD100).**
- **Enquadramento:** primeiro plano forte, uma poltrona cortada na borda inferior esquerda, perto
  da câmera. O olho atravessa a piscina e chega à cama suspensa, no centro.
- **Planos:** poltrona → piscina com reflexos → cama suspensa e piso de pedra → guarda-corpo e
  jardim → mata e céu. São cinco camadas.
- **Luz:** sol alto e duro, com nuvens cúmulo. O pergolado projeta sombras listradas no piso e a
  água devolve o céu e as plantas.
- **Materiais:** vigas do pergolado claras, cordas de sisal, almofadas de linho cru, piso de pedra
  calcária clara, vasos suspensos com jiboia caindo.
- **Paisagismo:** trepadeiras pendentes, maciço tropical atrás do guarda-corpo, copas de árvore ao
  fundo. Há flor vermelha (helicônia): no Bracerum Park ela vira branca ou amarela (regra da marca).
- **Humanização:** só objetos (almofadas, poltrona, balanço). A vida está implícita.

**Foto 3 — escada sob o ripado (AD100).**
- **Enquadramento:** simetria central rigorosa, câmera no eixo e verticais retas. A escada desce, o
  ripado do teto converge e, no fim, um pano de vidro com caixilho escuro mostra a mata.
- **Luz:** fim de tarde, quente e lateral. O sol entra pelos vãos e desenha o piso. O túnel fica
  escuro e o fundo claro.
- **Materiais:** paleta escura e terrosa (madeira escura, reboco grafite e bronze, concreto),
  floreiras embutidas nos muros.
- **Paisagismo:** palmeiras e folhagens nas floreiras laterais, que fazem a transição da sombra
  para a luz.
- **Humanização:** nenhuma.

**Foto 4 — pavilhões entre o jardim (AD100).**
- **Enquadramento:** a foto é feita através da vegetação. Uma massa de folhas escura e desfocada
  fecha o canto superior esquerdo e um galho atravessa o céu. A arquitetura fica no terço do meio,
  meio escondida.
- **Planos:** jardim denso e nítido embaixo → pavilhões de cobertura fina em balanço, com brises
  verticais de madeira → árvore e céu.
- **Luz:** manhã dourada e baixa. As bordas das lajes brilham e o resto fica em meia-luz.
- **Arquitetura:** volumes baixos, beirais finíssimos e bem projetados, pilares delgados, ripado
  vertical. A arquitetura parece **pousada no jardim**.
- **Paisagismo:** camadas de alturas (forração, arbustos, folhagens grandes, árvore), com textura
  e pouca flor.
- **Humanização:** nenhuma. É a foto mais "revista" das seis.

**Foto 5 — torre vista de baixo (render de lançamento).**
- **Enquadramento:** câmera no chão apontada para cima (contra-plongée), com as verticais
  convergindo **de propósito**. A torre é uma flecha no céu.
- **Primeiro plano:** galhos e folhas fora de foco nas bordas, e **folhas caindo** em
  movimento. É o que dá vida sem pôr gente.
- **Luz:** sol baixo atrás das árvores, à direita, com uma estrela de luz pequena e real. O céu vai
  do azul ao pêssego.
- **Arquitetura:** embasamento com ripado vertical irregular (paramétrico) em madeira, torre com
  aletas brancas verticais.
- Os letreiros vermelhos da foto **não** entram aqui.

**Foto 6 — torre à beira d'água (render de lançamento).**
- **Enquadramento:** teleobjetiva vista da água. A água ocupa a metade de baixo, a torre fica no
  terço direito e o horizonte é baixo. Muito espaço vazio (céu e água).
- **Luz:** crepúsculo. Gradiente do azul-escuro ao dourado no horizonte e a fachada pegando a
  última luz.
- **Escala:** uma lancha pequena com rastro na água e casas baixas ao pé da torre.
- **Arquitetura:** varandas com jardim vertical e lajes brancas curvas.
- Morros e mar **não** existem em Villeta. O que se aproveita é a água parada em primeiro plano, o
  horizonte baixo e a teleobjetiva.

### 1.2 A gramática comum

| | O que as seis fazem |
|---|---|
| **Fotografia** | Parece foto, não render: tripé, verticais corrigidas (exceto a contra-plongée intencional), profundidade de campo grande com primeiro plano desfocado, grão fino, leve vinheta, altas-luzes do céu que estouram de leve. |
| **Luz** | Uma luz só por foto, e escolhida. Há quatro registros: **encoberto suave** (1), **sol alto e duro com sombras desenhadas** (2), **luz baixa dourada e lateral** (3, 4) e **crepúsculo/contraluz** (5, 6). Nada de "tudo iluminado". |
| **Enquadramento** | **Fragmento** em vez do prédio inteiro. Linhas que conduzem (deck, ripado, escada, pilares), simetria ou ponto de fuga único. Formato vertical. |
| **Planos** | Três a cinco camadas, sempre com primeiro plano (folhas, móvel, água), arquitetura nítida no meio e paisagem/céu no fundo. |
| **Moldura** | O próprio lugar emoldura a foto: forro, pergolado, copa de árvore, galho. |
| **Materiais** | Madeira escura, oleada e envelhecida, pedra em lâminas, pedra calcária clara, concreto, aço grafite/bronze muito fino, linho, corda, vidro com caixilho escuro. Ritmo de elementos repetidos (pilares, ripas, cabos). |
| **Paisagismo** | Tropical, denso e em camadas. Folhagem grande (bananeira, ave-do-paraíso, filodendro), trepadeiras pendentes, canteiros com pedrisco escuro. A vegetação encosta na arquitetura e às vezes passa por cima dela. |
| **Humanização** | Quase sem gente. A vida aparece nos objetos (espreguiçadeira, almofada, balanço, poltrona, mesinha) e no movimento (folhas caindo, lancha). |
| **Cor** | Contida: verdes oliva e sálvia, madeira, creme, grafite e céu claro. A saturação fica abaixo da de um folheto e a única cor forte é a da vegetação. |

### 1.3 O que muda em relação aos renders dos folders

| Folders V3 (hoje) | Referências (o que queremos) |
|---|---|
| Prédio inteiro, enquadrado de frente, tudo à mostra | Um trecho bem escolhido do prédio, com linhas que conduzem |
| Pôr do sol dourado em quase todas as imagens | Uma luz escolhida por cena (encoberto, sol duro, dourado lateral, crepúsculo) |
| Tudo nítido, tudo iluminado, céu azul saturado | Sombras profundas, céu claro e quase branco, cor contida |
| Muita gente andando, carros, sacolas | Nenhuma ou uma pessoa; a vida está nos objetos |
| Vegetação de enfeite nos canteiros | Vegetação em camadas, emoldurando e encostando na arquitetura |
| Câmera na altura dos olhos, lente média | Câmera baixa, eixo central, contra-plongée ou teleobjetiva, conforme a cena |

### 1.4 Como isso vira Bracerum Park

- **Sem morro nem mar.** Villeta é planície, perto do rio Paraguai. O lugar dos morros da foto 1 e
  do mar da 6 fica com **horizonte baixo e reto e céu grande**, linha de mata nativa, palmeiras
  karanda'y e, onde houver água, o lago do condomínio ou a praia artificial.
- **Flores sem vermelho.** A helicônia vermelha das fotos 1 e 2 vira helicônia só verde,
  ave-do-paraíso branca (*Strelitzia nicolai*), lírio-da-paz, gengibre branco ou o amarelo do
  lapacho (ipê-amarelo). Regra da marca: zero vermelho, laranja ou rosa.
- **Humanização paraguaia, sem gente.** Uma **guampa de tereré** com bombilla e a térmica sobre a
  mesa e uma **hamaca paraguaia** de algodão cru no lugar do balanço da foto 2. Nas cenas de água,
  uma garça-branca. São coisas do lugar e não exigem pessoas.
- **Vegetação local:** palmeira karanda'y e pindó, lapacho amarelo, timbó, mangueira, grama
  esmeralda e capins nativos, mais o paisagismo tropical dos folders (bananeira ornamental,
  filodendro, costela-de-adão, samambaia). Solo bege-acinzentado, não terra vermelha.

---

## 2. Referências anexas (nesta pasta)

Recortadas dos folders V3 sem os títulos, logos e QR Codes. Ficaram só os letreiros dos prédios.

| Arquivo | Usar em | O que segura |
|---|---|---|
| `ref-G-galpao-folder.jpg` | G1–G4 | Galpão Triple A: telha branca, pórtico em treliça azul, docas, muro de gabião com jardim, avenida |
| `ref-A-torre-residence.jpg` | A1, A4, A5 | Torre do Residence: pilotis com garagem, reboco branco, faixas de pedra, painéis de tijolinho, pergolado na cobertura |
| `ref-A-praia-artificial.jpg` | A2, A4 | A praia artificial entre as torres: areia, entrada gradual, pedras, espreguiçadeiras, ombrelone |
| `ref-A-varanda-humanizacao.jpg` | A3, A6 | Materiais da varanda (ripado de madeira, banco, pedra) e o tom da humanização que o cliente aprovou |
| `ref-C-casa-fachada.jpg` | C1–C5 | A casa do Resort: volumes em concreto/pedra texturizada, laje em balanço da garagem, ripado vertical escuro, guarda-corpo de vidro |
| `ref-C-lago-deck.jpg` | C4 | O lago do condomínio com o deck circular de madeira |
| `ref-H-hotel-fachada.jpg` | H1 | Fachada aprovada do hotel: varandas com jardineiras, ripado, pedra clara (foto do site) |
| `ref-H-hotel-conjunto.jpg` | H1 | Bloco do hotel e cúpula de vidro (foto do site) |
| `ref-T-centro-tecnologico.jpg` | T1 | Centro Tecnológico do folder do Business Center: volumes curvos sobrepostos, vidro, varandas com jardineiras (sem texto) |
| `ref-T1-aprovada.jpg` | T2–T6 | O T1 aprovado (17/12): referência do prédio para as outras vistas |
| `ref-T-escritorio.jpg` | T3 | Interior de escritório do folder do Business Center (sem texto) |
| `ref-C-clube-piscina.jpg` | C3 | Bar do clube: cobertura de madeira, balcão em pedra, piscina |
| `ref-S-outlet-boulevard.jpg` | S1, S3 | O Outlet: pedra calcária creme, pilares de pedra, ripado de madeira, beirais forrados de madeira, vitrines altas |
| `ref-S-outlet-entrada.jpg` | S2 | Pórtico de entrada do Outlet e o letreiro "BRACERUM OUTLET" |
| `ref-S-market.jpg` | S4 | Bracerum Market: supermercado térreo, marquise escura, ripado, estacionamento arborizado |

---

## 3. Prompts

Cada prompt é completo e pode ser colado sozinho numa conversa nova. O fim de cada um repete as
regras de estilo, de lugar e de marca, porque são elas que impedem o gerador de voltar ao render
de folheto.

### 3.1 Galpões logísticos (Parque Industrial)

**G1 — A doca depois da chuva** (gramática da foto 1). Anexar `ref-G-galpao-folder.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura de um galpão logístico Triple A recém-construído no Bracerum Park, uma cidade industrial planejada em Villeta, Paraguai.

A IMAGEM ANEXADA mostra a arquitetura aprovada do galpão: telha metálica trapezoidal branca, embasamento de concreto cinza, docas com portas seccionais e abrigos de doca pretos. Mantenha essa arquitetura e esses materiais. Não copie o estilo de render publicitário dela, nem a luz, nem as pessoas.

CENA: a fachada das docas, fotografada ao longo dela. Uma marquise metálica profunda, em balanço, cobre as docas. O forro dela é de chapa metálica clara com luminárias lineares embutidas, que correm em perspectiva. Embaixo, uma fileira de dez docas iguais se afasta da câmera até um ponto de fuga único. O pátio de concreto está molhado depois da chuva e reflete o céu e as docas. Há um único caminhão parado na terceira doca: cavalo branco sem marca e baú cinza-claro. Uma empilhadeira está parada junto a uma coluna.

CÂMERA: lente de 24 mm, câmera baixa a 1,2 m do chão, verticais retas, f/8, tripé. Composição em perspectiva de um ponto: a marquise e a linha das docas convergem para o centro, onde a marquise termina e se abre o céu claro.

LUZ: manhã encoberta logo depois da chuva, luz difusa e suave. O céu estoura quase em branco, a parte de baixo da marquise fica em sombra com detalhe e o chão brilha.

PLANOS E PAISAGISMO: na borda esquerda, um canteiro baixo com pedrisco escuro, folhagens largas e helicônias verdes sem flor, levemente desfocado. No fim da perspectiva, uma palmeira karanda'y e um maciço de vegetação nativa. Ao fundo, campo plano.

PESSOAS: no máximo uma, um operador de uniforme cinza-claro, pequeno, de costas, andando longe.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida e natural: brancos, cinzas, concreto, verdes oliva e céu claro. Sombras profundas com detalhe, altas-luzes do céu que estouram de leve, grão fino de filme, leve vinheta. Sem HDR, sem saturação de folheto, sem céu azul intenso, sem halo, sem flare artificial, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
LUGAR: Villeta, Paraguai, planície totalmente plana perto do rio Paraguai, clima subtropical. Nenhum morro, serra ou mar; horizonte baixo e reto. Solo bege-acinzentado, não terra vermelha.
REGRAS: zero vermelho, laranja ou rosa. Nenhuma flor vermelha ou rosa, nenhum veículo, faixa ou sinalização vermelha ou laranja. Nenhum texto, logotipo, placa legível ou marca d'água.
```

**G2 — A fachada entre as folhas** (gramática da foto 4). Anexar `ref-G-galpao-folder.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura de um galpão logístico Triple A no Bracerum Park, uma cidade industrial planejada em Villeta, Paraguai.

A IMAGEM ANEXADA mostra a arquitetura aprovada: galpão de telha metálica trapezoidal branca, bloco de escritórios com pele de vidro e caixilhos escuros e um pórtico de entrada em treliça metálica azul-institucional, além do muro de gabião de pedra com jardim tropical na calçada. Mantenha essa arquitetura, o pórtico azul e o muro de gabião. Não copie o estilo de render, a luz nem as pessoas.

CENA: a frente do galpão, vista do outro lado da avenida, através da vegetação. O pórtico azul e o bloco de escritórios ficam no terço do meio da imagem, meio encobertos pelas plantas. A arquitetura parece pousada no jardim.

CÂMERA: lente de 35 mm, altura dos olhos, verticais retas, f/8. Composição em camadas, fotografada através da vegetação.

PLANOS:
1. Primeiro plano: uma massa escura e desfocada de folhas de mangueira fecha o canto superior esquerdo, e um galho atravessa parte do céu.
2. Embaixo, nítido: o muro de gabião de pedras cinza-bege e, sobre ele, um canteiro em camadas com filodendros, ave-do-paraíso branca, capim-do-texas verde e samambaias.
3. Meio: o pórtico azul, a fachada de vidro e a telha branca do galpão, com o ritmo das nervuras da telha marcado pela luz rasante.
4. Fundo: duas palmeiras karanda'y e um céu claro, com nuvens leves e esparsas.

LUZ: manhã cedo, sol baixo vindo da esquerda, rasante sobre a telha. O sol aquece só as bordas que toca; o resto da imagem fica em meia-luz neutra, sem tom amarelado.

PESSOAS: nenhuma.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida e natural: brancos, cinzas, o azul do pórtico, verdes oliva e sálvia, pedra bege. Sombras profundas com detalhe, altas-luzes que estouram de leve, grão fino de filme, leve vinheta. Sem HDR, sem saturação de folheto, sem céu azul intenso, sem halo, sem flare artificial, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
LUGAR: Villeta, Paraguai, planície totalmente plana perto do rio Paraguai, clima subtropical. Nenhum morro, serra ou mar; horizonte baixo e reto. Solo bege-acinzentado, não terra vermelha.
REGRAS: zero vermelho, laranja ou rosa. Nenhuma flor vermelha ou rosa. Nenhum texto, logotipo, placa legível ou marca d'água.
```

**G3 — Por dentro, em simetria** (gramática da foto 3). Anexar `ref-G-galpao-folder.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura do interior de um galpão logístico Triple A, novo e vazio, no Bracerum Park, em Villeta, Paraguai.

A IMAGEM ANEXADA mostra o galpão por fora (telha metálica branca, docas pretas). Use-a só para manter os materiais. Não copie o estilo de render.

CENA: o interior visto exatamente pelo eixo central. Pé-direito de 12 m, pórticos de aço cinza-grafite repetidos em ritmo até o fundo e faixas de telha translúcida no telhado, que fazem entrar a luz natural em feixes suaves no ar levemente enevoado. O piso é de concreto polido cinza-claro, com faixas de demarcação brancas e reflexo suave. Dos dois lados há estantes porta-paletes altas, metade vazias e metade com paletes de caixas de papelão neutras e filme branco. No fundo, centralizado, um portão de doca totalmente aberto emoldura a luz de fora: uma palmeira karanda'y e o campo plano sob o céu claro.

CÂMERA: lente de 24 mm tilt-shift, câmera no eixo exato, a 1,5 m do chão, verticais perfeitamente retas, f/8, tripé. Simetria rigorosa: o ponto de fuga fica no portão aberto.

LUZ: dentro, luz natural fria e difusa das telhas translúcidas; fora, sol quente de fim de tarde. O túnel fica em meia-luz e o fundo claro e quente, como uma moldura de luz.

PESSOAS: nenhuma. No máximo uma empilhadeira parada, pequena, no meio do caminho.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida: cinzas, grafite, concreto, papelão neutro e um pouco de verde no fundo. Sombras profundas com detalhe, grão fino de filme, leve vinheta. Sem HDR, sem saturação, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
LUGAR: Villeta, Paraguai, planície plana; o que se vê pelo portão é campo plano, sem morro nem mar.
REGRAS: zero vermelho, laranja ou rosa. Nenhum palete, caixa, faixa ou equipamento vermelho, laranja ou amarelo-ovo. Nenhum texto, logotipo, placa legível ou marca d'água.
```

**G4 — Sombra de palmeira na telha** (detalhe, para redes sociais). Anexar `ref-G-galpao-folder.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto de detalhe de arquitetura, minimalista e editorial, de um galpão logístico novo no Bracerum Park, em Villeta, Paraguai.

A IMAGEM ANEXADA mostra o galpão aprovado (telha metálica trapezoidal branca, embasamento de concreto cinza). Mantenha os materiais e não copie o estilo de render.

CENA: a quina do galpão, vista de perto. Dois terços da imagem são a parede de telha metálica branca, com as nervuras verticais bem marcadas. Sobre ela, a sombra nítida e grande do leque de uma palmeira karanda'y, projetada pelo sol baixo. Na faixa de cima, a borda reta da platibanda contra um céu azul-claro limpo. Na base, o embasamento de concreto cinza e um canteiro estreito de capim nativo verde-palha com pedrisco escuro.

CÂMERA: teleobjetiva de 85 mm, frontal à parede, verticais perfeitamente retas, f/8. Composição limpa, com muito espaço vazio e geometria pura: as linhas verticais da telha contra o desenho orgânico da sombra.

LUZ: fim de tarde, sol baixo e lateral, luz quente sobre o branco e sombra nítida e azulada.

PESSOAS: nenhuma.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão. Cor contida: branco quente, cinza, sombra azulada, verde-palha. Grão fino de filme. Sem HDR, sem saturação, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
REGRAS: zero vermelho, laranja ou rosa. Nenhum texto, logotipo ou marca d'água.
```

### 3.2 Apartamentos (Bracerum Residence)

Dados dos folders: 67 torres e 1.452 apartamentos de 1, 2 e 3 quartos (48–97 m²), mais as
coberturas duplex de 194 m² com terraço gourmet e pergolado. Varanda com churrasqueira, ar-condicionado
split, porcelanato e **praia artificial entre as torres**.

**A1 — A torre vista de baixo** (gramática da foto 5). Anexar `ref-A-torre-residence.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura de uma torre residencial do Bracerum Residence, condomínio do Bracerum Park, em Villeta, Paraguai.

A IMAGEM ANEXADA mostra a torre aprovada: pilotis com garagem no térreo, cinco andares de reboco branco com faixas verticais de pedra bege, varandas recuadas emolduradas por painéis de tijolinho aparente e guarda-corpos metálicos escuros, e um pergolado de madeira com plantas na cobertura. Mantenha essa arquitetura e esses materiais. O tijolinho deve ter um tom terroso, caramelo-escuro (não laranja). Não copie o estilo de render.

CENA: a quina da torre, vista do jardim, de baixo para cima. A torre sobe na diagonal como uma flecha no céu e o ritmo das varandas se repete até o pergolado da cobertura, de onde caem plantas pendentes.

CÂMERA: grande-angular de 16 mm, câmera no chão apontada para cima (contra-plongée). As verticais convergem de propósito. f/8.

PRIMEIRO PLANO: galhos de um lapacho amarelo (ipê-amarelo) entram pelas bordas, fora de foco, e algumas flores amarelas caem pelo ar, levemente borradas pelo movimento. É o que dá vida à imagem.

LUZ: fim de tarde. O sol está quase escondido atrás da quina da torre, à direita, e produz uma pequena estrela de luz real na borda, sem flare exagerado. A fachada do lado da luz esquenta de leve e a outra fica em sombra neutra. O céu vai do azul-claro ao pêssego suave.

PESSOAS: nenhuma.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida: branco quente, pedra bege, tijolo terroso, madeira, amarelo do lapacho, céu claro. Sombras com detalhe, grão fino de filme, leve vinheta. Sem HDR, sem saturação de folheto, sem halo, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
LUGAR: Villeta, Paraguai, planície plana, clima subtropical. Nenhum morro, serra ou mar.
REGRAS: zero vermelho, laranja ou rosa — nenhuma flor vermelha ou rosa, nenhum letreiro. Nenhum texto, logotipo ou marca d'água.
```

**A2 — A varanda gourmet de frente para a praia** (gramática da foto 2). Anexar `ref-A-praia-artificial.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura da varanda gourmet de um apartamento no 3º andar do Bracerum Residence, condomínio do Bracerum Park, em Villeta, Paraguai.

A IMAGEM ANEXADA mostra a praia artificial do condomínio, que fica entre as torres: areia clara com entrada gradual na água verde-turquesa, pedras arredondadas, espreguiçadeiras de madeira e ombrelones creme no meio de um jardim tropical. É ela que se vê lá embaixo, da varanda. Não copie o estilo de render.

CENA E PLANOS:
1. Primeiro plano, cortado na borda inferior esquerda e levemente desfocado: uma poltrona de madeira com almofada de linho cru.
2. A varanda: piso de porcelanato claro, ripado de madeira escura oleada numa parede lateral e uma churrasqueira embutida revestida de pedra bege. Uma hamaca paraguaya de algodão cru, com franjas, está pendurada na diagonal entre dois ganchos. Numa mesinha de madeira, uma guampa de tereré com bombilla de metal e uma garrafa térmica.
3. O guarda-corpo de vidro com perfil metálico escuro e, na quina, um vaso com jiboia caindo.
4. Lá embaixo: a praia artificial vista de cima em diagonal, com a areia, a água e as espreguiçadeiras, entre palmeiras karanda'y e maciços tropicais.
5. Fundo: a lateral de outra torre igual, parcialmente, e o horizonte plano com a linha da mata nativa sob o céu.

CÂMERA: lente de 28 mm, de dentro da varanda, altura dos olhos sentado, verticais retas, f/8.

LUZ: tarde de sol forte, com nuvens cúmulo brancas no céu azul-claro. A cobertura da varanda projeta uma sombra nítida no piso e a água brilha lá embaixo.

PESSOAS: nenhuma. A vida está nos objetos: a hamaca, o tereré, a almofada amassada.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida: linho, madeira, pedra bege, verde da vegetação, água verde-turquesa suave (não neon). Sombras com detalhe, grão fino de filme, leve vinheta. Sem HDR, sem saturação de folheto, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
LUGAR: Villeta, Paraguai, planície totalmente plana. Nenhum morro, serra ou mar; a água é a piscina-praia do condomínio.
REGRAS: zero vermelho, laranja ou rosa — nenhuma flor vermelha ou rosa, nenhuma almofada, toalha ou ombrelone vermelho. Nenhum texto, logotipo ou marca d'água.
```

**A3 — O terraço da cobertura** (gramática das fotos 1 e 2). Anexar `estilo-1-varanda-encoberto.jpg`,
`estilo-2-pergolado-sol.jpg` e `ref-A-varanda-humanizacao.jpg`.

> Versão 2 (2026-12-16). A primeira saiu amarelada e com cara de render: madeira laranja de
> laminado novo, céu azul saturado, tudo iluminado por igual, tudo novo e alinhado, a mesa inteira
> à mostra. Esta pede um trecho menor, primeiro plano desfocado, madeira escura envelhecida, céu
> quase branco e cor neutra, e anexa as fotos de estilo do cliente.

```text
Crie uma única fotografia, formato vertical 4:5, no maior tamanho disponível. Tem que parecer uma foto de verdade, tirada por um fotógrafo de arquitetura para uma revista de alto padrão — não um render, não uma imagem de computador.

IMAGENS ANEXADAS:
1 e 2) Fotos de referência de ESTILO. Copie delas a fotografia: a cor neutra e pouco saturada, o céu claro quase branco, as sombras profundas sob o forro, o contraste entre o abrigo escuro e o exterior claro, a textura real dos materiais e o primeiro plano desfocado. Não copie os objetos, a paisagem, os morros nem as flores vermelhas delas.
3) Os materiais aprovados do Bracerum Residence: ripado vertical de madeira, banco de madeira, parede de pedra clara e caixilhos escuros. Use os materiais; não copie a pessoa nem a luz dourada.

CENA: um trecho do terraço gourmet de uma cobertura do Bracerum Residence, condomínio do Bracerum Park, em Villeta, Paraguai. Um pergolado de vigas grossas de madeira escura oleada, envelhecida pelo sol, com o topo das vigas acinzentado, cobre a cena e ocupa a faixa de cima da imagem, em sombra. Das vigas caem algumas trepadeiras (jiboia e filodendro), irregulares, com folhas de tamanhos diferentes. Embaixo, só a ponta de uma mesa longa de madeira maciça escura, cortada pela borda da imagem, com duas cadeiras fora de alinhamento: encosto e assento em corda natural grossa trançada à mão, cor areia, trama visível com fios irregulares e algumas fibras soltas, estrutura de madeira maciça escura com veios e bordas gastas. O piso é de pedra clara com manchas de água e uma ou duas folhas secas. Uma parede de pedra em lâminas cinza-bege segura a borda esquerda. O guarda-corpo é de vidro com perfil grafite fino.

PRIMEIRO PLANO: muito perto da câmera, cortado na borda inferior esquerda e bem desfocado, o braço de uma poltrona de linho cru e uma mesinha lateral de madeira com uma guampa de tereré e uma garrafa térmica de aço escovado.

FUNDO: através do vão do pergolado, a copa das árvores do condomínio, o telhado de outra torre baixa e o horizonte totalmente plano, longe, com uma linha fina de telhados brancos de galpões.

CÂMERA: lente de 35 mm, altura de uma pessoa sentada (1,1 m), verticais retas, f/5.6. Mostre menos, não mais: é um fragmento do terraço, não o terraço inteiro.

LUZ: fim de manhã claro, logo depois de uma chuva que já passou, com céu encoberto alto e luminoso, branco-perolado, e o sol aparecendo fraco por trás de nuvens finas. Luz difusa e clara; as vigas desenham no piso uma sombra listrada fraca, de contorno macio. Sob o pergolado, sombra com detalhe. Não é dia fechado de chuva nem cena escura.

PESSOAS: nenhuma.

COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado. Saturação baixa: verdes oliva e acinzentados, madeira castanho-escura, pedra cinza-bege, linho cru, grafite. Como um negativo colorido de médio formato digitalizado, com grão fino e leve vinheta. Sem HDR, sem nitidez exagerada, sem brilho de CGI, sem céu azul, sem nuvens de desenho.
IMPERFEIÇÕES REAIS: pátina na madeira, manchas de água na pedra, folhas caídas, almofada amassada, cadeiras desalinhadas. Nada novo de loja, nada posto em cena.
LUGAR: Villeta, Paraguai, planície totalmente plana. Nenhum morro, serra ou mar.
REGRAS: zero vermelho, laranja ou rosa. Nenhum texto, logotipo ou marca d'água.
```

**A3 — ajustes finos da versão 2** (16/12: a versão 2 acertou o realismo — chão molhado, madeira, cor —,
mas saiu com clima escuro de chuva e cadeiras sem textura). Colar na mesma conversa, um de cada vez:

```text
Mantenha exatamente esta imagem — mesmo enquadramento, mesma arquitetura, mesmos móveis, a água e as folhas no chão, a madeira, as plantas e a cor neutra. Mude só o clima: em vez de dia fechado de chuva, um fim de manhã claro, com céu encoberto alto e luminoso, branco-perolado, e o sol aparecendo fraco por trás das nuvens finas. Mais luz em toda a cena (cerca de um ponto de exposição a mais), uma sombra listrada fraca e macia do pergolado no piso, o horizonte mais nítido e menos enevoado e a vegetação um pouco mais viva, ainda em verdes naturais. O chão continua molhado, como logo depois de uma chuva que já passou. Sem tom amarelado, sem céu azul forte, sem aspecto de render.
```

```text
Mantenha exatamente esta imagem e mude só as cadeiras. Encosto e assento em corda natural grossa trançada à mão, cor areia: trama bem visível, fios com leve irregularidade, algumas fibras soltas e sombra entre os fios. Estrutura em madeira maciça escura com veios aparentes e quinas gastas pelo uso. Almofada do assento em linho cru, com amassados e costura aparente. Mesma luz, mesma cor, e todo o resto idêntico.
```

**A3 — corrigir a imagem que já saiu** (colar na mesma conversa, antes de tentar a versão 2):

```text
Refaça esta imagem como uma fotografia de verdade de revista de arquitetura, e não um render. Mantenha o pergolado, a mesa e a vista, mas:
- balanço de branco neutro, sem nenhum tom amarelado ou alaranjado;
- madeira bem mais escura, castanho-escura, envelhecida e acinzentada no topo das vigas, com variação entre as peças — nada de madeira laranja de laminado;
- céu claro, encoberto, quase branco — tire o azul forte e as nuvens de desenho;
- luz difusa de céu encoberto: sombras do pergolado fracas e macias, e sombra profunda embaixo dele;
- saturação baixa, verdes acinzentados, grão fino de filme;
- imperfeições reais: manchas de água no piso, folhas secas, cadeiras um pouco desalinhadas, almofada amassada;
- aproxime a câmera: mostre só a ponta da mesa e ponha em primeiro plano, desfocado, o braço de uma poltrona de linho com a guampa de tereré numa mesinha.
```

**A4 — A praia entre as torres, vista da água** (gramática da foto 6). Anexar `ref-A-praia-artificial.jpg` e `ref-A-torre-residence.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial do Bracerum Residence, condomínio do Bracerum Park, em Villeta, Paraguai, ao entardecer.

IMAGENS ANEXADAS: (1) a praia artificial aprovada, com areia clara, entrada gradual na água, pedras arredondadas, espreguiçadeiras e ombrelones creme; (2) a torre residencial aprovada, com reboco branco, faixas de pedra bege, varandas com tijolinho terroso e pergolado na cobertura. Mantenha as duas arquiteturas. Não copie o estilo de render.

CENA: a praia artificial vista do lado oposto, com a câmera quase na superfície da água. A água parada ocupa a metade de baixo da imagem, como um espelho, refletindo o céu e as torres. Depois dela vêm a faixa de areia clara com duas espreguiçadeiras e um ombrelone fechado, pedras e maciços tropicais com palmeiras karanda'y. Atrás, duas torres do Residence: uma no terço direito, inteira, e outra cortada na borda. As janelas começam a acender.

CÂMERA: teleobjetiva de 70 mm, a 40 cm da água, o que comprime as torres e a praia. Horizonte baixo e muito espaço de céu e de água.

LUZ: o último sol do dia, uns quinze minutos antes do pôr do sol, vindo de lado. Ele dá um calor leve, quase neutro, à pedra da fachada e ilumina a copa das palmeiras (reboco branco-gelo, não laranja); as janelas começam a acender com luz âmbar. O céu é limpo, em gradiente suave do azul-claro, em cima, a um creme claro junto à linha das árvores, com dois ou três fiapos de nuvem. Na beira da areia a água rasa fica verde-água clara e transparente; mais ao fundo, espelho escuro com os reflexos.

ESCALA E VIDA: uma única pessoa, pequena, sentada na beira da areia com os pés na água, de costas. Ou, em vez dela, uma garça-branca parada na água rasa.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida: azul profundo, dourado suave, branco quente, verde escuro e a água verde-azulada calma (não turquesa neon). Grão fino de filme, leve vinheta. Sem HDR, sem saturação de folheto, sem halo, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
LUGAR: Villeta, Paraguai, planície totalmente plana. Nenhum morro, serra, mar ou praia oceânica. A água é a piscina-praia do condomínio.
REGRAS: zero vermelho, laranja ou rosa. Nenhum texto, logotipo ou marca d'água.
```

**A4 — mais vida e cor** (16/12: a primeira saiu certa no realismo e no reflexo, mas apagada — céu cinza,
fachada sem sol, sem gente). Colar na mesma conversa:

```text
Mantenha exatamente este enquadramento, as torres, a praia, a garça e o reflexo na água. Dê mais vida e cor, mas com a contenção de uma foto de revista de arquitetura — nada de HDR nem cores de folheto:
- LUZ: troque o fim de tarde cinza pelo último sol do dia, quinze minutos antes do pôr do sol, vindo da direita e baixo. Ele dá um calor leve, quase neutro, à pedra da fachada, desenha sombras longas e ilumina a copa das palmeiras. Reboco continua branco-gelo, não laranja. A face das torres que não pega sol fica em sombra azulada suave.
- CÉU: limpo, em gradiente do azul-claro, em cima, a um creme claro junto à linha das árvores, com dois ou três fiapos finos de nuvem. Nada de céu rosa, laranja ou dourado.
- ÁGUA: na beira da areia, água rasa verde-água clara e transparente, mostrando o fundo de areia; mais longe, o espelho escuro com os reflexos das torres, levemente quebrados por uma ondulação suave.
- VEGETAÇÃO: verdes mais vivos onde o sol bate, e um ipê-amarelo (lapacho) florido entre as duas torres, como único ponto de cor forte.
- VIDA: mais janelas e varandas acesas em âmbar; o ombrelone aberto, creme; uma toalha verde-sálvia dobrada numa espreguiçadeira; uma mulher de vestido de linho claro sentada na beira da areia, de costas, com os pés na água; e uma criança de chapéu, pequena, ao lado dela. A garça continua.
- Mantenha a cor natural, o grão fino de filme e a cara de foto de verdade. Zero vermelho, rosa ou laranja forte.
```

> **16/12 — resultado do ajuste acima:** veio com vida, mas tudo alaranjado (o reboco branco saiu
> RGB ≈ 177/136/93) e o reflexo não batia com o prédio (andares e janelas diferentes, ombrelone
> deslocado). As palavras "mel" e "dourado-pêssego" foram trocadas acima. A imagem foi corrigida fora
> do gerador com os scripts de `tratamento/`: `corrigir_cor.py` (tira saturação dos laranjas, branco
> neutro, pretos levemente levantados) e `refazer_reflexo.py` (espelha a cena acima da linha d'água,
> com ondulação suave e tom de água). Uso: `python3 tratamento/corrigir_cor.py entrada.webp cor.jpg`
> e `python3 tratamento/refazer_reflexo.py cor.jpg final.jpg <linha d'água em px>`.
> Versão mais quente (pedido de 16/12): `python3 tratamento/aquecer.py final.jpg quente.jpg 0.6` (ou `1.0`)
> esquenta só meios-tons e luzes, para creme e não para laranja, e deixa as sombras neutras.
> Antes do `aquecer.py`, o `corrigir_cor.py` rodou mais brando (dessaturação dos laranjas 0,45, branco 0,4).

**A5 — Chegada pelos pilotis** (gramática da foto 3). Anexar `ref-A-torre-residence.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura da chegada a uma torre do Bracerum Residence, condomínio do Bracerum Park, em Villeta, Paraguai.

A IMAGEM ANEXADA mostra a torre aprovada, apoiada em pilotis com garagem no térreo. Mantenha os materiais (reboco branco, pedra bege, madeira e metal escuro). Não copie o estilo de render.

CENA: o caminho de pedestres que atravessa o térreo sob a torre, visto exatamente pelo eixo. O teto baixo é forrado de ripado de madeira escura oleada, com as ripas correndo na direção do ponto de fuga. Dos dois lados há pilares de concreto aparente claro em ritmo e floreiras baixas embutidas com filodendros e samambaias. À direita, a porta de vidro do hall, com caixilho escuro e luz interna quente. O piso é de pedra clara com junta fina. No fim do túnel, a abertura emoldura o jardim ensolarado da praia artificial: palmeiras karanda'y e um brilho de água.

CÂMERA: lente de 24 mm tilt-shift, no eixo exato, a 1,5 m do chão, simetria rigorosa, verticais retas, f/8.

LUZ: fim de tarde. Um raio de sol baixo entra de lado e risca o piso. O túnel fica em meia-luz e o fundo claro e quente.

PESSOAS: nenhuma. Uma bicicleta encostada num pilar é o único sinal de vida.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida: madeira, concreto claro, pedra, verde. Sombras profundas com detalhe, grão fino de filme, leve vinheta. Sem HDR, sem saturação, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
REGRAS: zero vermelho, laranja ou rosa. Nenhum texto, logotipo, número ou marca d'água.
```

**A6 — O apartamento por dentro** (interior). Anexar `ref-A-varanda-humanizacao.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de interiores de um apartamento de 2 quartos do Bracerum Residence, condomínio do Bracerum Park, em Villeta, Paraguai.

A IMAGEM ANEXADA mostra os materiais aprovados (ripado de madeira escura oleada, pedra clara, caixilhos escuros) e o tom de humanização que o cliente gostou. Use os materiais. Não copie a pessoa nem o estilo de render.

CENA: o living integrado visto da cozinha, em direção à varanda. O piso é de porcelanato grande, cinza-claro e fosco. Há um sofá de linho cru baixo, mesa de centro de madeira maciça, um tapete de lã natural, uma luminária de piso de papel de arroz e um vaso de cerâmica com um galho seco. A porta de correr de vidro, com perfil escuro e piso a teto, está toda aberta para a varanda, onde se vê a churrasqueira em pedra e o guarda-corpo de vidro. Lá fora, a copa das palmeiras e um pedaço da praia artificial. O ar-condicionado split é discreto, branco, na parede lateral.

CÂMERA: lente de 24 mm, a 1,3 m do chão, verticais retas, f/8. Composição de um ponto, pelo eixo da sala até a varanda.

LUZ: só luz natural, fim de tarde. O sol baixo entra pela varanda em faixas longas sobre o piso e o sofá; o fundo da sala fica em penumbra quente.

PESSOAS: nenhuma. Sobre a mesa, uma guampa de tereré e um livro aberto; uma manta de algodão jogada no braço do sofá.

ESTILO FOTOGRÁFICO: fotografia de interiores editorial, de revista de alto padrão. Cor contida: linho, madeira, cinza-claro, verde lá fora. Sombras com detalhe, grão fino de filme. Sem HDR, sem aspecto de CGI, sem decoração de catálogo.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
REGRAS: zero vermelho, laranja ou rosa (nenhuma almofada, objeto ou flor vermelha). Nenhum texto, logotipo, quadro com letras ou marca d'água.
```

### 3.3 Casas (Bracerum Resort, condomínio de casas)

Dados dos folders: lotes a partir de 600 m², casas contemporâneas de dois pavimentos com living
integrado, cozinha gourmet, piscina, deck e suítes; lago com deck circular, Bracerum Club e
piscina-praia.

**C1 — A fachada através das folhas** (gramática da foto 4). Anexar `ref-C-casa-fachada.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura de uma casa contemporânea do Bracerum Resort, condomínio fechado do Bracerum Park, em Villeta, Paraguai.

A IMAGEM ANEXADA mostra a casa aprovada: dois pavimentos com volumes em concreto/pedra texturizada bege-acinzentada, uma laje em balanço profunda cobrindo a garagem, um painel alto de ripado vertical de madeira escura, guarda-corpo de vidro na varanda de cima, caixilhos escuros e um muro baixo de pedra. Mantenha essa arquitetura e esses materiais. Não copie o estilo de render nem os carros.

CENA: a casa vista da calçada do condomínio, através do jardim. O volume de cima e a laje em balanço ficam no terço do meio da imagem, meio encobertos pela vegetação, e a casa parece pousada no jardim.

PLANOS:
1. Primeiro plano: uma massa escura e desfocada de folhas de timbó fecha o canto superior esquerdo e um galho fino atravessa o céu.
2. Embaixo, nítido: o jardim da frente em camadas — capins nativos, agaves, ave-do-paraíso branca, samambaias e o muro de pedra — com pedrisco claro.
3. Meio: a casa, com a textura da parede revelada pela luz rasante e o ripado escuro.
4. Fundo: copa de árvores e céu claro com poucas nuvens.

CÂMERA: lente de 35 mm, altura dos olhos, verticais retas, f/8.

LUZ: nascer do sol, luz baixa e lateral vinda da esquerda. O sol aquece só a borda da laje; o resto fica em meia-luz neutra, sem tom amarelado. A janela do living tem uma luz interna suave.

PESSOAS: nenhuma. Nenhum carro, ou no máximo um carro cinza parcialmente visível sob a laje.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida: bege-acinzentado, madeira escura, verdes oliva e sálvia, céu claro. Sombras com detalhe, altas-luzes que estouram de leve, grão fino de filme, leve vinheta. Sem HDR, sem saturação de folheto, sem flare artificial, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
LUGAR: Villeta, Paraguai, planície totalmente plana, clima subtropical. Nenhum morro, serra ou mar. Solo bege-acinzentado.
REGRAS: zero vermelho, laranja ou rosa. Nenhuma flor vermelha ou rosa. Nenhum texto, logotipo, número de casa ou marca d'água.
```

**C1-BMW — A fachada através das folhas, com o BMW na entrada (convite do evento com a BMW, 16/12).**
Anexar `ref-C-casa-fachada.jpg` + `estilo-4` (jardim em camadas) + **uma foto oficial do carro** (foto de
imprensa da BMW, de frente em três quartos), que segura a grade, os faróis e as proporções; sem ela o
gerador inventa a frente. Antes do prompt: "a foto do carro serve só para o desenho do carro".
Carro: **BMW 330i 2025** (Série 3 sedã), confirmado pelo cliente em 16/12. O pedido original era
"350i", que não existe na linha 2025.
**Zero vermelho vale para o carro também**: cinza, preto ou branco, nunca vermelho. O emblema que sai
da IA costuma vir deformado: no convite final, a BMW deve aprovar a imagem e o emblema pode ser
trocado pelo oficial na edição.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura de uma casa contemporânea do Bracerum Resort, condomínio fechado do Bracerum Park, em Villeta, Paraguai, com um BMW estacionado na entrada. A imagem vai ser a capa de um convite de evento.

A PRIMEIRA IMAGEM ANEXADA mostra a casa aprovada: dois pavimentos com volumes em concreto/pedra texturizada bege-acinzentada, uma laje em balanço profunda cobrindo a garagem, um painel alto de ripado vertical de madeira escura, guarda-corpo de vidro na varanda de cima, caixilhos escuros e um muro baixo de pedra. Mantenha essa arquitetura e esses materiais. Não copie o estilo de render nem os carros dessa imagem.

O CARRO: um BMW 330i 2025, sedã da Série 3 (geração G20 reestilizada), cor cinza Brooklyn metálico, rodas de liga escuras, faróis de LED finos com a assinatura em L acesa. Siga a foto do carro anexada para a grade duplo rim, os faróis, os vincos do capô e as proporções: carro real, de fábrica, sem modificação, sem nada inventado. O emblema BMW aparece pequeno e correto no capô e na grade. Placa lisa, sem letras nem números.

CENA: a casa vista da calçada do condomínio, através do jardim. O carro está parado no acesso de pedrisco claro, diante da garagem, logo abaixo da laje em balanço, de frente em três quartos para a câmera, rodas dianteiras levemente esterçadas. Carro e casa formam um conjunto só: o carro ocupa o terço de baixo e a largura do meio da imagem, nítido, e a casa sobe atrás dele. O terço de cima é céu claro e calmo, sem elementos, para receber o texto do convite.

PLANOS:
1. Primeiro plano: uma massa escura e desfocada de folhas de timbó entra só pela borda esquerda e um capim alto desfocado passa no canto de baixo à direita, sem cobrir o carro.
2. Jardim nítido em camadas dos dois lados do acesso: capins nativos, agaves, ave-do-paraíso branca, samambaias e o muro baixo de pedra.
3. Meio: o carro e a casa, com a textura da parede revelada pela luz rasante e o ripado escuro.
4. Fundo: copa de árvores baixa e o céu claro ocupando todo o terço de cima.

CÂMERA: lente de 35 mm, um pouco abaixo da altura dos olhos (1,20 m), verticais retas, f/8, carro e casa em foco.

LUZ: fim de tarde, logo depois do pôr do sol, céu ainda claro e pálido. A luz ambiente é suave e neutra; o living e o forro da laje têm luz interna branca e suave, que cai sobre o teto do carro. A pintura cinza do carro reflete com nitidez a laje, o ripado e o céu. Faróis com a assinatura de LED acesa, discreta. Nenhum tom amarelado ou alaranjado.

PESSOAS: nenhuma.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário nem foto de catálogo de carro. Cor contida: bege-acinzentado, madeira escura, cinza do carro, verdes oliva e sálvia, céu claro. Sombras com detalhe, altas-luzes que estouram de leve, grão fino de filme, leve vinheta. Sem HDR, sem saturação de folheto, sem flare artificial, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas no pedrisco e perto dos pneus. O carro está limpo, mas é um carro real fotografado, não um modelo 3D.
LUGAR: Villeta, Paraguai, planície totalmente plana, clima subtropical. Nenhum morro, serra ou mar. Solo bege-acinzentado.
REGRAS: zero vermelho, laranja ou rosa — inclusive no carro, nas lanternas visíveis e nas flores. Nenhum texto, número de casa ou marca d'água. A única marca na imagem é o emblema BMW no próprio carro.
```

Ajustes do C1-BMW (na mesma conversa, um por vez):
- Carro em outra cor: "Troque só a cor do carro para preto safira metálico (ou branco mineral metálico). Mantenha todo o resto."
- Carro deformado: "Refaça só o carro seguindo exatamente a foto do carro anexada: grade, faróis, para-choque e rodas. Mantenha a casa, a luz e o enquadramento."
- Pouco espaço para o texto: "Abaixe a câmera e afaste o enquadramento para que o terço de cima seja só céu claro e liso. Mantenha o resto."
- Convite horizontal: "Refaça a mesma foto em formato horizontal 3:2, com o carro e a casa no terço da direita e céu e jardim calmos à esquerda para o texto."

**C2 — A varanda coberta depois da chuva** (gramática da foto 1). Anexar `ref-C-casa-fachada.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura da varanda de uma casa contemporânea do Bracerum Resort, condomínio fechado do Bracerum Park, em Villeta, Paraguai.

A IMAGEM ANEXADA mostra a casa aprovada (volumes em concreto/pedra texturizada bege-acinzentada, ripado de madeira escura, laje em balanço, caixilhos escuros). Mantenha os materiais. Não copie o estilo de render.

CENA: a varanda que corre ao longo da casa, de frente para a piscina e o jardim, vista de uma ponta. O deck é de réguas estreitas de cumaru, molhadas e brilhando depois da chuva. O forro é de réguas de madeira escura oleada. Pilares de aço bronze-escuro, muito finos, se repetem em ritmo à direita. À esquerda há uma parede revestida de pedra natural em lâminas cinza. No fim da varanda, duas espreguiçadeiras de madeira e uma mesinha lateral. Além delas, a borda da piscina e o jardim.

CÂMERA: lente de 24 mm, altura dos olhos, verticais retas, f/8. Perspectiva de um ponto: deck, forro e pilares convergem para o fim da varanda.

PLANOS: o forro escuro ocupa o terço de cima e emoldura a cena. À direita, colado ao deck, há um canteiro baixo com pedrisco escuro, bananeiras ornamentais, ave-do-paraíso branca, helicônias só verdes e costela-de-adão. No recorte claro do fundo aparecem o gramado, palmeiras karanda'y e o céu.

LUZ: manhã encoberta logo depois da chuva, luz difusa e suave. O céu estoura quase em branco, o forro fica em sombra com detalhe e o deck reflete o céu.

PESSOAS: nenhuma.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida: madeira escura oleada, pedra cinza, bronze-escuro, verdes oliva, céu claro. Sombras profundas com detalhe, grão fino de filme, leve vinheta. Sem HDR, sem saturação, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
LUGAR: Villeta, Paraguai, planície totalmente plana. Nenhum morro, serra ou mar no fundo.
REGRAS: zero vermelho, laranja ou rosa — nenhuma helicônia vermelha. Nenhum texto, logotipo ou marca d'água.
```

**C3 — Piscina, pergolado e hamaca** (gramática da foto 2). Anexar `ref-C-casa-fachada.jpg` e `ref-C-clube-piscina.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura da área da piscina de uma casa do Bracerum Resort, condomínio fechado do Bracerum Park, em Villeta, Paraguai.

IMAGENS ANEXADAS: (1) a casa aprovada (concreto/pedra texturizada bege-acinzentada, ripado de madeira escura, caixilhos escuros); (2) a cobertura de madeira e o balcão de pedra do clube, como referência dos materiais do pergolado. Mantenha os materiais. Não copie o estilo de render.

CENA E PLANOS:
1. Primeiro plano, cortado na borda inferior esquerda e perto da câmera: uma poltrona de madeira com almofada de linho cru, levemente desfocada.
2. Uma piscina retangular de borda de pedra clara, com água calma que reflete o pergolado, as plantas e o céu.
3. Do outro lado da piscina, sob um pergolado de vigas de madeira, uma hamaca paraguaya de algodão cru com franjas, pendurada, com duas almofadas de linho. O piso é de pedra calcária clara. Das vigas caem jiboias e filodendros em vasos suspensos.
4. Ao fundo, o muro do lote coberto de vegetação, com bananeiras, ave-do-paraíso branca, palmeiras karanda'y e a copa de uma mangueira. Atrás do muro, só céu.

CÂMERA: lente de 28 mm, altura dos olhos sentado, verticais retas, f/8.

LUZ: tarde de sol forte com nuvens cúmulo brancas. O pergolado desenha sombras listradas nítidas no piso e a água brilha.

PESSOAS: nenhuma. Numa mesinha ao lado da poltrona, uma guampa de tereré com bombilla e uma térmica.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida: linho, madeira, pedra clara, verdes, água verde-azulada calma. Sombras profundas com detalhe, grão fino de filme, leve vinheta. Sem HDR, sem saturação de folheto, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
LUGAR: Villeta, Paraguai, planície totalmente plana. Nenhum morro, serra ou mar atrás do muro.
REGRAS: zero vermelho, laranja ou rosa — nenhuma flor vermelha ou rosa. Nenhum texto, logotipo ou marca d'água.
```

**C4 — O lago ao amanhecer** (gramática da foto 6). Anexar `ref-C-lago-deck.jpg` e `ref-C-casa-fachada.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial do lago do Bracerum Resort, condomínio fechado do Bracerum Park, em Villeta, Paraguai, ao amanhecer.

IMAGENS ANEXADAS: (1) o lago aprovado, com o passeio de pedra e o deck circular de madeira sobre a água; (2) a casa contemporânea aprovada, que aparece pequena na outra margem. Mantenha os dois. Não copie o estilo de render nem as pessoas.

CENA: o lago calmo como um espelho, com uma névoa baixa sobre a água. A água ocupa a metade de baixo da imagem. O deck circular de madeira, com guarda-corpo de cabos e passarela, entra pela esquerda até o centro. Na outra margem, uma fileira de casas contemporâneas baixas entre palmeiras karanda'y e árvores, com uma ou duas janelas ainda acesas. As silhuetas das palmeiras e das casas se refletem na água.

CÂMERA: teleobjetiva de 85 mm, a 1 m da margem, que comprime os planos. Horizonte baixo e muito espaço de céu e de água.

LUZ: nascer do sol em contraluz, com o sol baixo atrás das casas da outra margem, encoberto pela névoa. Luz dourada e difusa e céu do creme ao azul-claro.

VIDA: uma garça-branca parada na água rasa, em primeiro plano à direita. No deck, no máximo uma pessoa pequena, sentada, de costas, com uma caneca.

ESTILO FOTOGRÁFICO: fotografia editorial de paisagem e arquitetura, de revista de alto padrão, não render publicitário. Cor contida: creme, dourado suave, verde escuro, madeira, água prateada. Grão fino de filme, leve vinheta. Sem HDR, sem saturação, sem halo, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
LUGAR: Villeta, Paraguai, planície totalmente plana. Nenhum morro, serra ou mar.
REGRAS: zero vermelho, laranja ou rosa. Nenhum texto, logotipo ou marca d'água.
```

**C4 verão — O lago do Resort numa tarde de verão** (17/12). O C4 ao amanhecer saiu certo na composição,
mas o cliente achou o clima "péssimo" — frio, névoa, cinza. Para o Resort ele quer **verão, resort, calor, vida**,
no clima de duas referências que mandou (um living com sol entrando e céu azul; uma torre ao sol com céu azul
profundo). Recortes sem texto: `clima-1-interior-luz.jpg` e `clima-2-torre-ceu-azul.jpg` (enviados à parte,
fora do repositório, como os `estilo-*`). **Este prompt troca a linha REALISMO E COR pela CLIMA VERÃO**: céu azul,
sol alto e branco, cor viva mas natural. O laranja de antes vinha de luz baixa e dourada; com sol alto ele não aparece.
Anexar: a imagem do C4 que já saiu (composição), `ref-C-lago-deck.jpg`, `clima-1` e `clima-2`. Antes do prompt:
"a primeira imagem é só a composição; as duas últimas são só o clima, a luz e a cor — ignore os prédios, a montanha e os móveis delas".

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto do lago do Bracerum Resort, condomínio fechado de casas do Bracerum Park, em Villeta, Paraguai, numa tarde quente de verão. A foto tem que dar vontade de estar lá: calor, água, sol, gente aproveitando.

IMAGENS ANEXADAS: (1) a foto que já fizemos deste lago — mantenha a composição: o deck circular de madeira com guarda-corpo de cabos entrando pela esquerda, a árvore no centro do deck, o passeio de pedra no canto de baixo à esquerda, as casas contemporâneas baixas na outra margem entre palmeiras, a garça na água à direita. Mude só o clima, a luz, a cor e a vida. (2) o lago aprovado do folder, para a forma do deck e da margem. (3) e (4) servem só para o clima, a luz e a cor: céu azul limpo, sol forte, ambiente claro e quente. Ignore os prédios, a montanha e os móveis dessas duas.

CENA: o mesmo enquadramento, sem névoa nenhuma. A água do lago é limpa, verde-azulada clara junto à margem e azul mais profundo no meio, com leve brilho do sol e pequenas ondulações; os reflexos das palmeiras e das casas continuam, mais quebrados. Na outra margem, uma faixa de areia clara com dois ou três guarda-sóis de lona creme e espreguiçadeiras de madeira em frente às casas. As casas ao sol, com as paredes claras, o ripado de madeira e as portas de vidro abertas para o lago.

VIDA (pouca gente, pequena na imagem, natural, ninguém posando para a câmera):
- No deck, um casal de roupa leve de verão, sentado no banco curvo, rindo, com uma guampa de tereré e uma garrafa térmica.
- Na água, ao fundo, alguém remando um stand-up paddle e duas crianças brincando na água rasa perto da areia.
- Na margem oposta, uma ou duas pessoas deitadas nas espreguiçadeiras, sob os guarda-sóis.
- A garça-branca continua parada na água rasa em primeiro plano, à direita.

CÂMERA: 50 mm, a 1,5 m da margem, horizonte no terço do meio, verticais retas, tudo nítido do deck às casas (f/8).

LUZ: meio da tarde de verão, por volta das 15h, sol alto e forte vindo da direita e de trás da câmera, luz branca e limpa. Sombras curtas e nítidas sob a árvore, nas tábuas do deck e embaixo dos guarda-sóis. Brilho do sol na água. Céu azul profundo e limpo, mais claro junto ao horizonte, com alguns cúmulos brancos de verão bem acima das casas.

ESTILO FOTOGRÁFICO: fotografia de lifestyle e arquitetura de resort, de revista de viagem de alto padrão. Ensolarada, viva e convidativa, mas crível: parece uma foto real tirada num dia bonito, não um render de folheto. Grão fino, nitidez natural. Sem HDR, sem halo, sem flare artificial, sem aspecto de CGI.
CLIMA VERÃO: cor viva mas natural: azul do céu e da água, verdes vivos e variados das palmeiras e da vegetação (do verde-claro ao verde-escuro), areia clara quase branca, madeira natural em tom médio, paredes brancas e bege. Balanço de branco neutro de sol do meio da tarde: nada amarelado, nada alaranjado, nada dourado de fim de tarde. Contraste de dia de sol, sombras definidas mas com detalhe. Pequenas imperfeições reais: folhas no deck, uma toalha jogada no banco, marcas de pés molhados nas tábuas.
LUGAR: Villeta, Paraguai, planície totalmente plana, verão subtropical. Nenhum morro, serra ou mar: é um lago dentro do condomínio. Palmeiras karanda'y e ipês com folhas verdes.
REGRAS: zero vermelho, laranja ou rosa — nas roupas, nos guarda-sóis, nas boias, nas flores e no céu. Roupas e objetos em branco, creme, bege, azul-marinho, verde-oliva. Nenhum texto, logotipo ou marca d'água.
```

**Bloco CLIMA VERÃO para os outros ambientes do Resort e do Residence** (se o cliente quiser o mesmo clima): troque
a linha LUZ por "meio da tarde de verão, sol alto e forte, luz branca e limpa, céu azul profundo com alguns cúmulos"
e a linha REALISMO E COR pela linha CLIMA VERÃO acima. Anexe `clima-1` (interiores) ou `clima-2` (exteriores).

Ajustes do C4 verão (na mesma conversa, um por vez):
- Saturado demais / cara de folheto: "Mantenha tudo, mas deixe a cor 15% mais contida, como uma foto real de revista. O céu continua azul."
- Gente demais ou posando: "Deixe só o casal no deck e uma pessoa no paddle. Ninguém olha para a câmera."
- Amarelou: "Corrija só o balanço de branco: sol branco do meio da tarde, sem nenhum tom amarelo ou dourado."

**C4 — só o clima (edição, 17/12).** O "C4 verão" acima **foi reprovado**: a lista de VIDA e o texto longo
fizeram o gerador inventar a cena (gente demais, paddle, objetos estranhos). O cliente quer **a mesma foto,
só com outro clima**, no estilo de uma imagem que ele mandou: céu azul limpo em degradê, sol recém-nascido
aquecendo de leve o horizonte atrás das casas, névoa rala sobre a água, janelas acesas, garça e uma pessoa só.
Lição: **para trocar o clima, editar a foto aprovada com um prompt curto que só fala de luz e céu** — nada de
cena, pessoas ou objetos novos. Anexar (1) a foto aprovada do lago e (2) a imagem de clima do cliente.

```text
Edite a PRIMEIRA imagem anexada. Mantenha absolutamente tudo igual: enquadramento, deck, árvore, casas, palmeiras, garça, a única pessoa sentada, plantas, pedras, folhas, texturas da madeira e da pedra, reflexos e sombras. Não acrescente nem tire nada. Não acrescente pessoas.

Mude só o clima e a luz, como na SEGUNDA imagem anexada:
- Céu limpo e sem nuvens, num degradê de azul: mais profundo no alto e azul-claro perto do horizonte, com um brilho quente e suave só na faixa logo atrás das árvores, onde o sol acabou de nascer.
- A névoa fica bem rala, só um véu baixo rente à água ao fundo; o resto do lago fica limpo.
- A água reflete o azul do céu e as palmeiras, calma, com a ondulação em volta da garça.
- Luz de sol baixo e real vindo de trás das casas: contraluz suave, bordas iluminadas nas copas e no guarda-corpo, frente das coisas em meia-luz com detalhe. Duas ou três janelas das casas acesas em luz quente.
- Cor natural de foto real, como câmera de médio formato: sem saturação exagerada, sem laranja, sem HDR, sem aspecto de render.
```

Se ainda vier cinza ou frio, na mesma conversa: "Mantenha tudo e deixe o céu mais azul e limpo, como na segunda imagem."
Se vier alaranjado: "Mantenha tudo e tire o tom alaranjado: o brilho quente fica só na faixa do horizonte, o resto é luz neutra."

**C5 — O living aberto para o jardim** (interior). Anexar `ref-C-casa-fachada.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de interiores de uma casa contemporânea do Bracerum Resort, condomínio fechado do Bracerum Park, em Villeta, Paraguai.

A IMAGEM ANEXADA mostra a casa aprovada por fora (concreto/pedra texturizada bege-acinzentada, ripado escuro, caixilhos escuros). Use os mesmos materiais por dentro. Não copie o estilo de render.

CENA: o living integrado com a cozinha gourmet, visto do fundo da sala em direção ao jardim. O pé-direito é alto, com forro de réguas de madeira escura oleada, e o piso é de pedra clara fosca. Há uma parede de concreto texturizado, um sofá baixo de linho cru, poltronas de couro natural, uma mesa de centro de madeira maciça, um tapete de lã e uma luminária de piso. À esquerda, a ilha da cozinha em pedra clara com banquetas de madeira. Toda a parede do fundo é de portas de correr de vidro com caixilho escuro, todas abertas, e mostra o deck, a piscina e o jardim tropical com palmeiras karanda'y.

CÂMERA: lente de 24 mm, a 1,3 m do chão, verticais retas, f/8. Composição de um ponto, pelo eixo, até o jardim.

LUZ: só luz natural, fim de tarde. O sol baixo entra em faixas longas sobre o piso e o tapete; o fundo da sala fica em penumbra quente e o jardim claro.

PESSOAS: nenhuma. Sobre a mesa de centro, uma guampa de tereré e uma pilha de livros; uma manta de algodão no braço do sofá.

ESTILO FOTOGRÁFICO: fotografia de interiores editorial, de revista de alto padrão. Cor contida: linho, madeira, couro natural, concreto, verde lá fora. Sombras com detalhe, grão fino de filme. Sem HDR, sem aspecto de CGI, sem decoração de catálogo.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
REGRAS: zero vermelho, laranja ou rosa. Nenhum texto, logotipo, quadro com letras ou marca d'água.
```

**C6 — A casa vista de baixo, entre as copas** (17/12, a mesma gramática do H1 e do render SÔTA, a pedido do
cliente). A casa tem só dois pavimentos: a câmera fica colada no jardim, sob a quina da laje em balanço, e é a
laje que voa sobre a imagem. Anexar, nesta ordem: (1) `estilo-5-sota-contrapicado.jpg` (câmera e composição) e
(2) `ref-C-casa-fachada.jpg` (a casa aprovada). Antes do prompt: "a primeira imagem é só a câmera e a composição;
ignore o prédio, a cor e as placas dela".

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura de uma casa contemporânea do Bracerum Resort, condomínio fechado do Bracerum Park, em Villeta, Paraguai, vista de baixo, numa tarde de verão.

IMAGENS ANEXADAS: (1) só a câmera e a composição: vista de baixo para cima, a quina da construção no centro em perspectiva forte, copas de árvores desfocadas fechando as bordas, o sol estourando entre as folhas de um lado. Ignore o prédio, as cores e as placas dessa imagem. (2) mostra a casa aprovada: dois pavimentos com volumes em concreto/pedra texturizada bege-acinzentada, uma laje em balanço profunda, um painel alto de ripado vertical de madeira escura, guarda-corpo de vidro na varanda de cima, caixilhos escuros e um muro baixo de pedra. Mantenha essa arquitetura e esses materiais. Não copie o estilo de render nem os carros.

CENA: a câmera está no chão do jardim da frente, junto à quina da casa, olhando para cima. A laje em balanço avança sobre a câmera e corta o céu na diagonal, com a borda fina e o forro de madeira visíveis por baixo. O ripado escuro sobe ao lado, até a varanda de cima, onde o guarda-corpo de vidro reflete o céu. Na varanda de cima, uma cortina de linho branca sai um pouco para fora com o vento e uma hamaca paraguaia branca de franjas aparece de lado. Nenhuma pessoa.

PLANOS:
1. Primeiro plano: copas desfocadas entram pelo canto de cima à esquerda e pela borda direita — folhas verdes grandes, bem fora de foco. Duas ou três folhas soltas caem no ar, desfocadas.
2. Embaixo, nítidos: folhas de bananeira, costela-de-adão e capins do jardim, e o topo do muro de pedra, entrando pela borda de baixo.
3. Meio: a casa, nítida, com a textura da pedra, as juntas, o ripado e o forro da laje.
4. Fundo: céu de verão.

CÂMERA: grande-angular de 24 mm, quase no chão, apontada para cima, perspectiva forte e intencional (as verticais convergem), f/8 na casa.

LUZ: fim de tarde de verão, sol ainda alto o bastante para o céu ficar azul. O sol fica atrás da copa da direita e estoura entre as folhas, com um brilho real de lente, pequeno. A quina da casa pega o sol de lado: uma face clara, quente de leve, e a outra em sombra azulada com detalhe. O forro sob a laje fica em sombra, com o reflexo suave da luz do jardim. O céu é um degradê natural, azul mais profundo no alto e azul-claro junto ao sol.

ESTILO FOTOGRÁFICO: foto de arquitetura de revista de alto padrão, não render publicitário. Ensolarada e viva, mas crível. Grão fino, leve vinheta. Sem HDR, sem halo, sem aspecto de CGI.
CLIMA E COR: verão real: céu azul, verdes vivos e variados, pedra bege-acinzentada, madeira escura envelhecida, nunca laranja nem dourada. Balanço de branco neutro: o calor da luz aparece só na face iluminada da casa, de leve; nada amarelado, nada alaranjado no conjunto. Imperfeições reais: manchas de chuva na pedra e sob a laje, folhas secas no topo do muro, variação de tom entre as réguas do ripado.
LUGAR: Villeta, Paraguai, planície totalmente plana, verão subtropical. Nenhum morro, serra ou mar. Palmeiras karanda'y podem aparecer ao fundo.
REGRAS: zero vermelho, laranja ou rosa — nas flores e no céu. Nenhuma placa, número de casa, letreiro, logotipo, texto ou marca d'água. Nenhuma pessoa.
```

Ajustes do C6: os mesmos do H1 (amarelado, casa errada — "seguindo exatamente a segunda imagem" —, mais drama).
Com uma pessoa: "Mantenha tudo e coloque uma pessoa pequena na varanda de cima, encostada no guarda-corpo, de costas."

### 3.4 Shopping (Bracerum Outlet Premium e Bracerum Market)

Dados do folder Business Center V03: Outlet a céu aberto, 1ª fase com 57 lojas, em L ao longo da
PY-19; Bracerum Market = supermercado + 12 lojas.

**S1 — A galeria coberta na hora azul** (gramática das fotos 1 e 3). Anexar `ref-S-outlet-boulevard.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura do Bracerum Outlet Premium, centro comercial a céu aberto do Bracerum Park, em Villeta, Paraguai.

A IMAGEM ANEXADA mostra a arquitetura aprovada: fachadas em pedra calcária creme, pilares revestidos de pedra bege, painéis de ripado vertical de madeira, beirais profundos forrados de madeira com spots embutidos, vitrines altas de vidro com caixilhos bronze-escuro, palmeiras e floreiras elevadas. Mantenha essa arquitetura e esses materiais. Não copie o estilo de render, nem a multidão, nem os nomes das lojas.

CENA: a galeria coberta que corre na frente das lojas, fotografada ao longo dela. O forro de madeira, com uma fileira de spots acesos, corre em perspectiva até um ponto de fuga único. À esquerda, as vitrines iluminadas por dentro, quentes, com araras e mesas de produtos neutros, uma loja depois da outra. À direita, os pilares de pedra se repetem em ritmo e, entre eles, floreiras com palmeiras e folhagens, o estacionamento arborizado e o céu. O piso é de pedra clara com brilho suave.

CÂMERA: lente de 24 mm, altura dos olhos, verticais retas, tripé, exposição longa de 2 segundos.

LUZ: hora azul, quinze minutos depois do pôr do sol. O céu fica azul-profundo e o interior das lojas e os spots, âmbar quente. É o equilíbrio entre azul e âmbar.

PESSOAS: duas ou três, borradas pelo movimento da exposição longa, andando com sacolas de papel kraft. Ninguém posando, ninguém nítido.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida: azul profundo, âmbar, pedra creme, madeira, verde escuro. Sombras com detalhe, grão fino de filme, leve vinheta. Sem HDR, sem saturação de folheto, sem halo, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
LUGAR: Villeta, Paraguai, planície totalmente plana. Nenhum morro, serra ou mar.
REGRAS: zero vermelho, laranja ou rosa — nenhuma vitrine, roupa, sacola, letreiro ou placa de liquidação vermelha. Nenhum texto legível, nome de loja, logotipo ou marca d'água.
```

**S1 v2 — A galeria com a sombra da árvore** (21/12). O S1 saiu com a galeria certa (pilares de pedra, forro de
madeira, vitrines), mas o cliente achou a cor ruim e a ambientação fake. O amarelo de dentro das lojas incomodou
muito — e a culpa era do próprio S1, que pedia vitrines "âmbar quentes" na hora azul. Nova versão: composição,
ambientação e texturas da imagem do pergolado com hamaca (C3 aprovado: objeto desfocado em primeiro plano, copa
de árvore fechando o alto, sol filtrado pelas folhas manchando o chão, materiais gastos de verdade); cor da imagem
do C1-BMW (céu azul suave, fim de tarde, verdes naturais, luz quente só no horizonte). Lojas com **luz branca
neutra**. Anexar: (1) a imagem do S1 que saiu (só a arquitetura), (2) a do pergolado e (3) a do C1-BMW. Antes do
prompt: "a primeira imagem é só a arquitetura; a segunda é a composição, a ambientação e as texturas; a terceira é a cor".

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura da galeria coberta do Bracerum Outlet Premium, no Bracerum Park, em Villeta, Paraguai, numa tarde de verão.

IMAGENS ANEXADAS: (1) só a arquitetura: galeria coberta com forro de réguas de madeira escura, pilares revestidos de pedra calcária creme, vitrines altas de vidro com caixilho escuro, painéis de ripado de madeira, piso de travertino claro, floreiras elevadas de pedra com palmeiras e costela-de-adão. Mantenha essa arquitetura. (2) a composição, a ambientação e as texturas: um objeto desfocado em primeiro plano, copa de árvore fechando o alto, sol filtrado pelas folhas manchando o chão, materiais gastos de verdade, nada novo de loja. (3) a cor: céu azul suave, fim de tarde, verdes naturais, luz quente só junto ao horizonte.

CENA: a câmera está sentada num banco da galeria, olhando ao longo dela. Primeiro plano, desfocado, no canto de baixo à esquerda: o braço de uma poltrona de madeira com uma almofada de linho e uma mesinha redonda de madeira com uma sacola de papel kraft e um copo de café. O forro de madeira e a fileira de pilares de pedra fogem em perspectiva para o fundo. À esquerda, as vitrines; à direita, entre os pilares, as floreiras, o jardim e o céu. Uma árvore grande do lado de fora (copa larga, folhas verdes médias) entra pelo alto à direita e passa por baixo da borda do forro. No fundo da galeria, uma única pessoa pequena caminha com uma sacola.

LUZ: fim de tarde de verão, sol baixo vindo da direita, atravessando a copa da árvore e os vãos entre os pilares: manchas de sol recortadas pelas folhas no piso de travertino e na base dos pilares, faixas de sombra dos pilares. O forro fica em sombra com detalhe; spots do forro apagados.
LUZ DAS LOJAS: branca e neutra, de dia, como uma loja de roupa iluminada com lâmpadas de 4000K, mais fraca que a luz de fora. Dentro das vitrines nada amarelo, nada âmbar, nada dourado: paredes brancas, roupas em cores naturais, madeira clara.

ESTILO FOTOGRÁFICO: fotografia de arquitetura de revista de alto padrão, não render. Grão fino, leve vinheta, nitidez natural de lente, primeiro plano bem desfocado (f/4). Sem HDR, sem halo, sem aspecto de CGI.
COR: como a terceira imagem: céu azul suave clareando no horizonte, verdes naturais, pedra creme, madeira escura castanha, balanço de branco neutro. Nenhum tom amarelado ou alaranjado no conjunto.
TEXTURAS E IMPERFEIÇÕES: pedra dos pilares com relevo, juntas e manchas de chuva; travertino com poros, riscos e marcas de uso; madeira do forro com variação entre as réguas; algumas folhas secas no piso; a almofada amassada.
LUGAR: Villeta, Paraguai, planície totalmente plana, sem morro nem mar.
REGRAS: nenhum texto legível, nome de loja, logotipo ou marca d'água.
```

Se as lojas ainda vierem amarelas: "Mantenha tudo e corrija só a luz de dentro das lojas: branca e neutra, 4000K, mais fraca que a luz de fora, sem nenhum tom amarelo ou âmbar."

**S2 — O pórtico de entrada, de baixo** (gramática da foto 5). Anexar `ref-S-outlet-entrada.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura da entrada principal do Bracerum Outlet Premium, no Bracerum Park, em Villeta, Paraguai.

A IMAGEM ANEXADA mostra o pórtico aprovado: volume alto revestido de pedra calcária creme, letreiro "BRACERUM OUTLET" em letras de relevo, marquise com forro de madeira e spots, caixilhos bronze-escuro e vitrines altas. Mantenha essa arquitetura. Não copie o estilo de render nem as pessoas.

CENA: o pórtico visto de muito perto e de baixo para cima. O volume de pedra sobe na diagonal contra o céu e a marquise de madeira avança por cima da câmera. No alto, o letreiro BRACERUM OUTLET, em letras de bronze escovado, em relevo sobre a pedra, escrito exatamente assim e nítido. Ao lado, um painel de ripado vertical de madeira.

CÂMERA: grande-angular de 16 mm, câmera baixa apontada para cima (contra-plongée). As verticais convergem de propósito. f/8.

PRIMEIRO PLANO: folhas de uma palmeira entram pela borda direita, fora de foco.

LUZ: fim de tarde. O sol baixo bate de lado na pedra creme e revela a textura; só a quina esquenta; a sombra fica azulada. Uma pequena estrela de luz real aparece na quina, sem flare exagerado. O céu é azul-claro com nuvens finas.

PESSOAS: nenhuma.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida: pedra creme, bronze, madeira, céu claro, verde. Sombras com detalhe, grão fino de filme, leve vinheta. Sem HDR, sem saturação, sem halo, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
REGRAS: zero vermelho, laranja ou rosa. O único texto da imagem é o letreiro BRACERUM OUTLET; nenhum outro texto, logotipo ou marca d'água.
```

**S3 — A pausa entre as lojas** (gramática das fotos 2 e 4). Anexar `ref-S-outlet-boulevard.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura de uma área de estar do Bracerum Outlet Premium, centro comercial a céu aberto do Bracerum Park, em Villeta, Paraguai.

A IMAGEM ANEXADA mostra a arquitetura aprovada do Outlet (pedra calcária creme, pilares de pedra bege, ripado de madeira, beirais forrados de madeira, vitrines altas com caixilho bronze-escuro, palmeiras e floreiras). Mantenha os materiais. Não copie o estilo de render, a multidão nem os nomes das lojas.

CENA: um recanto de estar entre as lojas. Um pergolado de vigas de madeira faz sombra sobre um banco longo de madeira maciça encostado numa floreira elevada de pedra, de onde saem filodendros, samambaias e uma palmeira. Diante dele, uma mesinha redonda de café com duas cadeiras de metal bronze-escuro, uma xícara e uma guampa de tereré. No fundo, desfocadas, as vitrines de duas lojas e um pilar de pedra.

CÂMERA: lente de 35 mm, através das plantas. Uma folhagem grande, fora de foco, ocupa a borda inferior esquerda em primeiro plano. Verticais retas, f/5.6.

LUZ: meio-dia de sol forte. As vigas do pergolado desenham sombras listradas nítidas no piso de pedra clara, no banco e na mesa. Céu azul-claro com nuvens cúmulo.

PESSOAS: no máximo uma, sentada no banco, lendo, de perfil e um pouco cortada pela folhagem.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida: pedra creme, madeira, bronze, verdes. Sombras profundas com detalhe, grão fino de filme, leve vinheta. Sem HDR, sem saturação, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
REGRAS: zero vermelho, laranja ou rosa. Nenhum texto legível, nome de loja, logotipo ou marca d'água.
```

**S4 — O Market ao entardecer** (gramática das fotos 6 e 4). Anexar `ref-S-market.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura do Bracerum Market, o supermercado com lojas do Bracerum Park, em Villeta, Paraguai.

A IMAGEM ANEXADA mostra a arquitetura aprovada: edifício térreo comprido, platibanda de concreto claro, marquise escura contínua, painéis de ripado vertical de madeira e uma fachada de vidro alta que deixa ver o interior iluminado. Mantenha essa arquitetura. Não copie o estilo de render.

CENA: o Market visto do estacionamento arborizado, em diagonal. A fachada de vidro iluminada ocupa a faixa do meio da imagem, com a luz âmbar das gôndolas e da padaria lá dentro. Na metade de baixo, o asfalto escuro do estacionamento, ainda molhado, reflete a fachada acesa. Ilhas de canteiro com capins e duas árvores timbó de copa larga. Só dois carros estacionados, em cinza e branco. Na metade de cima, o céu.

CÂMERA: lente de 50 mm, altura dos olhos, verticais retas, tripé. Horizonte baixo e muito céu.

PRIMEIRO PLANO: o tronco e as folhas de uma palmeira karanda'y entram pela borda esquerda, quase em silhueta.

LUZ: crepúsculo, logo depois do pôr do sol. O céu vai do azul-profundo, em cima, ao dourado suave junto à linha das árvores, e a fachada brilha por dentro.

PESSOAS: duas, pequenas, saindo com sacolas de papel, levemente borradas pelo movimento.

ESTILO FOTOGRÁFICO: fotografia de arquitetura editorial, de revista de alto padrão, não render publicitário. Cor contida: azul profundo, âmbar, concreto claro, madeira, verde escuro. Grão fino de filme, leve vinheta. Sem HDR, sem saturação de folheto, sem halo, sem aspecto de CGI.
REALISMO E COR: balanço de branco neutro de luz do dia, sem nenhum tom amarelado ou alaranjado; saturação baixa, como um negativo colorido de médio formato digitalizado. Madeira escurecida e envelhecida pelo tempo, com variação de tom entre as réguas, nunca laranja nem com cara de laminado novo. Céu pálido, quase branco, nunca azul saturado nem com nuvens de desenho. Uma boa parte da imagem fica em sombra profunda (forro, pilares, cantos), em contraste com o exterior claro. Pequenas imperfeições reais: pátina, manchas de água na pedra, algumas folhas caídas, almofadas amassadas, móveis um pouco fora de alinhamento. Nada parece novo de loja nem posto em cena.
LUGAR: Villeta, Paraguai, planície totalmente plana. Nenhum morro, serra ou mar no horizonte.
REGRAS: zero vermelho, laranja ou rosa — nenhum carro, placa, carrinho ou letreiro vermelho. Nenhum texto legível, logotipo ou marca d'água.
```

---

### 3.5 Hotel (Bracerum Hotel)

**H1 — O hotel visto de baixo, entre as copas** (17/12, gramática do render SÔTA que o cliente mandou: câmera
no chão olhando para cima, quina do prédio em perspectiva forte, copas desfocadas nas bordas, folhas no ar,
sol estourando entre as folhas de um lado, céu limpo). Ambientação, paisagismo e humanização tirados das outras
referências do cliente: o pergolado com hamaca e tereré, o lago de céu azul, as varandas AD100 com folhagem
pendente. Anexar, nesta ordem:
1. `estilo-5-sota-contrapicado.jpg` — câmera e composição (recorte sem as placas vermelhas, enviado à parte, fora do repositório);
2. `ref-H-hotel-fachada.jpg` — a fachada aprovada (varandas, jardineiras, ripado);
3. `ref-H-hotel-conjunto.jpg` — o volume do hotel e a cúpula de vidro.

Antes do prompt: "a primeira imagem é só a câmera e a composição; ignore o prédio, a cor e as placas dela".

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura do Bracerum Hotel, no Bracerum Park, em Villeta, Paraguai, vista de baixo, numa tarde de verão.

IMAGENS ANEXADAS: (1) só a câmera e a composição: vista de baixo para cima, a quina do prédio no centro subindo em perspectiva forte, copas de árvores desfocadas fechando as bordas, o sol estourando entre as folhas de um lado. Ignore o prédio, as cores e as placas dessa imagem. (2) e (3) mostram o hotel aprovado: bloco horizontal de 8 pavimentos em pedra travertino clara, varandas corridas com jardineiras de pedra e folhagem pendente, painéis altos de ripado vertical de madeira, vidro do piso ao teto com cortinas de linho; ao lado, a cúpula ondulada de estrutura metálica branca e vidro. Mantenha essa arquitetura e esses materiais. Não copie o estilo de render.

CENA: a câmera está no chão do jardim, junto à base do hotel, olhando para cima. A quina do bloco sobe do terço de baixo até perto do topo da imagem, com as varandas formando linhas que fogem para o céu. As jardineiras transbordam de folhagem pendente (jiboia, filodendro, samambaia) que balança de leve. Em uma varanda, uma cortina de linho branca sai um pouco para fora com o vento; em outra, uma hamaca paraguaia branca de franjas aparece de lado; numa terceira, uma pessoa pequena encostada no guarda-corpo, olhando a vista. No canto de baixo, só a borda da cúpula de vidro, refletindo o céu.

PLANOS:
1. Primeiro plano: copas desfocadas entram pelos cantos de cima à esquerda e pela borda direita — folhas verdes grandes, bem fora de foco. Duas ou três folhas soltas caem no ar, desfocadas.
2. Embaixo, nítidas: folhas de bananeira e costela-de-adão do jardim da base, entrando pela borda de baixo.
3. Meio: o hotel, nítido, com a textura da pedra, as juntas, o ripado e a folhagem das varandas.
4. Fundo: céu de verão.

CÂMERA: grande-angular de 24 mm, quase no chão, apontada para cima, perspectiva forte e intencional (as verticais convergem), f/8 no prédio.

LUZ: fim de tarde de verão, sol ainda alto o bastante para o céu ficar azul. O sol fica atrás da copa da direita e estoura entre as folhas, com um brilho real de lente, pequeno. A quina do prédio pega o sol de lado: uma face clara, quente de leve, e a outra em sombra azulada com detalhe. O céu é um degradê natural, azul mais profundo no alto e azul-claro junto ao sol.

ESTILO FOTOGRÁFICO: foto de arquitetura de revista de alto padrão, não render publicitário. Ensolarada e viva, mas crível. Grão fino, leve vinheta. Sem HDR, sem halo, sem aspecto de CGI.
CLIMA E COR: verão real: céu azul, verdes vivos e variados, pedra bege-clara, madeira natural em tom médio, castanha, nunca laranja nem dourada. Balanço de branco neutro: o calor da luz aparece só na face iluminada do prédio, de leve; nada amarelado, nada alaranjado no conjunto. Imperfeições reais: manchas de chuva na pedra, folhas secas na jardineira, cortinas em alturas diferentes.
LUGAR: Villeta, Paraguai, planície totalmente plana, verão subtropical. Nenhum morro, serra ou mar. Palmeiras karanda'y podem aparecer ao fundo.
REGRAS: zero vermelho, laranja ou rosa — nas flores, nas roupas e no céu. Nenhuma placa, letreiro, logotipo, texto ou marca d'água. No máximo uma pessoa, pequena.
```

Ajustes do H1 (na mesma conversa, um por vez):
- Ficou amarelado: "Mantenha tudo e corrija só a cor: balanço de branco neutro, céu azul, madeira castanha. O calor da luz fica só na face iluminada do prédio."
- Prédio errado: "Refaça só o prédio seguindo exatamente a segunda imagem: pedra clara, varandas com jardineiras e folhagem pendente, ripado de madeira. Mantenha a câmera, as árvores e a luz."
- Mais drama: "Mantenha tudo, mas aproxime a câmera da base do prédio, para a quina subir ainda mais inclinada."
- Sem a cúpula: "Mantenha tudo e tire a borda da cúpula de vidro do canto de baixo; ali entra só folhagem."

### 3.6 Centro Tecnológico (Business Center)

**T1 — O Centro Tecnológico visto de baixo, entre as copas** (17/12, a mesma gramática do H1 e do C6). O prédio do
folder do Business Center tem 3–4 pavimentos em volumes curvos sobrepostos: a câmera fica sob a curva de uma das
lajes, que gira sobre a imagem. Anexar, nesta ordem: (1) `estilo-5-sota-contrapicado.jpg` (câmera e composição) e
(2) `ref-T-centro-tecnologico.jpg` (o prédio aprovado, recortado do folder sem os textos). Antes do prompt: "a primeira
imagem é só a câmera e a composição; ignore o prédio, a cor e as placas dela. A segunda é só a arquitetura; ignore a
luz de noite dela".

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura do Centro Tecnológico do Bracerum Business Center, no Bracerum Park, em Villeta, Paraguai, vista de baixo, numa tarde de verão.

IMAGENS ANEXADAS: (1) só a câmera e a composição: vista de baixo para cima, o prédio subindo em perspectiva forte, copas de árvores desfocadas fechando as bordas, o sol estourando entre as folhas de um lado. Ignore o prédio, as cores e as placas dessa imagem. (2) mostra o prédio aprovado: quatro pavimentos em volumes curvos e arredondados, sobrepostos e levemente deslocados entre si; lajes com bordas grossas em tom grafite-bronze; fachadas de vidro do piso ao teto; varandas curvas com guarda-corpo de vidro e jardineiras com palmeiras e folhagem; no térreo, brises verticais de madeira. Mantenha essa arquitetura e esses materiais. Ignore a luz de noite, o céu e as pessoas dessa imagem.

CENA: a câmera está no chão da praça, junto à base do prédio, olhando para cima. A borda curva de uma das lajes passa sobre a câmera e gira em direção ao céu, e as outras lajes curvas se empilham acima dela, cada uma um pouco deslocada, formando faixas que fogem em perspectiva. Através do vidro aparecem salas de trabalho claras: mesas, telas, plantas, uma ou duas pessoas trabalhando, pequenas. Nas varandas, as jardineiras transbordam de folhagem que balança de leve; numa delas, uma pessoa pequena encostada no guarda-corpo, de costas, com um copo de tereré.

PLANOS:
1. Primeiro plano: copas desfocadas entram pelo canto de cima à esquerda e pela borda direita — folhas verdes grandes, bem fora de foco. Duas ou três folhas soltas caem no ar, desfocadas.
2. Embaixo, nítidos: palmeiras baixas, folhas de bananeira e costela-de-adão do paisagismo da praça, e a ponta dos brises de madeira do térreo, entrando pela borda de baixo.
3. Meio: o prédio, nítido, com as curvas das lajes, o vidro refletindo o céu e as árvores, e a folhagem das varandas.
4. Fundo: céu de verão.

CÂMERA: grande-angular de 24 mm, quase no chão, apontada para cima, perspectiva forte e intencional (as verticais convergem), f/8 no prédio.

LUZ: fim de tarde de verão, sol ainda alto o bastante para o céu ficar azul. O sol fica atrás da copa da direita e estoura entre as folhas, com um brilho real de lente, pequeno. As curvas das lajes pegam o sol de lado: o lado iluminado claro, quente de leve, o outro em sombra azulada com detalhe. O vidro reflete o céu azul e as nuvens. Luz interna das salas acesa e neutra, discreta. O céu é um degradê natural, azul mais profundo no alto e azul-claro junto ao sol, com um ou dois cúmulos.

ESTILO FOTOGRÁFICO: foto de arquitetura de revista de alto padrão, não render publicitário. Ensolarada e viva, mas crível. Grão fino, leve vinheta. Sem HDR, sem halo, sem aspecto de CGI.
CLIMA E COR: verão real: céu azul, verdes vivos e variados, vidro com reflexos azuis, lajes grafite-bronze, madeira natural em tom médio, castanha, nunca laranja nem dourada. Balanço de branco neutro: o calor da luz aparece só nas faces iluminadas, de leve; nada amarelado, nada alaranjado no conjunto. Imperfeições reais: reflexos tortos no vidro, folhas secas nas jardineiras, persianas em alturas diferentes.
LUGAR: Villeta, Paraguai, planície totalmente plana, verão subtropical. Nenhum morro, serra ou mar. Palmeiras karanda'y podem aparecer ao fundo.
REGRAS: zero vermelho, laranja ou rosa — nas flores, nas roupas e no céu. Nenhuma placa, letreiro, logotipo, texto ou marca d'água. Pouca gente, pequena, ninguém olhando para a câmera.
```

Ajustes do T1: os mesmos do H1 (amarelado, prédio errado — "seguindo exatamente a segunda imagem: volumes curvos sobrepostos, lajes grafite-bronze, vidro do piso ao teto" —, mais drama).
Com a piscina da praça: "Mantenha tudo e mostre, na borda de baixo, a ponta do espelho d'água da praça com as pedras, refletindo o céu."

**T2 a T6 — mais cinco vistas do Centro Tecnológico** (17/12). O T1 saiu aprovado (`ref-T1-aprovada.jpg`): vale
como a referência do prédio para todos os seguintes — volumes curvos, lajes grafite-bronze, vidro, varandas com
jardineiras, ripado de madeira no térreo, céu azul de verão. Referências de clima e cena tiradas do segundo lote
do cliente, recortadas sem texto e enviadas à parte (fora do repositório): `estilo-6-varanda-corrida` (AD100),
`estilo-7-lajes-curvas-jardim` (ENÁ), `estilo-8-interior-concreto-ripado`, `estilo-9-rua-campus`. O interior
do folder virou `ref-T-escritorio.jpg`. Regra de sempre: uma conversa nova por imagem; antes do prompt, "a
primeira imagem é o prédio aprovado; as outras são só referência de cena, luz e clima — não copie os prédios,
os carros, as cores nem os móveis delas". Pouca gente, ninguém posando.

**T2 — A praça e o espelho d'água.** Anexar `ref-T1-aprovada.jpg`, `ref-T-centro-tecnologico.jpg` (forma da praça
e do espelho d'água) e `estilo-7-lajes-curvas-jardim`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura do Centro Tecnológico do Bracerum Business Center, no Bracerum Park, em Villeta, Paraguai, vista da praça, numa tarde de verão.

O PRÉDIO é o da primeira imagem: volumes curvos sobrepostos, lajes de borda grossa grafite-bronze, vidro do piso ao teto, varandas curvas com guarda-corpo de vidro e jardineiras transbordando de folhagem, ripado vertical de madeira no térreo. Mantenha exatamente essa arquitetura.

CENA: a câmera na altura dos olhos, na borda do espelho d'água da praça. A água ocupa o terço de baixo, rasa, de fundo claro, com pedras naturais e touceiras de capim na borda, e reflete as curvas das lajes e o céu. O prédio ocupa o meio e o alto, com as lajes curvas girando para a direita. Na borda da água, à esquerda, um banco de madeira com uma garrafa térmica e uma guampa de tereré. Ao fundo, duas pessoas pequenas caminham conversando, uma com um notebook debaixo do braço.

CÂMERA: 35 mm, altura dos olhos, verticais retas, f/8.
LUZ: meio da tarde de verão, sol alto vindo da esquerda, sombras curtas e nítidas das lajes na fachada, brilho do sol na água, céu azul profundo com alguns cúmulos.
ESTILO: foto de arquitetura de revista de alto padrão, ensolarada e viva, mas crível. Grão fino. Sem HDR, sem aspecto de render.
COR: balanço de branco neutro, céu e água azuis, verdes vivos, madeira castanha, nada amarelado ou alaranjado. Imperfeições reais: folhas na água, marcas de água na pedra.
LUGAR: Villeta, Paraguai, planície plana, sem morro nem mar. REGRAS: zero vermelho, laranja ou rosa. Nenhum texto, letreiro, logotipo ou marca d'água.
```

**T3 — O escritório com o parque lá fora.** Anexar `ref-T1-aprovada.jpg`, `ref-T-escritorio.jpg` (o interior do
folder) e `estilo-8-interior-concreto-ripado`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de interior de um andar de escritórios do Centro Tecnológico do Bracerum Business Center, no Bracerum Park, em Villeta, Paraguai, numa manhã de verão.

O PRÉDIO é o da primeira imagem: a fachada de vidro do piso ao teto segue a curva da laje, e lá fora aparece a varanda curva com a jardineira e a folhagem. O ESCRITÓRIO segue a segunda imagem: mesas longas de madeira, cadeiras ergonômicas pretas, monitores, piso de concreto polido, teto de concreto, uma parede de ripado de madeira, pilar de concreto, plantas em vasos.

CENA: a câmera dentro do andar, olhando para a fachada curva de vidro, que atravessa a imagem do lado direito. O sol entra pelo vidro e desenha manchas de luz recortadas no piso e nas mesas. Lá fora, a varanda com folhagem e, além dela, copas de árvores, palmeiras karanda'y e céu azul. Uma pessoa trabalha sozinha numa mesa junto ao vidro, de perfil, com um café; o resto do andar vazio e arrumado, com sinais de uso (um casaco na cadeira, papéis, uma caneca).

CÂMERA: 28 mm, altura dos olhos, verticais retas, f/5,6.
LUZ: sol da manhã entrando de lado, luz natural forte no vidro e no piso, fundo do andar em meia-luz com detalhe. Luzes artificiais apagadas ou discretas. O exterior mais claro que o interior, mas não estourado: o céu continua azul.
ESTILO: foto de interior de revista de arquitetura, calma e real, não render de escritório. Grão fino. Sem HDR.
COR: balanço de branco neutro, concreto cinza-quente, madeira castanha, verdes das plantas, céu azul. Nada amarelado ou alaranjado.
LUGAR: Villeta, Paraguai, planície plana, sem morro nem mar. REGRAS: zero vermelho, laranja ou rosa. Nenhum texto, logotipo ou tela com conteúdo legível.
```

**T4 — A varanda curva.** Anexar `ref-T1-aprovada.jpg` e `estilo-6-varanda-corrida`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É uma foto editorial de arquitetura numa das varandas do Centro Tecnológico do Bracerum Business Center, no Bracerum Park, em Villeta, Paraguai, numa tarde de verão.

O PRÉDIO é o da primeira imagem: a varanda acompanha a curva da laje, com piso de réguas de madeira, guarda-corpo de vidro, jardineira de folhagem pendente na borda, vidro do piso ao teto do lado de dentro e a borda grossa grafite-bronze da laje de cima fazendo o teto.

CENA: a câmera em pé na varanda, olhando ao longo da curva, como na segunda imagem: o piso de madeira foge em curva para o fundo, o vidro do escritório à esquerda e o guarda-corpo com a folhagem à direita. No meio da curva, uma mesa alta de madeira com dois bancos; numa delas, um notebook aberto, uma garrafa térmica e uma guampa de tereré, sem ninguém — a pessoa acabou de sair. Mais ao fundo, uma pessoa pequena encostada no guarda-corpo, de costas, olhando o parque. Lá fora, copas de árvores e o céu.

CÂMERA: 35 mm, altura dos olhos, verticais retas, f/8.
LUZ: fim de tarde de verão, sol ainda alto, entrando de lado por baixo da laje e riscando sombras da folhagem e do guarda-corpo no piso de madeira. Forro da laje em sombra com detalhe. Céu azul.
ESTILO: foto de arquitetura de revista de alto padrão, real, não render. Grão fino, leve vinheta. Sem HDR.
COR: balanço de branco neutro, madeira castanha com variação de tom entre as réguas, verdes vivos, céu azul, nada amarelado ou alaranjado. Imperfeições reais: folhas no piso, marcas de uso na madeira.
LUGAR: Villeta, Paraguai, planície plana, sem morro nem mar. REGRAS: zero vermelho, laranja ou rosa. Nenhum texto, logotipo ou marca d'água.
```

**T5 — Retrato de quem trabalha lá** (humanização em primeiro plano, para campanha e redes). Anexar `ref-T1-aprovada.jpg`.

```text
Crie uma única fotografia fotorrealista, formato vertical 4:5, no maior tamanho disponível. É um retrato editorial de uma profissional de tecnologia na varanda do Centro Tecnológico do Bracerum Business Center, no Bracerum Park, em Villeta, Paraguai, numa tarde de verão.

PESSOA: mulher latino-americana de uns 35 anos, cabelo castanho solto, blazer de linho verde-oliva sobre camiseta branca, calça clara, relógio simples. Sorriso natural, no meio de uma conversa, olhando para fora do quadro à esquerda, não para a câmera. Segura um copo de tereré. Pele com textura real, sem retoque de pele de plástico.

CENA: ela está na varanda curva do prédio da imagem anexada, encostada no guarda-corpo de vidro, ocupando a metade direita da imagem, enquadrada da cintura para cima. Atrás dela, desfocadas, as lajes curvas grafite-bronze, o vidro e a folhagem pendente das jardineiras. Do lado esquerdo, o céu azul e as copas de árvores, também desfocados.

CÂMERA: 85 mm, f/2, altura dos olhos dela, fundo bem desfocado.
LUZ: sol de fim de tarde de verão vindo de trás e do lado, contornando o cabelo, e o rosto iluminado pela luz rebatida da laje clara, suave e uniforme.
ESTILO: retrato de revista de negócios, real e luminoso, não foto de banco de imagens. Grão fino. Sem HDR.
COR: balanço de branco neutro, pele natural, verde-oliva, branco, céu azul, nada amarelado ou alaranjado.
REGRAS: zero vermelho, laranja ou rosa (roupa, batom, unhas). Nenhum texto, logotipo, crachá legível ou marca d'água. Uma pessoa só.
```

**T6 — A chegada pela avenida** (horizontal, para site e banners). Anexar `ref-T1-aprovada.jpg`,
`ref-T-centro-tecnologico.jpg` e `estilo-9-rua-campus` (só o enquadramento da rua; ignorar os carros e as folhas vermelhas no asfalto).

```text
Crie uma única fotografia fotorrealista, formato horizontal 16:9, no maior tamanho disponível. É uma foto editorial de arquitetura do Centro Tecnológico do Bracerum Business Center, no Bracerum Park, em Villeta, Paraguai, vista da avenida do parque, numa tarde de verão.

O PRÉDIO é o da primeira e da segunda imagem: quatro pavimentos em volumes curvos sobrepostos, lajes grafite-bronze, vidro do piso ao teto, varandas com jardineiras transbordando de folhagem, ripado de madeira no térreo, praça com espelho d'água e palmeiras na frente. Mantenha exatamente essa arquitetura.

CENA: a câmera do outro lado da avenida, na calçada, como na terceira imagem: a avenida larga atravessa o terço de baixo, com um canteiro central de capins e arbustos; o prédio se estende pelo meio da imagem, com as curvas das lajes girando para a direita. Copas de árvores entram pelos cantos de cima, desfocadas. Na avenida, um único carro sedã cinza-grafite passa, levemente borrado pelo movimento. Na calçada do prédio, três ou quatro pessoas pequenas: duas conversando, uma de bicicleta, uma entrando pela porta de vidro. Palmeiras karanda'y ladeiam a praça.

CÂMERA: 35 mm, altura dos olhos, verticais retas, f/8, prédio nítido.
LUZ: meio da tarde de verão, sol alto vindo da esquerda, sombras curtas das árvores no asfalto, vidro refletindo céu azul e nuvens, céu azul profundo com alguns cúmulos.
ESTILO: foto de arquitetura de revista, ensolarada e viva, mas crível, não render de folheto. Grão fino. Sem HDR.
COR: balanço de branco neutro, céu azul, verdes vivos, asfalto cinza, madeira castanha, nada amarelado ou alaranjado. Imperfeições reais: folhas secas no meio-fio, marcas no asfalto.
LUGAR: Villeta, Paraguai, planície plana, sem morro nem mar. REGRAS: zero vermelho, laranja ou rosa — nos carros, nas roupas, nas flores e no chão. Nenhum texto, placa, letreiro, logotipo, placa de carro legível ou marca d'água.
```

**T6 — corrigir a imagem que saiu (21/12).** O T6 acertou o enquadramento, mas saiu com cara de render barato: céu
ciano saturado, prédio inteiro iluminado por igual (sem sombra de verdade), a mesma palmeira de vaso repetida em
toda jardineira, trepadeiras verde-limão, plantas do chão clonadas, nitidez exagerada com halo, carro e pessoas
"colados". Correção por **edição da própria imagem**, com prompt curto que só fala de realismo — sem cena nova.
Anexar (1) a imagem do T6 que saiu, (2) `ref-T1-aprovada.jpg` (qualidade de material e de céu que o cliente
aprovou) e (3) `estilo-4-jardim-camadas` (cor de foto real).

```text
Edite a PRIMEIRA imagem anexada. Mantenha o enquadramento, a câmera, a arquitetura do prédio, a avenida, o carro, as duas pessoas, o ciclista, o espelho d'água e as árvores do primeiro plano no mesmo lugar. Não acrescente nada.

Refaça só o acabamento, para parecer uma fotografia real tirada com câmera full-frame, e não um render:
- LUZ: sol das 16h vindo da esquerda. A face do prédio voltada para a esquerda fica clara; a parte da direita e o fundo das varandas ficam em sombra de verdade, com detalhe. Sombras nítidas das lajes sobre o vidro e das árvores no asfalto e na calçada.
- CÉU: azul natural, mais profundo no alto e clareando até quase branco perto do horizonte, como na segunda imagem. Nada de azul ciano saturado. Nuvens com bordas macias.
- VIDRO: reflete principalmente o céu e as árvores; o interior aparece pouco, com a maior parte das luzes apagadas.
- JARDINEIRAS DAS VARANDAS: menos plantas e todas diferentes entre si — algumas cheias, outras ralas, uma ou outra quase vazia. Folhagem pendente em verde escuro e verde-oliva, de comprimentos irregulares. Nenhuma planta repetida em série, nada verde-limão.
- PAISAGISMO DO CHÃO: espécies variadas e alturas diferentes, terra e cobertura de casca aparecendo entre as plantas, nada clonado. As pedras com cara de pedra natural.
- MATERIAIS: painéis das lajes com juntas visíveis e pequenas variações de tom, manchas leves de chuva; madeira do térreo castanha, com variação entre as réguas; asfalto com remendos e marcas de pneu.
- CARRO E PESSOAS: iluminados pela mesma luz da cena, com sombra no chão; o carro com borrão de movimento natural.
- COR E IMAGEM: saturação geral uns 25% menor, balanço de branco neutro, verdes naturais, nada amarelado. Nitidez natural de lente, sem contorno brilhante nas bordas, leve vinheta e grão fino de filme, como a terceira imagem. Sem HDR.
```

Se ainda vier "limpo demais": "Mantenha tudo e deixe a imagem mais crua, como foto sem tratamento: contraste mais suave nas sombras, céu mais claro, menos nitidez."

---

## 4. Ajustes (colar na mesma conversa, um por vez)

| Problema | Texto para colar |
|---|---|
| Amarelado, com cara de render | `Refaça como fotografia de verdade de revista de arquitetura: balanço de branco neutro sem nenhum tom amarelado, madeira castanho-escura envelhecida (nada de laranja), céu claro quase branco, saturação baixa, sombra profunda sob as coberturas, grão fino de filme e imperfeições reais (manchas de água, folhas caídas, móveis desalinhados).` |
| Ficou com cara de render | `Mantenha tudo, mas faça parecer uma fotografia de verdade: menos saturação, céu mais claro e quase branco, sombras mais profundas, grão fino de filme, leve vinheta, sem brilho de CGI e sem nitidez exagerada.` |
| Apareceu morro, serra ou mar | `Mantenha tudo, mas o horizonte tem que ser totalmente plano: tire os morros e o mar. No lugar, linha baixa de mata nativa e palmeiras karanda'y sob o céu.` |
| Flor ou objeto vermelho, laranja ou rosa | `Mantenha tudo, mas troque toda flor ou objeto vermelho, laranja ou rosa por branco, creme ou verde. Nenhum vermelho na imagem.` |
| Texto ou logo copiado | `Mantenha tudo, mas apague todo texto, logotipo e letreiro da imagem.` (Em S2, acrescentar: `exceto o letreiro BRACERUM OUTLET`.) |
| Gente demais | `Mantenha tudo, mas tire as pessoas — deixe no máximo uma, pequena e de costas.` |
| A arquitetura mudou demais | `Volte a arquitetura para a da imagem anexada: mesmas formas, mesmos materiais e mesmas cores; mude só a luz e o enquadramento.` |
| Verticais tortas | `Mantenha tudo, mas corrija a perspectiva: verticais perfeitamente retas, como numa lente tilt-shift.` |
| Sem o primeiro plano | `Mantenha tudo, mas acrescente o primeiro plano desfocado descrito no prompt (folhas, móvel ou água), cortado na borda.` |
| Variação horizontal (site, folder, LP) | `Faça a mesma imagem em formato paisagem 3:2, ampliando o enquadramento para os lados, sem mudar a luz, a arquitetura nem o estilo.` |
| Outra luz | `Mesma imagem, mesmo enquadramento, mas com [manhã encoberta depois da chuva / sol duro do meio-dia com nuvens cúmulo / sol baixo dourado e lateral / crepúsculo azul com luz interna acesa].` |

## 5. Checklist antes de aprovar

- [ ] Parece **foto**, não render: céu claro, sombras com detalhe, cor contida, grão.
- [ ] Tem **primeiro plano** (folha, móvel ou água), **arquitetura nítida no meio** e **fundo**.
- [ ] Mostra um **trecho** bem escolhido, não o prédio inteiro de frente (exceto A4, C4 e S4).
- [ ] **Uma luz** clara, a do prompt.
- [ ] Arquitetura igual à do folder: formas, materiais e cores (o pórtico azul do galpão, a pedra
      creme do Outlet, o tijolinho terroso do Residence, o ripado escuro da casa).
- [ ] **Horizonte plano**: nenhum morro, serra ou mar.
- [ ] **Zero vermelho, laranja ou rosa** (flores, carros, toldos, sacolas, sinalização).
- [ ] **Nenhum texto** (exceto o letreiro BRACERUM OUTLET em S2), logo ou marca d'água.
- [ ] No máximo o número de pessoas do prompt, nenhuma posando.
- [ ] Verticais retas (exceto A1 e S2, que convergem de propósito).
