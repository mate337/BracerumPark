# LP de fornecedores — `/fornecedores` (2026-12-18)

Cadastro de fornecedores e prestadores de serviço do Bracerum Park. Mesmo padrão das LPs dos folders
(gerada por `docs/build_lps.py`, CSS/JS em `lp/`, PT/EN/ES pela chave `bp-lang`) e mesmo caminho de
envio da LP de corretores: **não vai para o CV CRM** — grava numa planilha do Google Drive.

- Endereço: **bracerumpark.com/fornecedores** (também `/Fornecedores`; `/fornecedor` e `/Fornecedor` redirecionam).
- Planilha: **"Fornecedores"** no Drive do Matheus (`1x7sqvdTtpzi-rjoC5ltc2ajpAsQfvekTuvWxuGCshAk`).
- **Ligada em 18/12/2026:** Apps Script instalado pelo Matheus, `FORNECEDORES_PLANILHA_URL` sensível em Production
  (redeploy `dpl_HoHZAAW2nWEJExVGezUajz6MJ3Db`). Teste real pela página no ar = **linha 2, "TESTE Claude - apagar"**
  (apagar na planilha), mais a linha 3 (home) e a 4 (LP, depois do conserto). As abas "Por categoria" e "Resumo" saíram
  com **#ERROR!** na primeira versão do script — consertado no mesmo dia (ver "Fórmulas com #ERROR!"), conferido no ar.

## Fluxo

1. O fornecedor preenche **Nome da empresa, Nome do responsável, Cargo, Telefone/WhatsApp (com DDI)
   e Área de atuação** — um passo só. A área é uma lista fixa (18 áreas + "Outra"); em "Outra" aparece
   o campo "Qual área?", obrigatório. Na seção "Áreas de atuação" da página, tocar numa área já a
   escolhe no formulário.
2. No envio, a página manda para **`/api/fornecedor`**, que valida, formata o telefone e grava a linha.
3. Deu certo: "Pronto, {nome}. Cadastro recebido." com **"Falar com o Park no WhatsApp"** (mensagem já escrita:
   "Acabei de cadastrar a empresa como fornecedora… na área X", evento `fornecedor_whatsapp`, desde 18/12) e **"Cadastrar outra área"** — mantém empresa,
   responsável, cargo e telefone e limpa só a área (quem atua em várias áreas faz um cadastro por área,
   como a FAQ explica; assim aparece em todas as consultas).
4. Deu errado (planilha fora, sem variável, sem internet): a página oferece **"Enviar pelo WhatsApp"**
   para o Park, com tudo escrito; a função grava o cadastro no log da Vercel (`[fornecedor] falhou …`).

A área vai para a planilha **sempre em português** (o `value` da opção), em qualquer idioma da página —
é o que faz a consulta por categoria funcionar igual para todos. A lista mora em dois lugares que têm que
bater: `AREAS_FORNECEDOR` no `docs/build_lps.py` e `CATEGORIAS` no `api/fornecedor.js`
(`tests/fornecedor.test.js` confere). **Área nova:** acrescentar nos dois (e em `AREAS_FORN` no `home.js`), rodar o `build_lps.py` e `npm test`.

## Na home — "Fale conosco" com dois formulários (2026-12-18)

O rodapé da home (`#contato`) ganhou o bloco **"Como podemos ajudar?"** com duas abas, antes do cartão do
WhatsApp (que continua lá, sob "Prefere falar direto?"):

- **Tenho interesse no Park** — o mesmo formulário do pop-up do `contato.js`, embutido na página
  (`[data-ctf-inline]`): lead no CV por `/api/lead` com `lp: "site"` e o WhatsApp do Park abre no mesmo toque.
  Origem do clique `formulario_contato_pagina` (o pop-up continua `formulario_contato`). Os links `wa.me` de
  dentro do bloco não abrem o pop-up.
- **Sou fornecedor** — o mesmo formulário da LP (empresa, responsável, cargo, telefone, área, "Outra"), em
  `home.js` (`contatoHome()`), mandando para `/api/fornecedor` com `lp: "site"` e `pagina: "/"`. **Só o formulário**:
  as seções a mais (números do Park, lista de áreas, como funciona, FAQ) ficam só na LP. Eventos `contato_aba`,
  `fornecedor_cadastro` / `fornecedor_erro` com `lp: "site"`.

`bracerumpark.com/#fornecedor` abre a home já na aba de fornecedor. No celular, tocar numa aba leva a tela até o
formulário. **No ar desde 18/12/2026**; teste real pela home = linha 3 da planilha ("TESTE Claude
home - apagar"). A lista de áreas da home (`AREAS_FORN` no `home.js`) é a terceira cópia que tem que bater com
`CATEGORIAS` — o teste confere também essa.

## Planilha

O script monta sozinho, no primeiro cadastro (ou rodando `preparar` no editor do Apps Script):

| Aba | O que tem |
|---|---|
| **Fornecedores** (a primeira; a "Página1" é renomeada) | Uma linha por cadastro, com filtro no cabeçalho. Colunas: Data · Empresa · Responsável · Cargo · Telefone · Área de atuação · Detalhe (Outra) · País · Abrir conversa · Idioma · Origem · Página |
| **Por categoria** | Escolher a área na célula **B1** (lista) e a relação aparece embaixo, do mais recente ao mais antigo. "Todas" mostra todos. A lista só traz áreas que já têm cadastro. |
| **Resumo** | Quantos fornecedores há em cada área, da mais cheia à mais vazia, e o total. |

"Por categoria" e "Resumo" são só fórmulas (`FILTER` e `QUERY` sobre a primeira aba) — não escrever nelas
embaixo do cabeçalho. Também dá para filtrar direto na aba Fornecedores pelo filtro da coluna "Área de atuação".
"País" sai do código do telefone; "Abrir conversa" é o link do WhatsApp do fornecedor; "Origem" vem dos utm
do link (ou do site de onde veio, ou "direto"). Tudo entra como texto — nada que comece com `=`/`+` vira fórmula.

## Instalação (uma vez, na conta dona da planilha)

1. Abrir a planilha → **Extensões → Apps Script**.
2. Apagar o que estiver no editor e colar todo o `docs/fornecedores-planilha.gs`. Salvar (Ctrl+S); pode dar
   ao projeto o nome "Cadastro de fornecedores".
3. (Opcional) No seletor de funções, escolher **preparar** → **Executar** → autorizar: as três abas aparecem
   na hora, antes do primeiro cadastro.
4. **Implantar → Nova implantação** → no ícone de engrenagem, **App da Web**.
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
5. **Implantar → Autorizar acesso** → escolher a conta → "Avançado" → "Acessar Cadastro de fornecedores
   (não seguro)" → **Permitir**. (O aviso aparece porque o script é seu e não passou por verificação do
   Google; ele só mexe nesta planilha.)
6. Copiar a **URL do App da Web** (termina em `/exec`). Abrir no navegador deve mostrar
   `{"ok":true,"planilha":"Fornecedores"}`.
7. Na Vercel: variável **`FORNECEDORES_PLANILHA_URL`** = essa URL, em Production, marcada como sensível.
   Publicar de novo (a variável só vale nas publicações seguintes).

**Mudou o código do script?** Implantar → Gerenciar implantações → lápis → Versão: **Nova versão** →
Implantar. Assim a URL continua a mesma.

**Fórmulas com #ERROR! (18/12/2026):** a planilha está na localidade "Brasil", onde os argumentos das
fórmulas se separam com `;`, e a primeira versão do script escrevia `,`. O script agora testa o separador
(`separador()`) e reescreve as fórmulas ao rodar `preparar` à mão ou quando uma delas está com erro. Para
consertar: colar o código novo no editor do Apps Script → salvar → **preparar → Executar** (conserta na hora)
→ **Gerenciar implantações → Nova versão** (para os próximos cadastros usarem o código novo).

**Compartilhamento:** o script roda como dono, então a planilha **não precisa** ficar aberta a "qualquer
pessoa com o link" — pode (e deve, pela LGPD: são nomes e telefones) ficar restrita à equipe.

## Conferir

- `POST /api/fornecedor?dry=1` com o JSON do formulário devolve a linha que iria para a planilha, sem gravar.
- Teste real: um cadastro pela página no ar → a linha aparece na aba Fornecedores e em "Por categoria" → apagar a linha.
- Falhas: Vercel → Logs → procurar `[fornecedor]`. `não configurado` = falta a variável; `planilha indisponível`
  = a URL respondeu outra coisa (em geral, "Quem pode acessar" não está em "Qualquer pessoa").

## Arquivos

- `docs/build_lps.py` — `AREAS_FORNECEDOR`, `formulario_fornecedor()` e `pg_fornecedores()` (textos PT/EN/ES).
  **Não editar `fornecedores/index.html`.** A página usa `p.legal` para trocar o aviso comercial do rodapé.
- `lp/lp.js` — seção 4c (`data-kind="fornecedor"`): validação, "Outra", áreas clicáveis, envio, "Cadastrar outra área".
- `lp/lp.css` — `.areas` (lista de áreas) e `.field[hidden]`.
- `api/fornecedor.js` — valida, formata o telefone, monta a linha e manda ao Apps Script.
- `docs/fornecedores-planilha.gs` — o script que fica na planilha (inclui as abas de consulta).
- `home.js` (`contatoHome()`), `contato.js` (modo embutido), `index.html` (`.contato` no rodapé), `style.css` (`.contato*`),
  `i18n.js` (`ct.*`) — os formulários da home.
- `tests/fornecedor.test.js` — validação, linha, lista de áreas igual à da LP e à da home.
- Eventos de medição: `fornecedor_submit` (clique), `fornecedor_area` (área tocada na lista),
  `fornecedor_cadastro` / `fornecedor_erro` (resposta), `fornecedor_outra_area`, `fornecedor_whatsapp_fallback`.
  Não dispara `generate_lead`: fornecedor não é lead de cliente.
