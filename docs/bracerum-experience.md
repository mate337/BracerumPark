# Bracerum Experience — LP de confirmação de presença (2026-12-16)

**Endereço:** `bracerumpark.com/experience` (também `/BracerumExperience` e `/Experience`, redirecionam).
Feita a partir dos dois convites do cliente (feed e story): **26 de janeiro de 2027 (terça), às 19h (horário de Brasília), BMW Top Car,
R. Hermann Huscher, 729 — Vila Formosa, Blumenau (SC)**.

- **Gerada por `docs/build_lps.py`** (`pg_experience`, constantes `EVENTO`) como as outras LPs — não editar
  `experience/index.html`. Escritos à mão: `experience/experience.css` e `experience/experience.js`.
  O script também grava `experience/bracerum-experience.ics` (agenda do celular).
- **Ordem:** hero com o formulário de presença → números do evento + "o que você vai ver" → **Local** (mapa
  MapLibre + OpenFreeMap, sem chave; abas Evento / Parque em Villeta / Os dois; Google Maps, Waze, .ics) →
  **Guia do parque** (9 pontos com foto + 7 atalhos; cada um abre a área na maquete) → **Masterplan 3D**
  embutido (`3dmasterplan/?embed=1`, carrega perto da seção) → produtos → Paraguai → perguntas → contato.
- **Formulário:** nome, WhatsApp (DDI), empresa e e-mail opcionais, quantas pessoas (só eu / +1 / +2 / +3),
  interesses opcionais (lotes, Residence, Resort, Outlet) e autorização LGPD → `POST /api/lead` com
  `lp: "experience"` → lead no CV: módulo **"Evento"**, conversão **"Bracerum Experience — presença
  confirmada (+N)"**, tags `bracerum-experience`, `evento`, produtos e idioma, mídia `bracerum-experience`
  sem utm, empreendimentos pelos interesses (sem interesse = sem empreendimento) e o número de pessoas na
  anotação. Se o CV falhar, a página oferece confirmar pelo WhatsApp com a mensagem pronta.
  Eventos: `rsvp_submit`, `rsvp_confirm`, `generate_lead`, `add_calendar`, `map_view`, `open_3d`.
- **Lista de confirmados:** planilha **"Confirmados Evento - Top Car 26.01"** no Drive
  (`1a3McLmB2Iiv1SedIrrKNdl8JTtilGs49bVKqFKkuRIU`) e, no CV, a tag `bracerum-experience`.
  O `/api/lead` manda ao CV primeiro e depois grava a linha na planilha (com o número do lead): Data, Nome,
  WhatsApp, Empresa, E-mail, Pessoas, Interesse, Abrir conversa, Idioma, Origem, Lead no CV, Página.
  A pessoa vê "confirmado" se um dos dois gravar; o que falhar fica no log da função (`[lead]`/`[experience]`).

**Ligada em 2026-12-16:** Apps Script publicado pelo Matheus, `EXPERIENCE_PLANILHA_URL` sensível em Production
(redeploy `dpl_8M65nW1xi92Vqt4EYNctjqYLDEFg`). Teste real: lead **#102** no CV e linha 2 da planilha,
"TESTE Claude - apagar" — **apagar a linha 2 da planilha e descartar o lead #102 no CV**.

## Ligar a planilha (uma vez, pelo dono da planilha)
1. Abrir a planilha → **Extensões → Apps Script**, apagar o que houver e colar `docs/experience-planilha.gs`. Salvar.
2. **Implantar → Nova implantação → App da Web**: Executar como **Eu**, Quem pode acessar **Qualquer pessoa**.
   Autorizar com a conta Google (o aviso "app não verificado" é normal: Avançado → Acessar).
3. Copiar a URL que termina em `/exec` e pôr na Vercel como **`EXPERIENCE_PLANILHA_URL`** (Production,
   sensível) — ou mandar ao Claude, que cadastra pela API. Abrir a URL no navegador deve mostrar `{"ok":true,…}`.
4. Sem a variável, as confirmações vão só para o CV (e o log avisa "EXPERIENCE_PLANILHA_URL não configurada").

## A confirmar com o cliente
- **Horário: 19h** (cliente, 2026-12-16) em `EVENTO["hora"]`. A agenda (.ics e Google) marca **19h–22h**:
  o fim é estimado — trocar a duração em `ics_experience()`/`EV_GCAL` se o cliente informar.
- **Acompanhantes** — a página aceita até +3 por confirmação; confirmar se o evento permite.
- Nome do local: o convite escreve "BMWTOP CAR"; a página usa "BMW Top Car" (no OpenStreetMap: "Top Car").
- Foto do hero: `assets/lp/experience-hero.jpg` (+ `-900`) no desktop e `experience-hero-vertical.jpg` (+ `-720`) até 980 px, as artes do convite sem texto enviadas pelo cliente.
- **Celular (pedido de 2026-12-16):** o formulário vem na primeira tela — no topo só o convite (eyebrow, título, uma frase); data, hora e local viram a faixa `.ev-when` dentro do formulário (leva ao #local). Data grande e botões do hero só no desktop (`.ev-desk`).
