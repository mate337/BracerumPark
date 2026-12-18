# Bracerum Park — Website

Site institucional do **Bracerum Park**, cidade industrial multiuso em Villeta, Paraguai (Mercosul). Público-alvo: investidores e indústrias avaliando instalar operação no parque.

## Estado do projeto (v6.2 — 2026-09-14)

O site tem **7 páginas**: `index.html`, `tributacao.html`, `bracerum.html`, `hotel.html`,
`resort.html`, `select.html` e `qualidade.html`, mais `i18n.js`, `style.css`, `script.js` e
`home.js`. **`home.js` só a home carrega**: são os ~40 KB do mapa (POIs, rotas) e o carregador da
maquete 3D embutida, que as seis páginas internas baixavam e interpretavam à toa. Ele roda depois do
`script.js` porque usa `hasGsap`, `reduceMotion` e `tr()`.

### LP de fornecedores — `/fornecedores` (2026-12-18)
- Cadastro de fornecedores (empresa, responsável, cargo, telefone com DDI, **área de atuação** — 18 áreas + "Outra"),
  gerado por `docs/build_lps.py` (`pg_fornecedores`) → **`/api/fornecedor`** → planilha **"Fornecedores"** do Drive por
  Apps Script (`docs/fornecedores-planilha.gs`, variável `FORNECEDORES_PLANILHA_URL`). **Não vai para o CV.**
- A planilha ganha as abas **"Por categoria"** (área na B1 → lista filtrada) e **"Resumo"** (contagem por área).
  A área vai sempre em PT; a lista tem que bater entre `AREAS_FORNECEDOR` (build) e `CATEGORIAS` (api) — teste confere.
- **Planilha ligada e funcionando em 18/12** (`FORNECEDORES_PLANILHA_URL` sensível em Production; script novo com
  `separador()` publicado como nova versão; "Por categoria" e "Resumo" conferidas). Testes a apagar: linhas 2, 3 e 4
  ("TESTE Claude … - apagar"). **Mudou o script?** Colar, salvar e Implantar → Gerenciar implantações → Nova versão —
  sem isso o `/exec` continua na versão antiga (foi o que aconteceu em 18/12). `lp/` em `?v=4`. Tudo em `docs/fornecedores.md`.
- **Home — "Como podemos ajudar?" (2026-12-18):** o rodapé da home (`#contato`) tem duas abas antes do cartão do WhatsApp
  (que ficou): **interessado no Park** = o formulário do `contato.js` embutido (`[data-ctf-inline]`, `window.bpContato.inline(el)`,
  CV + WhatsApp, origem `formulario_contato_pagina`) e **fornecedor** = o formulário da LP sem as seções extras (`contatoHome()`
  no `home.js`, `/api/fornecedor` com `lp: "site"`). `/#fornecedor` abre na aba do fornecedor. Depois do cadastro (LP e home) aparece **"Falar com o Park no WhatsApp"**
  com a mensagem escrita (`fornecedor_whatsapp`); `lp/` em `?v=5`, `style.css?v=25`, `home.js?v=22`. `AREAS_FORN` do `home.js` também
  tem que bater com `CATEGORIAS`. `style.css?v=24`, `i18n.js?v=23` (chaves `ct.*`), `contato.js?v=2`, `home.js?v=21`. **No ar desde 18/12** (commit `6e07cde`);
  teste real da home = linha 3 da planilha, "TESTE Claude home - apagar".

### LP do evento Bracerum Experience — `/experience` (2026-12-16)
- Confirmação de presença no **Bracerum Experience (26/01/2027, BMW Top Car, Blumenau)**, gerada por
  `docs/build_lps.py` (`pg_experience`) + `experience/experience.{css,js}` à mão. Hero com formulário (nome,
  WhatsApp, empresa/e-mail opcionais, +1/+2/+3, interesses) → `/api/lead` com `lp: "experience"` (módulo
  "Evento", tag `bracerum-experience`); mapa MapLibre/OpenFreeMap do local e do parque, guia do parque que
  abre a área na maquete, maquete 3D embutida. **19h.** Confirmados vão ao CV **e** à planilha "Confirmados Evento - Top Car 26.01"
  (Apps Script `docs/experience-planilha.gs`, variável `EXPERIENCE_PLANILHA_URL`, **ligada e testada em 16/12** — apagar o teste:
  linha 2 da planilha e lead #102 no CV). No celular o formulário vem na primeira tela. Tudo em `docs/bracerum-experience.md`.

### Formulário de contato antes do WhatsApp (2026-11-30)
- **Todo link `wa.me` das 7 páginas** (botão flutuante `.wa-float`, rodapé da home, bloco Contato do `bracerum.html`)
  abre primeiro um formulário (`contato.js`, `<dialog>` nativo, estilos `.ctf` no `style.css`): **área de interesse**
  (Lote industrial · Residence · Loja no Outlet · Hotel e Convenções · Outro — pode marcar mais de um; hotel/resort/select
  já abrem com a área da página marcada), **nome, WhatsApp (DDI + número)**, empresa e e-mail opcionais.
- Ao enviar: o **WhatsApp do Park abre no próprio toque** com nome, empresa e interesse na mensagem, e o lead vai ao CV
  por **`/api/lead` com `lp: "site"`** (keepalive — termina mesmo saindo da página): módulo/conversão "Site — WhatsApp",
  tag `site-whatsapp`, mídia `site-whatsapp` sem utm, empreendimentos pelas áreas (4/7/9/3). Se o CV falhar, o lead fica
  no log da função e a mensagem chega ao WhatsApp do mesmo jeito.
- Quem já preencheu (`localStorage` **`bp-lead`**, 90 dias) vai direto ao WhatsApp, com "Sou {nome} e voltei ao site".
  Clique com Ctrl/⌘ passa direto. Eventos: `contact_form_open`, `whatsapp_click` (origem `formulario_contato`), `generate_lead` (`lp: site`).
- Textos PT/EN/ES dentro do `contato.js` (`tr()`), re-renderiza no `langchange`. `window.bpContato.open()` abre de qualquer botão.
- **Não cobre:** o número escrito no rodapé (`tel:`) e o e-mail continuam visíveis; linktree, cartões, LPs e maquete
  têm fluxos próprios. `style.css` em `?v=23`, `contato.js?v=1`. Teste: `tests/lead.test.js`.
- **Conferido no CV real em 18/12:** `POST /api/lead` com `lp: "site"` devolveu lead **#111** ("TESTE Claude - apagar",
  empreendimento 4, mídia `site-whatsapp`) — descartar no CV. O formulário de **fornecedor não vai ao CV** (planilha).

### Contato único do Bracerum Park (2026-11-24)
- **Saíram os contatos do Cleber e do Sydney do site** (pedido do cliente). Em todo lugar o contato agora é
  **Bracerum Park — WhatsApp +55 47 99136-8987 (`5547991368987`) · `bracerumpark@bracerum.com`**.
- Onde mudou: rodapé das 7 páginas (um cartão só, `.footer__contacts--one`; na home com WhatsApp e
  @bracerumpark), bloco "Contato" do `bracerum.html` (`.contact-py--one`, título "Fale com o Bracerum Park"),
  botão flutuante `.wa-float` das 7 páginas, linktree (grupo WhatsApp e e-mail do rodapé) e **as sete LPs,
  inclusive `/corretores`** (`WA_PARK`/`EMAIL_PARK` no `docs/build_lps.py`, `WA_PARK` no `lp/lp.js`; `lp/` em `?v=3`).
  Saíram as chaves `ft.py`/`ft.br` do `i18n.js` e `py`/`br` do linktree; `style.css`/`i18n.js` em `?v=21`.
- **Ficaram de propósito:** os cartões de visita pessoais (`/cleberpavao`, `/sydneysavi` etc.) e os
  contatos internos do `/admin/` e do portal.

### Portal: tabelas por produto + tabela pública nova dos lotes (2026-11-25)
- **Aba Tabela com 4 produtos**: Loteamentos industriais (Tabela v3.1, `precos.json`) · Residence Casas · Residence
  Aptos · Bracerum Outlet — esses três vêm das **tabelas aprovadas no CV** (empreendimentos 7 e 9), resumidas por
  `api/_portal-tabelas.js` e guardadas em `portal/sync/tabelas.json` (releitura em segundo plano; o CV leva 20–30 s).
- **Tabela pública nova (`docs/lotes-p1/…PUBLICA_2.pdf`)**: preços iguais, **Lançamento prorrogado até 15/01/2027**,
  Pós-lançamento 16/01–31/03/2027. `precos.json` alinhado (vale para portal, maquete e LPs). **O CV ainda cobra as
  tabelas "Pós-Expo" (US$ 185)** — falta o cliente aprovar as de Lançamento no CV. Detalhes em `docs/portal-corretores.md` §7.9.
- **PDFs das tabelas de Casas, Aptos e Outlet** no estilo da tabela P1 (gerados por `docs/build_tabelas_pdf.js` a partir do CV),
  na biblioteca de materiais junto com a dos lotes. Não editar os PDFs à mão — rodar o script (com `--cv` para reler o CV).
- **Maquete do corretor + lojas do Outlet (2026-11-25, §7.10):** as **57 lojas da 1ª fase do Outlet** são clicáveis na maquete
  (contorno do folder digital, numeração/valores/situação do CV — `docs/3dmasterplan/build_outlet.py` → `3dmasterplan/data/outlet.json`;
  `/api/lotes-status` devolve `lojas`). No portal a maquete abre com **`?corretor=1`**: "Pedir proposta" vira **"Baixar proposta"** —
  PDF gerado no servidor (`api/_portal-proposta.js`, pdfkit + `api/_fontes/`), valores recalculados, unidade ocupada recusada,
  registrado na auditoria. **Lotes e lojas podem ir juntos na mesma proposta** (faixa de quantidade só pelos lotes; lojas pelo CV; tudo somado). Quando o CV mudar preço do Outlet: reler o CV (`build_tabelas_pdf.js --cv`) e rodar o `build_outlet.py`.

### Botão "Portal do Corretor" no topo do site (2026-11-24)
- **`.portal-link`** → `/PortalCorretores`, ao lado do seletor de idioma: no **hero da home** (o `.hero__lang` virou
  um invólucro com o botão + o `.lang`; o `is-off` do `script.js` some com os dois) e na **nav das 7 páginas**.
  Rótulo `nav.portal` ("Portal do Corretor" / "Broker Portal" / "Portal del Corredor") e o curto `nav.portalShort`
  ("Corretores" / "Brokers" / "Corredores"), evento `portal_corretor_click` (`data-track`).
- **Nav reorganizada para caber:** os links do meio somem **≤1360 px** (eram ≤900, mas entre 900 e ~1300 já se
  espremiam e quebravam linha); entre 1361 e 1699 px o espaço entre eles aperta e o portal usa o rótulo curto;
  **≤720 px o "Fale conosco" da nav sai** (o WhatsApp flutuante e o rodapé ficam) e o portal fica "Corretores".
  Conferido de 320 a 1920 px nos três idiomas. `style.css`/`i18n.js` em `?v=22`.

### Portal do Corretor — pesquisa e estrutura (2026-11-18, só documento)
- Proposta em **`docs/portal-corretores.md`**: itens por prioridade (login, mural, biblioteca, links rastreados,
  pedidos ao marketing, treinamento), mapa dos endpoints do CV úteis, MCPs viáveis e estrutura `portal/` + `api/portal-*`.
- O CV já tem o painel do corretor no ar (`bracerum.cvcrm.com.br/corretor/`): o portal leva até ele, não duplica.
- **Não existe MCP do CV** — proposto um `bracerum-cv` próprio (leitura primeiro). Nada publicado; 7 decisões do cliente no §5.
- **Implementado em 2026-11-18: `bracerumpark.com/PortalCorretores`** (pasta `portalcorretores/` + `api/portal.js`,
  Vercel Blob privado `portal-corretores`). Preto e branco, Urbanist — **não usa a identidade do site** (pedido).
  Corretor cria conta → "Em análise" (pedido ao marketing só aprovado); equipe entra com a `ADMIN_SENHA`.
  Textos/biblioteca/guias em `portalcorretores/conteudo.js`. Tudo em `docs/portal-corretores.md` §6.
- **Briefing `BRACERUM_PORTAL_CLAUDE_CODE.md` (2026-11-18, no ar desde o fim do dia, commit `169df90`):** regras no servidor
  (`api/_portal-regras.js`), imobiliárias, sincronização com o CV registrada (dado velho avisado, nunca falso sucesso),
  ofertas com card de WhatsApp validado na listagem e no download (fuso `PORTAL_FUSO`, padrão Assunção), materiais com
  versões, solicitações Enviada→Em análise→Em produção→Concluída com conversa, tutoriais, auditoria. Mural e
  autoexclusão saíram. `npm test` (18 testes). Biblioteca só com os 4 folders digitais, sem contatos do
  Cleber/Sydney no portal, abre sempre no modo claro (§7.5). **Desde 2026-11-24 as solicitações ao marketing são só do
  gestor** (corretor não vê; servidor recusa com 403; `PORTAL_PEDIDOS_CORRETOR=1` devolve — §7.6).
  **Corretor do CV → acesso + e-mail (no ar desde 2026-11-25, §7.7):** Gestão → "Corretores do CV" lista
  `GET /api/v1/cadastros/corretores` e, **só quando o Matheus clica**, cria a conta com o mesmo e-mail e manda o
  e-mail de boas-vindas pelo **Resend** (`portal@bracerumpark.com`, domínio verificado em 25/11 — registros no DNS do
  bracerumpark.com na GoDaddy; o Resend tinha sido criado por engano para bracerum.com). **Automático ligado em 25/11**
  (`PORTAL_CV_AUTO=1`, `PORTAL_CV_AUTO_DESDE_ID=6`): corretor novo no CV (id ≥ 6) recebe sozinho em minutos — toda chamada
  ao `/api/portal` e ao `/api/lotes-status` confere o CV em segundo plano (máx. a cada 5 min) + rotina diária; trava
  atômica `portal/cv/auto-<cvId>-<n>.json` contra e-mail em dobro. Omar (#3) e testes (#4/#5) só pelo botão (§7.8). `RESEND_API_KEY` e
  `CRON_SECRET` sensíveis em Production. 23 testes. Tudo em `docs/portal-corretores.md` §7.
- **Desde 2026-11-18 (fim do dia): só "Entrar"; contas criadas pelo gerenciador na aba Gestão** (link de primeiro
  acesso; "novo link" = esqueci a senha). Gerenciador = papel `equipe` (Gestão + envio de materiais); corretor = tabela,
  solicitações, materiais, masterplan 3D e aprender. `ADMIN_SENHA` não abre mais o portal. Modo claro com fundo branco.

### ✅ Publicação pelo GitHub voltou (2026-11-12)
- Em 2026-11-12 o push no `main` **voltou a publicar sozinho** na Vercel (deploy de produção `source: git`,
  `dpl_7JjxbfKeqn7pAZaTbVdBiPuxFW6D`, commit `55abe92`), e push em branch gera prévia. **Push no `main` = site no
  ar** — só enviar ao `main` o que pode ir ao ar. A Vercel CLI (abaixo) continua valendo se a integração cair de novo.

### ⚠️ Publicação sem GitHub (2026-11-09)
- **A conta GitHub `mate337` foi sinalizada ("flagged")** e não pode autorizar apps de terceiros: a Vercel
  perdeu o acesso ao repositório e **push no `main` não publica mais** (desde 6/11; o `tracking.js` ficou fora
  do ar até 9/11). Só o suporte do GitHub resolve.
- Enquanto isso, publicar pela **Vercel CLI** a partir do `main`: `python3 docs/pacote_vercel.py <pasta>`
  monta a cópia enxuta (sem `docs/`, `scripts/`, `workflows/`, `*.md`/`*.txt` e sem os originais do cliente
  não citados — ~37 MB em vez de 161 MB, abaixo do limite do plano Hobby) com o `.vercel/project.json`; depois,
  na pasta, `vercel deploy --prod --yes --token proxyinjected --scope team_M5fGTN1hNkSvweDXEjfrauUl` (o proxy da
  sessão injeta o token real de `api.vercel.com`; se expirou, pedir outro em vercel.com/account/tokens).
  Conferir no ar que nenhuma página pede arquivo que ficou de fora.

### Google Analytics 4 + Clarity + aviso de cookies (2026-11-12)
- **`CONFIG.ga4 = 'G-0MZSYRTHND'`** no `tracking.js` (propriedade criada pelo Matheus). Vale em todas as páginas
  que carregam o `tracking.js` (as 7 do site, linktree, cartões, LPs dos folders, corretores e a maquete);
  **`/admin/` e `/cadastro/` não carregam** — o uso da equipe não entra nos números.
- Vão para o GA4: `page_view` e os eventos do `tracking.js` (`whatsapp_click`, `phone_click`, `email_click`,
  `social_click`, `outbound_click`, `nav_click`, `button_click`, `language_change`, `section_view`,
  `scroll_depth`, `save_contact`, `masterplan3d_open` e o `generate_lead` das LPs), com os utm dos folders.
  Cliques dentro da maquete embutida chegam com `frame=/3dmasterplan/`. `?bpdebug=1` liga o `debug_mode` (DebugView).
- O trecho que o GA mostra ao criar a propriedade **não vai no HTML**: o `tracking.js` já carrega o `gtag.js`.
- Testes do Claude interceptam `g/collect` (resposta 204 local) para não mandar visita falsa ao GA.
- **Vercel Web Analytics** continua (visitas, páginas, país, aparelho, origem); no plano Hobby não mostra
  eventos nem utm — isso agora é no GA4.
- **Microsoft Clarity** (`CONFIG.clarity = 'zcor807a8n'`, mapas de calor e gravações): os eventos do `bpTrack` também
  vão como `clarity('event', nome)`, para filtrar gravações (ex.: sessões com `whatsapp_click`). Os campos de
  formulário saem mascarados se o projeto ficar no modo de máscara "Balanced" ou "Strict" — não afrouxar.
- **Aviso de cookies (LGPD)** — seção 5 do `tracking.js`, injetado em toda página que o carrega (site, linktree,
  cartões, LPs, maquete; nunca dentro do iframe da home). **GA4, Clarity e Meta só carregam depois de "Aceitar"**
  (modo básico: antes disso o Google e a Microsoft não recebem nada). Escolha em `localStorage` `bp-consent`
  (`{v:'sim'|'nao', t}`, vale 12 meses). Aceitar e Recusar do mesmo tamanho (guia de cookies da ANPD). Recusar
  depois de aceitar liga `ga-disable-…`, manda `consent update denied`, para o Clarity e apaga `_ga*`/`_cl*`.
  O aviso espera o loader da home/maquete sair; texto em PT/EN/ES pelo `lang` do `<html>` (troca ao vivo);
  cita os serviços ligados no `CONFIG` (com Meta vira "medição e publicidade").
- **Reabrir:** qualquer `[data-cookies]` — o rodapé das 7 páginas tem "Preferências de cookies" (`ft.cookies`,
  `.footer__cookies`). `window.bpConsent.open()` / `.get()` também. Linktree, cartões e LPs não têm o link.
- **A Vercel Web Analytics conta todo mundo** (sem cookie, sem aviso); o GA4/Clarity só quem aceita — os números
  do GA4 vão ser menores que os da Vercel, e isso é esperado.
- Falta uma **página de política de privacidade** (o aviso não tem link para ela) — texto jurídico, pedir ao cliente.

### Masterplan 3D na home (v6.11 — 2026-11-12)
- **A vista aérea com pinos saiu da home** (pedido do cliente): a seção `#masterplan` agora tem título
  (`mp.eyebrow`/`mp.title`/`mp.lead`), o link "Abrir a maquete em tela cheia" (`/3dmasterplan/`) e um
  **iframe da própria maquete em modo embutido** (`3dmasterplan/?embed=1`), com a altura da tela menos a
  nav (80svh no celular). Só essa troca foi liberada — o resto do site continua parado (V12/V14).
- **Modo embutido** (classe `is-embed`, posta no `<head>` do `3dmasterplan/index.html`; regras no fim do
  `app.css` e `modoEmbutido()` no `app.js`): sem a barra de cima; **a roda do mouse rola a home** e só
  aproxima com **Ctrl/⌘** (ou pinça do trackpad), com dica; **dedo na vertical rola a home**, na horizontal
  gira, dois dedos aproximam; links abrem em `_top`; o voo de chegada espera a maquete aparecer na tela;
  bússola, barra e "Próxima" saem de baixo do WhatsApp flutuante da home; "Tela cheia" vira a maquete
  inteira (no iPhone, sem Fullscreen API, abre `/3dmasterplan/`). Fora do iframe nada muda.
- **Idioma** acompanha o seletor do site pelo evento `storage` da chave `bp-lang` (vale também entre abas).
- **Carga:** o `home.js` só põe o `src` quando a seção chega perto ou ~2,5 s depois do `load`, em ocioso
  (não com economia de dados) — são ~1,4 MB de three.js e dados, e o iframe divide a thread com a home.
- **`tracking.js`** dentro do iframe do próprio site não conta visita nem carrega pixels: repassa os cliques
  ao `bpTrack` da home com `frame: "/3dmasterplan/"`.
- **Barra de ferramentas compacta** (vale também na página própria): quando os rótulos não cabem entre as
  laterais (1.100–1.250 px conforme o idioma), ficam só os ícones, com o rótulo no `title` — em 1024 px a
  barra saía cortada nas duas pontas.
- Saíram do `home.js` o array `AREAS` e o passador de fotos; do `style.css` os pinos e o `.area-card`; do
  `i18n.js` as chaves `mp.hint/hintDrag/back/prev/next/photoPrev/photoNext` (entraram `mp.lead/open/frame`).
  `assets/web/vista-aerea-park-02.jpg` ficou sem uso no site — **não apagar sem o ok do cliente**.
- **No ar desde 2026-11-12** (deploy `dpl_7JjxbfKeqn7pAZaTbVdBiPuxFW6D`, pelo GitHub). Conferido em bracerumpark.com:
  iframe em modo embutido, roda rola a home, `/api/lotes-status` com os 614 lotes do CV (96 bloqueados aparecem).

### Cadastro rápido de lead — `/cadastro/` (v6.10 — 2026-11-12)
- Página à parte, **mesmo visual do `/admin/`**, sem login: **nome, telefone (com código do país), empresa e
  interesse** → **`api/lead.js`** (a das LPs, com `lp: "cadastro"`) → **lead no CV** (empreendimento pelo
  interesse, módulo "Cadastro rápido", tag `cadastro-rapido`, empresa na anotação). Sem utm na URL entra como
  da feira (origem OP, mídia `expo-py-br`, `ORIGEM_PADRAO` em `cadastro/cadastro.js`).
- **Interesse com mais de uma opção** (caixas de marcar): `produtos: [...]` → `idempreendimento` em lista (`[4, 7]`) e uma
  tag por produto; Apartamento + Bracerum Residence Casas caem no mesmo 7 (a opção "Lote para casa"
  virou "Bracerum Residence Casas" em 12/11, tag `casas`). Conferido no CV real: lead #15 com 4 e 9, já em "Descarte".
- **`api/lead.js` aceita lead sem e-mail** (o CV aceita "e-mail ou telefone"); e-mail, se vier, é validado. As LPs
  continuam exigindo e-mail no navegador.
- Sem internet/CV fora: fila no aparelho que sobe sozinha; `cadastro/sw.js` abre a página offline.
- Tudo em **`docs/cadastro-lead.md`**. **No ar desde 2026-11-12** (deploy `dpl_B2DxM8jzC9BC1Qtu3W1xSTzYV4E7`); teste real
  = lead #13 (sem e-mail, empreendimento 4, mídia `expo-py-br`), já em "Descarte".
- **O CV avisou que `/api/v1/comercial/leads` será descontinuada** (migrar para `/api/v4/comercial/leads`) — afeta
  `api/lead.js` e `api/admin.js`.

### LP de corretores — `/corretores` (v6.9 — 2026-11-11)
- Cadastro de corretores parceiros no **mesmo padrão das LPs** (`docs/build_lps.py` → `corretores/index.html`,
  `lp/`), mas **não vai para o CV**: o formulário (Nome, WhatsApp, Imobiliária — um passo) manda para
  **`api/corretor.js`**, que grava na planilha **"Leads Corretores"** do Drive por um **Apps Script** publicado como
  App da Web (`docs/corretores-planilha.gs`; URL em `CORRETORES_PLANILHA_URL` na Vercel), e a página abre o
  **WhatsApp do Sydney Savi** (`5547988030200`) com "Olá, me chamo X, da Imobiliária Y, e tenho interesse em
  ofertar o Bracerum Park para os meus clientes." Fluxo, instalação e testes: **`docs/corretores.md`**.
- **No ar desde 2026-11-11, com a planilha ligada** (Apps Script publicado pelo Matheus; `CORRETORES_PLANILHA_URL`
  sensível em Production; deploy `dpl_DP5588h2rvCAdtmWHcsgEt9k7VTg`). Teste real conferido: linha 2 da planilha,
  "TESTE Claude - apagar" (cabeçalho criado pelo script, data em horário de Brasília) — **apagar essa linha na planilha**.
- Junto: três correções no `lp/lp.css` compartilhado que valem para as sete LPs — DDI ao lado do número (estava
  empilhado), título do formulário some depois do envio e o "Pronto, …" no tamanho de título. `lp/` em `?v=2`.

### Painel de reservas da feira — `/admin/` (v6.8 — 2026-11-11)
- **`admin/`** (página à parte, celular primeiro) + **`api/admin.js`** (função à parte): a equipe entra com
  nome + senha (`ADMIN_SENHA` na Vercel), escolhe o lote no mapa/quadra/busca, a condição (as **tabelas
  aprovadas do CV**, valores por lote), preenche **nome, CPF, e-mail, telefone e empresa** (obrigatórios) e
  confirma → **lead + cliente + reserva no CV** (corretor "Feira EXPO PY BR" id 2, imobiliária 1, reserva em
  "Nova Reserva", lead "Com Reserva"); o lote sai da venda no painel, na maquete e nas LPs. Aba Reservas lista
  e cancela as da feira. **Não toca no site nem na maquete** (lê `3dmasterplan/data/lotes.json`).
- Tudo em **`docs/admin-reservas.md`** (fluxo, variáveis, falhas, testes). **A gravação real no CV não foi
  testada** (bloqueada nesta sessão) — o primeiro uso deve ser uma reserva de teste, conferida e cancelada.
- **Rede de segurança (2026-11-11):** se o CV recusar cliente ou reserva, o lote é **segurado em negociação para o
  CPF** (bloqueio "reservar a unidade para (doc)", artigo 157000357227 da ajuda do CV, liberação automática em 3 dias)
  e aparece "Em negociação" no painel, com "Liberar o lote" na aba Reservas.
- **Vários lotes por atendimento (2026-11-11):** tocar no lote marca/desmarca (mapa, lista, busca, "marcar a quadra");
  barra fixa "Avançar para reserva"; um lead + um cliente + **uma reserva por lote**. Validação do formulário com aviso
  no topo — o "nada acontece" relatado era o formulário parado por CPF inválido/nome sem sobrenome, sem aviso claro.
- **`valor_parcela` decimal (2026-11-11):** no primeiro uso real o CV recusou a reserva ("deve ser um decimal") e
  os lotes Q32.L002/L004/L006 ficaram segurados (bloqueados) para o CPF. Agora vai `"36000.00"`; e cada lote em
  negociação tem **"Reservar agora"** na aba Reservas (`acao: efetivar`), que transforma o bloqueio em reserva.
  **Repetiu com `"36000.00"`:** o CV quer float literal no JSON — agora vai `36000.00` escrito no texto do JSON.
  O erro não aparece mais na tela: o lote fica bloqueado com nome/CPF/telefone/e-mail/empresa/lead/cliente na descrição.
- **Modo sem internet (11/11):** todo cadastro vai antes para a **fila do aparelho** (`localStorage`) e só sai quando o CV
  confirma; sem internet/lenta/CV fora = "Guardado no aparelho", lotes "Na fila", envio automático ao voltar a
  conexão, sem duplicar (servidor reconhece reserva/bloqueio do mesmo CPF; `fila: true` cria o lead mesmo com lote
  tomado). `admin/sw.js` faz o painel abrir offline; menu → Exportar CSV. Detalhes em `docs/admin-reservas.md`.
- **Limpeza dos testes (11/11):** liberados os 8 lotes segurados nos testes (Q32 L002/004/006/009/010, Q21
  L003/004/005); leads de teste 6, 9, 10 e 11 em "Descarte" (motivo Desistência, explicação "lead de teste").
  Ficaram os clientes de teste #7 e #8 (`BPFEIRA-…`) — a API não apaga cliente; apagar no CV se quiser.
  Intocados: bloqueios das quadras FSB/Bracerum (96), reserva 7 (Cesar Neves) e o cliente #5 (usuário da integração).

### Landing pages dos folders + lead no CV CRM (v6.7 — 2026-11-10)
- **Seis LPs**, uma por QR Code de folder: `folderpark/`, `folderresidence/`, `folderresort/`,
  `folderbusinesscenter/`, `foldermapadisponibilidade/`, `folderlp/`. **Geradas por
  `docs/build_lps.py`** (textos PT/EN/ES no mesmo lugar, `T(pt, en, es)`) — **não editar o HTML gerado**.
  CSS/JS compartilhados em `lp/` (independente do `style.css`, como o linktree); fotos dos folders
  (baixadas do Drive "capas-e-logos") em `assets/lp/`. Estudo, sequência de cada página, fontes dos
  números e o que confirmar: **`docs/landing-pages.md`**.
- O formulário (2 etapas) manda para **`api/lead.js`**, que cadastra o lead no CV
  (`POST /api/v1/comercial/leads`, mesmas `CVCRM_EMAIL`/`CVCRM_TOKEN`), com empreendimento pelo produto,
  origem/mídia pelos utm do `tracking.js` e uma anotação com tudo. `?dry=1` mostra o corpo sem enviar.
  Se o CV falhar, a página oferece mandar o pedido pelo WhatsApp e a função loga o lead.
- **Empreendimentos no CV (conferido 2026-11-10): 3 Hotel · 4 Lotes · 7 Residence (aptos e casas do
  Resort) · 9 Bracerum Outlet** — o "9 = Cidade" anotado antes estava errado.
- Preço dos lotes e faixa de urgência leem `3dmasterplan/data/precos.json` (a janela vira sozinha);
  disponibilidade pelo `/api/lotes-status`.
- **No ar desde 2026-11-10.** As 6 Routing Rules do painel agora mandam `/FolderPark/` etc. para a LP
  (`/folderpark/?utm_source=folder&utm_medium=offline&utm_campaign=folder-park&utm_content=FolderPark`),
  com a condição **`missing: query utm_source`** — sem ela a regra pegaria a própria LP e entraria em laço.
  Lead de teste conferido no CV (idlead 6, "TESTE LP Claude - apagar": empreendimento 4, origem "Outras
  publicidades", mídia `folder-park`, tags e anotação certas) — **descartado em 11/11**.
- **O CV mudou o nome das unidades em 10/11:** a maioria das quadras passou de "L014" para "014". O
  `api/lotes-status.js` só reconhecia 133 de 633 e os reservados sumiam da maquete — corrigido (aceita os
  dois); 626 reconhecidas, Q02.L001/L003/L004 reservados.

### Masterplan V14 rev. 02/11/2026 na maquete (2026-11-09)
- O cliente mandou o **V14 revisado (02/11/2026)** — `docs/masterplan-v14/BRACERUM_PARK_V14_2026-11-02.pdf`, agora a
  fonte do `build_data.py`/`build_lotes.py`. Mudou: **614 lotes** (Q38 com 16, áreas novas; errata dos nomes
  L013–L016), Q04.L017 = 1.410 m², **Outlet 47.410 m² desenhado loja por loja**, "Condo" → **"Residence"**.
  Registro em `docs/masterplan-v14.md` §6.
- **Outlet com fases** (desenho "Área vendável 1ª fase 17.870 m², 57 lojas" e peça "Premium Outlet" do cliente):
  1ª fase em volumes, loja por loja; as duas pontas = **2ª fase, cinza hachurado** com rótulo "Fase 2 ·
  liberação futura". **Q04** (faixa atrás do Outlet) em grade, um galpão por lote. Detalhes em
  `docs/3dmasterplan/README.md` ("Revisão do V14 de 02/11/2026").
- **A confirmar:** total do quadro (766.690 m² usa a Q04.L017 de 1.650; os nomes somam 766.449 m²); errata da
  Q38; o "praça de alimentação" citado pelo cliente — não está rotulado no V14.
- **"Bracerum Market" do folheto (06) = Bracerum Outlet Premium** (cliente, 2026-11-10): virou um ponto só,
  **"Bracerum Outlet Premium"**, em L — a maquete tem agora **22 pontos** (numeração andou uma casa a partir do
  Centro Tecnológico). "Bracerum Market" ficou só no Supermercado + 12 lojas.

### Maquete × CV CRM — disponibilidade ao vivo (2026-11-09)
- **`api/lotes-status.js`** (primeira função da Vercel do projeto) lê o mapa de disponibilidade do
  **CV CRM** (`bracerum.cvcrm.com.br`, empreendimento **4** = loteamento; na API 3 = Hotel, 7 = Residence, 9 = Outlet)
  e devolve só `{lotes: {"Q07.L014": "r"|"v"|"b"}}`, com cache de 60 s na CDN. A **`3dmasterplan/`** pinta
  os lotes ocupados, tira-os da simulação e mostra a contagem na legenda; sem a função tudo fica à venda.
  No CV a quadra vem no bloco ("Quadra Q02") e o lote na unidade ("L003") — os lotes da maquete casam.
- Precisa de `CVCRM_TOKEN` (segredo) e `CVCRM_EMAIL` nas variáveis do projeto na Vercel. O `pacote_vercel.py`
  já leva a pasta `api/`. Detalhes e pendências em `docs/3dmasterplan/README.md` ("Disponibilidade ao vivo").
- **Conferido com o CV real em 2026-11-09** (usuário CONEXAOSITECV, e-mail `matheus337.martins@gmail.com`,
  com ponto): 626 unidades reconhecidas, `Q02.L003` reservado. **No ar desde 2026-11-09** (`CVCRM_TOKEN`
  sensível e `CVCRM_EMAIL` nas variáveis de Production da Vercel; `bracerumpark.com/api/lotes-status`).
- **2026-11-11:** o CV passou a ter os 614 lotes do V14 de 02/11 e a unidade veio como "016" (sem "L") — a função
  aceita os dois. **Quadras compradas bloqueadas no CV pela API:** Q02, Q06, Q07, Q13, Q14 (**FSB**) e Q24
  (**Bracerum**), 96 lotes, motivo "Solicitação da Diretoria"; na maquete aparecem como Indisponível. O nome do
  comprador fica só na descrição do bloqueio, dentro do CV — a função não o publica.

### Cartões de visita digitais (v6.6 — 2026-11-09)
- Página aberta pelo QR Code do cartão impresso, no mesmo padrão do linktree (independente, sem
  `style.css`/`script.js`/`i18n.js`, mesma chave `bp-lang`, PT/EN/ES, `tracking.js`). **Visual próprio: preto
  (`#000`) e branco puro, sem foto de fundo** (pedido do cliente em 2026-11-09) — a foto do botão do site
  fica em tons de cinza e o logo é o `logo-horizontal-white.svg`. Não voltar aos tons bege do site aqui. **Seis cartões**,
  com os dados dos cartões impressos enviados pelo cliente em 2026-11-09:
  `/cleberpavao` (Business Development) · `/sydneysavi` (Sydney Marcos Savi, Business Development) ·
  `/athospavao` (sem cargo no cartão) · `/juniopadua` (Junio Felipe de Pádua, Arquiteto) ·
  `/vaniarosa` (Vania Cunha da Rosa, Advogada) · `/omarapetz` (Omar Germano Apetz, sem cargo, só PY —
  cartão de 2026-11-11).
- Conteúdo: nome, cargo, **WhatsApp e e-mail pessoais** e **Instagram, LinkedIn e site do Park**, mais o
  botão **"Salvar contato"** (vCard 3.0 com cargo, telefones, e-mail, site e redes —
  `data-track="save_contact"`). **Um botão de WhatsApp por número, o do Brasil primeiro (principal) e
  o do Paraguai em seguida** (pedido do cliente); quem só tem um número (Junio só BR, Vania só PY)
  mostra só esse. No vCard o primeiro número é o `pref`.
- **Tudo é gerado** por `docs/build_cartoes.py` (lista `PESSOAS`): `<slug>/index.html`,
  `<slug>/<nome-completo>.vcf` e os QR Codes em `docs/cartoes/` (`qr-<slug>-ink.svg` para fundo claro,
  `-cream.svg` para fundo escuro, `.png` 1640 px; nível Q, URL limpa sem utm — o `tracking.js` já
  registra a página de entrada). **Não editar o HTML gerado.** CSS/JS compartilhados em `cartao/`; o
  cargo traduz por `data-en`/`data-es` no próprio elemento.
- **Cartão novo:** acrescentar a pessoa em `PESSOAS`, rodar o script (`pip install segno` para o QR) e
  pôr o rewrite `/<slug>` (e o redirect com maiúsculas) no `vercel.json`. Slug = primeiro nome + último
  sobrenome, em minúsculas.
- O e-mail geral `bracerumpark@bracerum.com` que aparece no rodapé do cartão impresso **não** está na
  página (não foi pedido) — acrescentar no grupo "Bracerum Park" se o cliente quiser.

### Links dos folders e rastreamento (v6.5 — 2026-11-06)
- **Seis links de folder** (`/FolderResidence/`, `/FolderPark/`, `/FolderResort/`, `/FolderBusinessCenter/`,
  `/Foldermapadisponibilidade/`, `/FolderLP/`). São **Routing Rules do projeto na Vercel** (painel → Routing
  Rules, não o `vercel.json`): 307 levando `?utm_source=folder&utm_medium=offline&utm_campaign=folder-<nome>&utm_content=<Caminho>`.
  **Desde 2026-11-10 apontam para as LPs** (ver "Landing pages dos folders" acima), não mais para a home.
- **`tracking.js`** (carregado com `defer` nas 7 páginas, no linktree e no `3dmasterplan`, via `../`):
  carrega GA4 e Meta Pixel a partir do `CONFIG` no topo do arquivo (vazio = desligado), guarda a origem
  (utm, gclid, fbclid, referrer, primeira e última visita) em `localStorage` `bp-attrib` — exposta por
  `window.bpAttribution()` para a futura página de captura mandar ao **CVCRM** em campos ocultos — e mede
  cliques (WhatsApp/telefone/e-mail viram `Contact` no Meta), seções vistas e rolagem. `?bpdebug=1` mostra
  os eventos no console. Evento manual: `data-track="nome"` ou `window.bpTrack('nome', {...})`; o lead
  deve disparar `bpTrack('generate_lead', …)` (vira `Lead` no Meta).
- **LGPD:** resolvido em 2026-11-12 com o aviso de cookies do `tracking.js` (ver "Google Analytics 4 + Clarity").

### Linktree (v6.4 — 2026-11-03)
- `linktree/index.html` → **bracerumpark.com/linktree** (pasta com `index.html`, funciona em qualquer host
  estático, com ou sem barra final — os caminhos são relativos `../`). O site é servido pela **Vercel a partir do
  `main`**, que reúne o site, o linktree e a maquete `3dmasterplan/` (até 2026-11-04 a maquete só existia no
  branch `claude/zealous-shannon-p20inw` e sumiu do ar quando o `main` foi publicado — **o que for ao ar tem que
  passar pelo `main`**, senão uma publicação apaga a outra); o `vercel.json` garante `/linktree` sem barra e redireciona `/3dmasterplan` e `/3DMasterplan` para `/3dmasterplan/` (o arquivo do site continua servido como está). Quatro grupos pedidos pelo cliente:
  **01 Site** (cartão com foto + atalhos Masterplan/Tributação/Hotel/Resort/Select), **02 WhatsApp**
  (Cleber · PY e Sydney · BR, mensagem pré-preenchida no idioma ativo), **03 Redes sociais** e
  **04 Localização** (Google Maps + o mapa logístico da home).
- **Página independente de propósito:** não carrega `style.css`/`script.js`/`i18n.js` (145 KB) — quem
  chega vem da bio do Instagram, no celular. Mesmos tokens, tipografia e cantos do site; dicionário
  EN/ES inline e a **mesma chave `bp-lang`**, então o idioma escolhido vale nos dois lados.
- Fundo `assets/web/fotos/park-aereo-rio-1000.jpg` (cópia leve da vista aérea) e imagem de
  compartilhamento `assets/web/og-linktree.jpg` (1200×630, URL absoluta no `og:image`).
- **Redes sociais = só os perfis oficiais do Park** (pedido do cliente, 2026-11-03): Instagram
  `@bracerumpark`, Facebook (`profile.php?id=61594419791801`) e LinkedIn (`company/bracerumpark`). Os
  Instagrams pessoais de Cleber e Sydney saíram do linktree (continuam no footer do site).

### Masterplan V14 — planta mais nova, base da maquete 3D (2026-10-29)
- **O cliente enviou o "Masterplan BRACERUM PARK V14 — 28/10/2026 — lotes identificados"** (mesma
  prancha e mesmas coordenadas do V12, com o **nome oficial de cada lote** escrito dentro dele:
  `LTIND.Q07.L014.A01250.ESQNAO.RT.L` = quadra, lote, área de contrato, esquina, forma, frentes).
  Registro, quadro de áreas literal e o que mudou em **`docs/masterplan-v14.md`**; o PDF está em
  `docs/masterplan-v14/`. **Onde diverge do V12, vale o V14.**
- **Principais mudanças:** **615 lotes, 766.693 m²** (Q01–Q42; Q37 recinto e Q11 Administração fora da
  oferta); **Resort 31 lotes, 38.072 m²** (eram 141, 142.067 m²) na borda junto à pista; **Condo 67
  torres, 1.200 aptos, 114.273 m²**; **Bracerum Club** 40.706 m² (piscina olímpica, tênis, padel, Salão
  de Eventos); Outlet 61.850 m²; Supermercado + 12 lojas 4.606 m²; Bombeiros + Posto Policial +
  Ambulatório + Escola/Creche + E.T.A. no vértice norte; Refeitório, Grêmio e **Hub de serviços** (8
  lotes) junto à pista; Gate 1.210 m²; 1.986 autos + 500 motos. Hotel, Convenções e aeroporto iguais.
- **A confirmar** (§5 do documento): Q04.L017 1.650 × 1.410 m²; tabela de preços nova para os 615 lotes
  (a v3.1 é do V14-02); Q11 fora da oferta; "Bracerum Market" × "Bracerum Outlet" na faixa vertical.
- **Só a maquete 3D foi atualizada.** O site continua sem mexer; quando for liberado, rever o §8 do
  `docs/masterplan-v12.md` com os números do V14.

### Masterplan V12 — fonte de verdade da implantação (2026-10-16)
- **O cliente enviou a planta "BRACERUM PARK — VERSÃO 12 — 01-10-26"** (AutoCAD, vetorial, escala
  1:1000). Registro completo, setor por setor, em **`docs/masterplan-v12.md`**; o PDF original, a
  prancha renderizada, o mapa com os 33 setores numerados e a tabela de rótulos estão em
  `docs/masterplan-v12/`. **Ler esse documento antes de mexer em qualquer número, pino ou texto que
  fale de onde as coisas ficam no parque.** Onde diverge do Catálogo V15
  (`assets/renders/masterplan-implantacao.jpg`, de onde saíram os números atuais do site) ou do R04,
  vale o V12.
- **Orientação:** o norte da prancha aponta para a **direita**. Topo = PY-19 (oeste) · direita =
  Hotel/Convenções/Escola/Resort · baixo = pista · esquerda = aeroporto/ETE. O documento usa
  acima/abaixo/esquerda/direita da prancha, que é como o cliente lê a planta.
- **O que mudou desde o V15:** a **entrada** (Clube do Caminhoneiro + pátio de caminhões + posto em L
  + quadra + Gate de 680 m²) saiu do canto superior esquerdo para o **meio da frente da PY-19**; entrou
  o **Outlet** (57.750 m², em L, ao lado da entrada) e o **Supermercado** (4.334 m²); o shopping/
  academia saiu; o **Centro Tecnológico + Espaço Business** (2.340 m²/piso) fica na esquina da Via
  Costeira com o acesso do Resort; a **creche** (2.083 m²) foi para o bloco de serviços junto à pista,
  com Refeitório e Resgate (7.748 m²); entraram **Escola** (2.775 m²/piso), **Condomínio Vertical**
  (38 torres, 608 aptos, 49.704 m²), **Grêmio Recreativo** (2.975 m²) e um **canal de drenagem** com
  ponte; a **ETA** separou-se da ETE (foi para junto da Escola); os lotes viraram quadras de
  **20.000 m² (200 × 100 m)**, total **781.777 m²** (era 989.642 m² em quadras de 40.000 m²), riscadas
  em módulos de 25 × 50 m; estacionamento cidade/hotel **2.036 vagas** (era 1.700). Hotel (384 studios,
  30.000 m²), Convenções (13.500 m², 1.200 lugares), Resort (141 lotes, 142.067 m²) e aeroporto não
  mudaram.
- **O site ainda não foi atualizado para o V12** — a lista do que está desatualizado, com arquivo e
  linha, está no §8 do documento. O ponto mais grave: o render de fundo do masterplan da home
  (`assets/web/vista-aerea-park-02.jpg`) mostra o **layout do V15** (entrada no canto) — pino nenhum
  conserta isso; precisa de vista aérea nova ou trocar o fundo.
- **Respostas do cliente (2026-10-16)** — valem sobre qualquer dado anterior:
  - **Pista: 1.460 m.** É o número público (substitui os 1.480 m de 16/09).
  - **Fábricas Bracerum: "não colocaremos mais".** Sai o pino "Fábricas Bracerum" do masterplan. Os
    outros textos sobre as fábricas do grupo (`bracerum.html`, "Steel Frame do grupo") ficam para
    confirmar com o cliente antes de mexer — lista no §8 do documento.
  - **Lotes: venda** (não locação), fracionável a partir de um módulo de 25 × 50 m (**1.250 m²**).
  - **"Ambulatório" em tudo** — nunca "hospital" (a planta escreve hospital). As "enfermarias" que
    o site cita são o mesmo espaço e trocam junto.
  - **Itens "VALIDAR" do quadro estão validados:** Clube do Caminhoneiro 40.065 m², quadras/campos
    5.000 m², quadras/quiosques + posto/salão/restaurante 7.250 m².
- **Prompt da vista aérea do V12** (2026-10-16): `docs/prompt-aerea-v12/PROMPT-ASTRA-6-AEREA-V12.md`,
  para o ChatGPT Astra-6 gerar a aérea nova (sem legenda, no lugar real), com 8 referências sem
  texto. A principal é a **A**, câmera exata com os volumes lidos da planta, gerada por
  `docs/prompt-aerea-v12/build_refs.py`. **Localização:** a planta só encaixa na única curva da PY-19
  nesse trecho (−25,7715 / −57,7333, o mesmo ponto do `PARK` do site), com o parque a leste da
  rodovia e ao sul da curva. Pelo OpenStreetMap essa curva é o km ~36,8 contado do início da PY-19
  em Villeta; o cliente fala em km 35 (deve ser a origem da quilometragem — confirmar se ele souber
  o marco). Torres do condomínio vertical: planta em H com 16 vagas → 4 pavimentos.
- **Primeira aérea gerada pelo Astra-6** (2026-10-16, `docs/prompt-aerea-v12/gerada-v1-obliqua.webp`):
  aprovada como base de estilo. A **variação 90°** (vista de cima, na mesma orientação — rodovia em
  cima, pista embaixo) tem prompt próprio na seção 6 do mesmo documento e guia própria, a **A90**
  (`ref-A90-zenital-volumes.png`, também gerada pelo `build_refs.py`; em 4K a 300 dpi como
  `ref-A90-zenital-volumes-4k.png` 3840×2560 e `…-4k-16x9.png` 3840×2160, com a maquete numa grade de
  0,5 m e o entorno desenhado na resolução final). É a candidata a fundo novo do
  masterplan da home (pinos remarcados, quando o site for liberado) e o take B do filme.
- **🚫 Não mexer no site até o usuário liberar** (pedido dele em 2026-10-16). O V12 e as respostas
  ficam só registrados em `docs/` e aqui; nenhuma página, `home.js`, `i18n.js` ou asset publicado
  muda por enquanto. **Exceção liberada em 2026-11-12:** o masterplan da home virou a maquete 3D
  (ver "Masterplan 3D na home") — com isso o fundo V15 e os pinos do §8 deixaram de existir.

### Masterplan 3D — aplicação fora do site (2026-10-19)
- **`3dmasterplan/`** é uma maquete 3D interativa do **V14 de 28/10/2026** (era do V12 até 2026-10-29;
  three.js 0.169.0 vendorizado, sem CDN): gira/aproxima/move, clique num dos **22 pontos do mapa** (os
  da legenda do folheto do cliente, 2026-10-20, com nome e ordem dele — o 06 "Market" virou parte do Outlet
  Premium em 2026-11-10 —, + Bracerum Club e Refeitório/Grêmio/Hub, que o V14 trouxe; cartão com números, fotos do site e link) ou em **lote**
  (615, com nome oficial, feição e preço — ver abaixo), vista geral, de cima, tour, régua, rótulos, hora
  do sol com sombra real, PT/EN/ES pela mesma chave `bp-lang` do site e links por área (`#hotel`,
  `#lote-Q38.L001`, `#lotes-Q38-Q39`). Documentação completa em **`docs/3dmasterplan/README.md`**.
- **Desde 2026-11-12 está na home**, embutida no lugar do masterplan antigo (ver "Masterplan 3D na
  home"); até então era só "aplicação fora do site". Publicada junto, abre em `bracerumpark.com/3dmasterplan/` — **em minúsculas** (o cliente sugeriu
  "/3DMasterplan"; com maiúsculas só por redirecionamento na hospedagem).
- **Dados gerados** por `docs/3dmasterplan/build_data.py` (classe `Maquete14`, lê o PDF do V14), que
  reaproveita o `build_refs.py` da vista aérea (mesmas alturas). As **alturas e a arquitetura são
  estimativas** — a planta não define altura; a interface avisa. Textos e números dos cartões ficam em `AREAS` no `3dmasterplan/app.js`.
- Usa imagens do site por `../assets/` — não mover a pasta para outro nível sem trocar a meta
  `bp-assets`.
- **Lotes à venda com preço (2026-10-20).** O cliente mandou a Política Comercial P1 (Tabela de Preços
  v3.1, rev. 14/10/2026, versão pública) e o Mapa de Lotes MP14 do **Masterplan V14-02 (09/10/2026)** —
  PDFs em `docs/lotes-p1/`. **A unidade de venda é o lote de ~1.250 m² (25 × 50 m), `LTIND.Qxx.Lyyy`:
  612 lotes, 765.960 m², quadras Q01–Q42** (Q37 = recinto alfandegado, fora da oferta) — isso substitui
  os "41 lotes" e a referência C?-L? da maquete. Categorias Vitrine/Business/Padrão/Interna (×1,15/1,10/
  1,00/0,90), três janelas (Expo até 13/11/2026 a US$ 160/m² Padrão; Pós-Expo US$ 185; Fase 1 plena
  US$ 220 a partir de 01/04/2027), faixas por quantidade e três pagamentos. O modo "Lotes à venda" da
  maquete calcula o valor de cada lote e de simulações; os dez exemplos da tabela conferem. **Os galpões
  ilustrativos ficam visíveis no modo de lotes** (pedido do cliente em 2026-10-20). Preços em
  `3dmasterplan/data/precos.json` (editar à mão quando sair tabela nova); lotes gerados por
  `docs/3dmasterplan/build_lotes.py`.
- **Lotes do V14 (2026-10-29).** O `build_lotes.py` agora lê os **nomes oficiais escritos no PDF do V14**
  (`LTIND.Qxx.Lyyy.A0xxxx.ESQ….FORMA.FRENTES`): **615 lotes, 766.693 m²**, todas as áreas de contrato
  (nada mais medido com ≈) — bate com o quadro do V14. A Q38 juntou-se à Q39 (13 → 17 lotes) e a Q11
  (Administração) saiu da oferta; Q37 continua fora. O cartão do lote mostra o nome oficial e a feição
  (esquina/meio, retangular/poligonal, frentes). Os preços e a regra de categoria seguem a Tabela v3.1;
  nenhum lote mudou de categoria e os quatro novos da Q38 são Interna. Rótulos duplicados do PDF e o
  que confirmar: §4–5 de `docs/masterplan-v14.md` e `docs/3dmasterplan/README.md`.

### Fotos finalizadas do cliente (v6.3 — 2026-09-28)
- **Fonte:** pasta do Google Drive "Imagens BracerumPark Finalizadas" (id `1CETdiYdL13Jhh2twQe6kAF10yvMt1YF6`),
  51 renders PNG 1672×941 com nome genérico ("Imagem do Codex …"), seis deles repetidos. Os originais
  **não** estão no repositório; as versões web ficam em `assets/web/fotos/` (35 arquivos, 1600 px, JPG 80%,
  10 MB no total), com nome pelo conteúdo (`hotel-cupula-dia.jpg`, `portaria.jpg` etc.).
- **Trocado:** heros da home, do hotel, do resort e da qualidade; blocos Hotel/Resort da home; galeria
  "Fotos do Parque"; imagens do "Como funciona"; galerias do hotel, do resort e da qualidade; bandas de
  bracerum/tributação; e os passadores de fotos dos pinos do masterplan (`home.js`). Legendas que mudaram
  de assunto ganharam texto novo nos três idiomas (`gal.7`, `ph.g2/g4/g6/g7`, `pr.g1–g5`, `pq.g4/g5`).
- **Mantido de propósito (sem equivalente na pasta nova):** a planta do masterplan
  (`vista-aerea-park-02.jpg` — os pinos estão calibrados nela; as vistas aéreas novas têm outro
  enquadramento), fábrica Bracerum, ETE/ETA, tudo do Select menos o posto (shopping, market, comercial,
  apoio ao caminhoneiro), escritórios dos passos 2 e 5, desenhos técnicos da qualidade e a implantação/
  vista aérea R04 do Resort (o texto cita essas três leituras oficiais).
- Os arquivos antigos que ficaram sem uso (`assets/park/hotel-*`, `resort-lago-*`, `assets/renders/*`
  com vermelho/marca d'água OTIFF) continuam no repositório — **apagar só com o ok do cliente**.

### Logos dos sub-projetos e favicon (v6.2 — 2026-09-14)
- **Os selos do cliente entraram no ar.** `hotel.html`, `resort.html` e `select.html` trocaram o
  lockup tipográfico provisório (`<p class="sublogo">`, agora removido do CSS) pelo SVG real, e os
  três blocos `.proj` da home trocaram o `.proj__mark` de texto pelo mesmo selo. Lockups escolhidos:
  `Logo Hotel 02`, `Logo Resort 04` e `Logo Select 01` — são os três que trazem o mesmo arranjo
  (losango em cima, palavra Bracerum, descritores miúdos), então lidos em sequência formam família.
- **Por que os SVGs do cliente não vão direto para o `<img>`.** Eles saem do Illustrator com
  `<text>` vivo em fontes proprietárias (`NotoSerif-ExtraCondensed*`, `HelveticaLTPro-Bold`).
  Dentro de um `<img>` o SVG é um documento isolado: a webfont que a página carrega **não chega
  nele** e o texto cai numa serifada de sistema, com larguras erradas — o logo sai deformado.
  `docs/build_logos.py` redesenha o texto como `<path>` (Noto Serif variável em `wdth=62.5` para a
  ExtraCondensed, Liberation Sans Bold no lugar da Helvetica LT Pro) e grava em `assets/logo/`
  `{hotel,resort,select}-{cream,ink}.svg`. Conferido contra o PNG de referência do próprio cliente
  (`assets/Bracerum Hotel/PNG/Logo Hotel 02@200x.png`): bate. **Os SVGs originais do cliente ficam
  onde estão** — são a fonte, não o arquivo publicado. Se ele reenviar um logo, rodar o script de
  novo em vez de editar o arquivo gerado.
- **Altura por logo, não a mesma para os três.** O lockup do Hotel tem a palavra "Bracerum" muito
  maior dentro da caixa que os do Resort e do Select; com a mesma altura os três saíam em pesos
  diferentes. Daí `--sublogo-h` / `--mark-h` com um valor menor só para o hotel.
- **`.pagehero img` virou `.pagehero > img`.** A regra do fundo do hero (`position:absolute`,
  `height:114%`) pegava qualquer imagem dentro da seção — inclusive o selo novo.
- **Favicon.** `assets/favicon.svg` é gerado pelo mesmo script a partir de
  `assets/FavIcon{Preto,Branco}.svg`: **um arquivo só**, que troca de cor sozinho com
  `prefers-color-scheme` (ink `#0e0d0b` no claro, creme `#fff8ef` no escuro). Não são dois `<link>`
  com `media` porque o **Chrome ignora o atributo `media` em `<link rel="icon">`** — a media query
  tem que morar dentro do SVG. Junto vai `assets/apple-touch-icon.png` (180×180, marca creme sobre
  ink), que é o que o iOS usa na tela de início e não aceita SVG. As sete páginas declaram os dois.
  **Nota:** a marca do cliente é uma faixa de 2,5:1, então na aba ela aparece deitada (16×6 px).
  Se ele quiser um ícone que preencha o quadrado, é preciso uma versão recortada da marca — pedir.

### Regras de design **obrigatórias** (definidas pelo cliente)
- **Paleta: preto, branco e bege/marrom** (`--ink #0e0d0b`, `--paper #f7f3ea`, `--sand #cbb88f`, `--brown #473315`). **Zero vermelho.** Azul só nos três casos pedidos pelo cliente: a faixa institucional da Bracerum (`--brc-blue #1c4d9d`), a água do mapa (semântica) e a iluminação cênica do render do hero.
- **Tipografia: Helvetica** (UI/corpo, stack de sistema) **+ Noto Serif** (display/títulos, itálico como ênfase no lugar de cor).
- **Cantos quadrados** — sem border-radius chamativo.
- **Nav oculta enquanto o hero está em tela cheia**; entra deslizando após rolar. **Não existe menu lateral/painel** (removido a pedido).
- Referências de motion aprovadas: zoom por área do masterplan estilo **oftheoak.co.uk/oak-species**, infográfico com destaque no scroll estilo **freehand.ai**, qualidade geral estilo **oryzo.ai**.

### Entrada de idioma
**Não existe tela de escolha de idioma antes do site** (removida a pedido do cliente na v6.2). O site
abre direto no hero: `i18n.js` aplica o idioma salvo em `localStorage` ou, na primeira visita, o do
navegador, e dispara `bp:langready` → `script.js` roda o loader e entrega o hero. O timeout de
segurança de 4s continua, caso o i18n não carregue.

A troca de idioma vive em **dois seletores que nunca aparecem juntos**: `.hero__lang` (canto superior
direito do hero) enquanto o hero ocupa a tela, e o `.lang` da nav depois que ela entra. Quem faz o
revezamento é o módulo `nav()` do `script.js`, na mesma rolagem que mostra a nav (classe `is-off` no
seletor do hero). **O seletor do hero é necessário**: a nav fica escondida sobre o hero, então sem ele
a primeira tela ficaria sem nenhuma forma de trocar de idioma. Nas páginas internas a nav tem
`data-always="true"` e está sempre visível — lá não há (nem precisa de) seletor no hero.

### Idiomas (i18n.js)
O HTML carrega **português**; `i18n.js` traz dicionários **EN** e **ES** que sobrescrevem via `data-i18n="chave"`. Chave ausente cai no PT original — a página nunca quebra. Conteúdo dinâmico (pinos, POIs, listas do mapa) usa objetos `{pt,en,es}` lidos pelo helper `tr()` e re-renderiza no evento `langchange`.
**Atenção:** o helper chama-se `tr()` e **não** `L()`, porque `L` é o global do Leaflet. Ao adicionar texto novo, incluir a chave nos dois dicionários (há um script de conferência no histórico da sessão).

### Estrutura do index (ordem definida pelo cliente na v5)
loader → hero → **respiro** → **masterplan 3D** (título + a maquete `3dmasterplan/` num iframe
`?embed=1`, desde 2026-11-12 — antes era a vista aérea com zoom por área, ver v6.1) → galeria sanfona "Fotos do Parque" (o
**Clube saiu** — está dentro do Select) → **bloco Hotel** → **bloco Resort** → **bloco Select** →
"Como funciona" (seção de exatamente `100svh` fixada com `ScrollTrigger.pin`. **A altura fixa é o que
evita a sobreposição e o espaço em branco da v2** — se mudar o conteúdo, manter o bloco cabendo em uma
tela) → mapa Leaflet dark full-bleed → **Villeta** (um ato só: as quatro razões em sanfona, a prova
em números e a esteira de logos) → **Tributação** (um ato só: o argumento, as quatro cifras que
contam ao entrar na tela e a conclusão em marrom com o CTA) → faixa Bracerum → footer.

### Masterplan novo e passador de fotos (v6.1 — 2026-09-03) — *substituído pela maquete 3D em 2026-11-12*
- **A planta mudou** para `assets/Vista Aerea Park 02.png` (3570×2080, enviada pelo cliente). A
  versão web é `assets/web/vista-aerea-park-02.jpg`, 2600×1515 a 80% — 2200 px ficava mole no zoom
  de 2,2× e 2800 px não compensava os 60 KB a mais. A vista antiga saiu do repositório.
- **Os 10 pinos foram remarcados** sobre a nova imagem, conferidos com recortes ampliados e um
  grid em % (o script está no histórico da sessão). Coordenadas atuais: Clube 33/30 · Portaria
  39,5/33,5 · Fábricas 32/42,5 · Lotes 55/45 · ETE-ETA 27/42 · Hangares 20/58,5 · Pista 33/71 ·
  Convenções 77/32,5 · Hotel 77,5/27,5 · Resort 72/40.
- **O losango passou a marcar o ponto.** O pino é uma linha (losango + rótulo) e o
  `translate(-50%,-50%)` centrava a linha inteira, jogando o losango para o lado do lugar real.
  Agora o deslocamento é de meio losango (`-7px`), e `.pin--left` usa `calc(-100% + 7px)`.
- **O cartão virou um passador de fotos.** Cada área tem `imgs: []` em vez de `img` — Hotel com 6,
  Centro de Convenções com 7, Resort com 6. Setas, pontos de posição, arrasto e setas do teclado.
  Só a foto atual e as vizinhas recebem `src` (o resto fica em `data-src`), senão abrir o cartão
  do Hotel puxaria seis imagens de uma vez.
- **O palco cabe numa tela.** `.masterplan__viewport` era `100svh` *mais* o respiro do topo, então
  a seção era mais alta que a tela e o rodapé do cartão nascia fora do enquadramento. Agora é
  `calc(100svh - respiro)`.
- Cartão e botão "vista geral" alinhados à mesma coluna do resto da página (`--pad-align`).

### Fusão de blocos e alinhamento geral (v6 — 2026-09-03)
- **Villeta virou um ato só.** "Empresas" e "Futuro de Villeta" eram duas seções sobre o mesmo
  assunto, separadas por 300 px de vazio. Agora: argumento (`.fatos`, sanfona de quatro razões com
  `<button>` + `aria-expanded`, altura animada por `grid-template-rows:0fr→1fr` — nada de medir
  `scrollHeight`), prova (`.prova`, eyebrow e números na mesma linha) e a `.esteira`, marquee CSS
  dos logos com máscara nas pontas, que para no hover e some com `html.no-motion`.
- **Tributação virou um ato só.** O teaser e o bloco de assessoria tinham dois CTAs concorrendo.
  Agora: argumento → `.cifras` (1% · 100% · 20 anos · 10 anos, que contam ao entrar na tela;
  o texto do HTML é a fonte da verdade se o JS não rodar) → `.tax__close` marrom com o CTA
  principal (`.btn--paper`) e o secundário (`.linkarrow`). Os quatro números saíram de
  `tributacao.html` — não invente outros.
- **Uma coluna só, no site inteiro.** Na home o conteúdo nascia em 70 px (masterplan, galeria,
  mapa), 120 px (etapas, footer) e 190 px (blocos de projeto) na mesma página. O `--pad-align`
  agora vale também para `.masterplan__head`, `.gallery/.loc .section__head`, `.steps__pin` e
  `.footer` — todas as seções de todas as páginas começam na mesma coluna (medido com
  `alinha.js` no histórico da sessão).
- **Véu no masterplan.** O título dividia espaço com os rótulos dos pinos e os dois ficavam
  ilegíveis; `.masterplan__head` ganhou degradê próprio.
- **CSS morto removido** (`.img-reveal`, `.on-dark`, `.btn--solid-dark`, `.contact-card__phone`,
  `.section--light`) e **5 chaves de i18n órfãs** (`nav.companies`, `loc.routeOn`, `loc.parkAt`,
  `loc.away`, `gal.6`). Os dicionários EN/ES estão com 486 chaves cada, em paridade e sem órfãs.
- **Peso.** Páginas internas: 206 KB → 160 KB de código próprio (-22%).

### Revisão de acabamento (v5.1 — 2026-09-03)
Passagem de QA nas páginas novas, com render real no Chromium em 1600×900, 1800×700 e 390×844.
O que mudou e **por que não voltar atrás**:
- **Coluna única.** `--pad-align` (`max(--gap, (100% - --max)/2 + --gap)`) alinha à coluna do
  `.section` tudo que sangra de borda a borda: `.pagehero__in`, `.specbar`, `.strip`, `.proj__body`,
  `.proj__mark` e `.img-band__copy`. Antes o texto do hero começava 120 px à esquerda do corpo.
- **`.section--dark` sangra.** O `.section` é uma coluna de 1360 px; o bloco escuro pintado só nela
  deixava tarja bege dos dois lados em tela larga. Agora um `::before` de `100vw` pinta o fundo
  inteiro e só o conteúdo fica na coluna.
- **Grade de cartões sem buracos.** A linha era o `gap:1px` sobre um fundo pintado — com 6 cartões em
  4 colunas as células que sobravam viravam retângulos pretos. Agora cada `.card` desenha a própria
  borda e a coluna é explícita (`--cols`, `.cards--3` para blocos de 3 e 6).
- **Tira de fotos.** A barra de rolagem nativa saiu. O JS envolve cada `.strip` num `.striprail`,
  esconde a barra e monta régua de posição + setas (`.strip__ui`); a tira arrasta com o mouse, anda
  com a roda e a régua é clicável. **Sem JS a barra nativa volta** (a regra que a esconde é
  `.striprail > .strip`) — é o único jeito de andar com a tira nesse caso.
- **Hero.** `min-height` em vez de `height`: em janela baixa e larga o título subia por baixo da nav.
  Dois véus (vertical + lateral a 100°, vertical no celular) garantem contraste sobre render claro.
  A imagem é 114% da altura porque o parallax do GSAP a desloca ±6% — no tamanho exato aparecia
  faixa de fundo no topo (vale também para `.proj__media img`).
- **Ritmo.** Duas seções seguidas do mesmo tom somavam 300 px de vazio; agora 66 px no mesmo tom e
  110 + 110 na troca de tom.
- **Legibilidade.** Parágrafos do `.split` ganharam respiro (vinham colados). Desenho técnico usa
  `.split__media--plan` (proporção natural, `object-fit:contain`) — o recorte 4:3 cortava o título e
  as notas do corte viário.
- **Ligações mortas.** `#contato` não existia em hotel/resort/select/qualidade: o botão "Fale
  conosco" da nav não fazia nada. O id está no `<footer>`. Dois botões estavam sem modificador de
  cor (`class="btn "`) e sumiam no hover.
- **Recado interno fora do ar.** A seção de tipologias do Resort publicava três cartões "Aguardando
  dados — a preencher com o quadro de áreas do cliente" e o hotel dizia "assim que o cliente fechar
  esse escopo". Virou convite comercial ("Pedir as plantas das casas") com âncora no contato.
- **Legendas da galeria** (18) e o `aria-label` da tira agora têm chave em EN e ES — estavam em
  português no site inglês.
- **Selo dos sub-projetos.** Os heros de hotel/resort/select usam o lockup `.sublogo`
  (BRACERUM + nome em serifada). **Os logos/selos enviados pelo usuário não chegaram a esta sessão**
  (árvore limpa, nenhum branch remoto os traz) — quando chegarem, trocar o `<p class="sublogo">` pelo
  `<img>` do SVG.

### Páginas de projeto (v5)
Cada sub-projeto tem página própria, montada a partir do **masterplan R04** (PDF do OTIFF, set/2026):
- `hotel.html` — Bracerum Hotel + Centro de Convenções + auditório de 1.200 lugares.
- `resort.html` — condomínio fechado, 142.067 m², clubhouse, lago e quadras.
- `select.html` — curadoria de comércio (shopping, academia, posto, market) e de serviços de apoio.
- `qualidade.html` — hierarquia viária, drenagem, áreas verdes e sustentabilidade.

Os blocos `.proj` da home e os heros `.pagehero` usam a mesma regra: **a imagem é link e o botão
também é link de verdade** — o cliente reclamou de botão sem ação, os dois navegam.

### Renders do masterplan R04
`assets/park/` tem 42 renders extraídos do PDF (`pdfimages` pega a maior imagem embutida de cada
página, sem a marca d'água do OTIFF, que é um objeto sobreposto). 7,3 MB no total, 1400 px de largura.
O texto do PDF vem com **fonte subset**: os glifos estão deslocados (ASCII +0x273 numa fonte, +0x1D
noutra) — o decodificador está em `/tmp/pdf/dec.py` no histórico da sessão, se precisar reler o PDF.

**Assets órfãos:** 47 MB de renders originais do cliente em `assets/` (`Hotel.jpg`, `convenco2.jpg`,
`Clube.jpg`, `INTERNAS PARK *.png` etc.) não são referenciados por nenhuma página — as versões
web estão em `assets/web/` e `assets/park/`. São material-fonte do cliente: **não apagar sem
perguntar**. O site entregue tem 2,05 MB na home.

**Superado pelo Masterplan V12 (2026-10-16)** naquilo que diverge — ver `docs/masterplan-v12.md`.
**Dados oficiais do R04** (usar estes, não os do catálogo V15 quando divergirem):
terreno +1.800.000 m² · Resort 142.067 m² · parcelas industriais 987.304 m² · pista de 1.280 m ·
auditório 1.200 pessoas · 12 setores principais.
**Superado (2026-10-16): a pista é de 1.460 m** — ver Masterplan V12.
**Resolvido (2026-09-16):** o cliente confirmou **1.480 m de pista** (o catálogo V15 vale sobre os
1.280 m do R04) e que o **heliponto fica no pátio dos hangares**, não na cabeceira da pista — é o que
mostra a filmagem aérea enviada. O pino "Hangares" do masterplan passou a citar o heliponto e o pino
"Pista de pouso" deixou de citá-lo.

### Mapa
**Basemap:** mapa **vetorial do OpenFreeMap** (estilo `dark`) via `maplibre-gl` + `maplibre-gl-leaflet`,
dentro do Leaflet — **sem chave de API e com uso comercial liberado**. O CARTO foi abandonado em
2026-08 porque passou a carimbar "API KEY REQUIRED" em todas as tiles públicas. O estilo é repintado
em runtime pela função `repaint()` em `script.js` (constante `PALETA`): fundo `--ink`, água `#1b4a6e`,
rios `#3d84b4`, rodovias em tons de areia, rótulos claros — **zero vermelho**. A água e os rios são
desenhados pelo próprio mapa, com traçado real; **não desenhar polilinha de rio por cima**
(foi rejeitado pelo cliente). Sem WebGL, cai para um raster claro (Esri Light Gray) invertido pelo
filtro CSS `.leaflet-pane--base`.
**Rotas:** o traçado real por vias vem de `assets/routes.json`, pré-calculado com o OSRM pelo script em
`docs/` (regerar com `build_routes.py` se os pontos mudarem). Sem chamada a API em runtime. Capitais
brasileiras são trechos aéreos e seguem em arco.
**Nota:** os km/tempo exibidos são os do catálogo (fonte de verdade do cliente) e diferem do OSRM em
alguns trechos curtos (ex.: Terport 23 km/20 min no catálogo vs. 35,7 km/36 min pelas vias públicas do
OSM) — o número exibido é o do cliente, a linha é a real.
**Interação:** clicar no ponto do mapa, no rótulo do ponto ou no item da lista faz a mesma coisa —
abre o cartão (foto + descrição para empresários), traça a rota, destaca o ponto e o item, e abre a
sanfona correspondente na lateral. Os marcadores têm área de toque de 28px (`.poi-marker`) porque o
ponto de 9px era pequeno demais no celular; os rótulos são `interactive: true` pelo mesmo motivo.
Indicador flutuante aponta o Park quando ele sai do enquadramento; rótulos de pontos a menos de 12 km
só aparecem a partir do zoom 11.

### Fotos dos pontos de interesse (v4.1)
Os 27 POIs do mapa têm foto em `assets/pois/`, todas do **Wikimedia Commons** sob licença livre
(CC / CC0 / domínio público) — inventário completo em `assets/pois/CREDITOS.md` e `CREDITOS.json`.
Cada POI tem `img` e `credit: {pt,en,es}` em `script.js`; o crédito é renderizado em texto pequeno
sobre a foto, no rodapé do cartão (`.poi-card__credit`). **Não usar imagem de busca comum do Google**
— são protegidas por direito autoral e o site é comercial.
O critério é **empresarial**: a foto tem que mostrar infraestrutura e escala (cais, guindaste, pátio,
comboio de barcaças) — pôr do sol e paisagem bonita não servem para este público.
Não existe foto livre dos terminais privados (Terport, Puerto Seguro, Caacupemí) — checado no Wikimedia
Commons e no Openverse (Flickr CC). Esses usam foto de contexto, rotulada como "Foto ilustrativa" no
próprio crédito. **O caminho certo é pedir as fotos aos próprios terminais** (terport.com.py,
puertosegurofluvial.com, caacupemi.com.py): eles ganham com a divulgação e uma autorização por e-mail
resolve. Quando chegarem, trocar o arquivo em `assets/pois/` e ajustar o `credit`.
Onde a foto não existe, a **descrição** carrega a escala: Terport e Puerto Seguro trazem investimento,
capacidade e equipamento, apurados nas fontes do setor.

**Pendências conhecidas** (aguardar o usuário):
- **Tipologias das casas do Resort** — o R04 define o setor residencial mas não traz plantas por
  unidade. A seção agora é um convite comercial ("Pedir as plantas das casas"); quando o quadro de
  áreas chegar, ela vira grade de `.cards` com uma tipologia por cartão.
- **Lazer próprio do hotel** (piscina, spa, academia no bloco de hospedagem) — não está no R04.
- **Ciclovias**: o esquema vial do R04 documenta veredas de 1,50 a 3,90 m e franjas técnicas de
  0,80 m, mas **não rotula ciclovia**. Confirmar com o cliente antes de afirmar que existe.
- Fotos próprias dos terminais (Terport, Puerto Seguro, Caacupemí) para substituir as ilustrativas.
- Faixa de história / página Bracerum: falta o número de anos da Bracerum como importadora de aço. O site institucional só traz "2018–2026" no copyright, então usei 2018 como início da operação como trader — **confirmar com o cliente**.
- Pinos do masterplan já seguem as marcações do cliente; refinar se ele apontar ajustes.
- Hero: imagem recuperada da capa do catálogo (+2.2x de exposição). Se o render original em alta for enviado, substituir `assets/web/hero-hotel-noturno.jpg`.

## Stack de design/dev combinada

- Prototipação/handoff: seguir princípios do guia de ferramentas (Figma-like: tokens, componentes, estados) mesmo sem Figma disponível aqui — traduzir isso direto em CSS custom properties e componentes reutilizáveis.
- Animação: **GSAP** (ferramenta adicionada pelo usuário) para scroll, transições e microinterações — inspirado nos padrões Osmo documentados em `docs/design-references.md`.
- Implementação: HTML/CSS/JS (mesma stack do projeto atual, sem framework pesado, a menos que o usuário peça).
- Qualidade: seguir os checklists de UX/UI e visual do guia (acessibilidade WCAG, estados de componente, performance, responsividade mobile-first) antes de considerar qualquer seção "pronta".

## Assets já disponíveis em `/assets`

Imagens reais do projeto (renders): `masterplan.jpg`, `Hotel.jpg`, `Fabrica.jpg`, `casas.jpg`, `convencoes.jpg`, `convenco2.jpg`, `escritorios.jpg`, `Clube.jpg`, `Eventos.jpg`. Logo oficial da Bracerum (grupo): `Bracerum Vertical - Branca.svg`, normalizado em `assets/logo/bracerum-{white,blue,black}.svg` — é um lockup próprio, diferente do logo do Park. Logos de empresas parceiras/validação de mercado: `Ball_Corporation_logo_2024.svg`, `Kingspan_Group_logo.svg`, `Lupo_logo (1).svg`, `cremer.svg`, `be8.svg`.

Faltam (mencionados no `LEIA-ME.txt` original, ainda não enviados): `tecnologico.jpg`, `comercial.jpg`.

## Próximo passo

Aguardando o usuário: (0) retorno sobre o **Masterplan 3D na home** (no lugar da vista aérea desde
2026-11-12); as confirmações do §5 de `docs/masterplan-v14.md` (Q04.L017 1.650 × 1.410 m²,
tabela de preços para os 615 lotes, Q11 fora da oferta, "Market" × "Outlet"); (1) **ok para levar o
masterplan ao site** — a lista do que muda está no §8 de `docs/masterplan-v12.md`, a rever com os
números do V14 (o fundo e os pinos da home já saíram); até lá, não mexer no resto do site; (2) a
vista aérea do V12 gerada pelo Astra-6 com `docs/prompt-aerea-v12/` (o masterplan da home não usa
mais vista aérea — ela serviria a outro bloco ou ao filme); (3) fotos próprias dos terminais privados, para
substituir as ilustrativas; (4) o dado de anos de história da Bracerum como importadora de aço.
