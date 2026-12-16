# Bracerum Experience — LP de confirmação de presença (2026-12-16)

**Endereço:** `bracerumpark.com/experience` (também `/BracerumExperience` e `/Experience`, redirecionam).
Feita a partir dos dois convites do cliente (feed e story): **26 de janeiro de 2027 (terça), BMW Top Car,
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
- **Lista de confirmados:** no CV, filtrar leads pela tag `bracerum-experience` (ou mídia/conversão).

## A confirmar com o cliente
- **Horário** — não está nos convites. A página diz que a equipe confirma pelo WhatsApp; quando vier,
  pôr em `EVENTO["hora"]` (a agenda .ics passa a ter hora) e trocar o texto "Horário" do Local.
- **Acompanhantes** — a página aceita até +3 por confirmação; confirmar se o evento permite.
- Nome do local: o convite escreve "BMWTOP CAR"; a página usa "BMW Top Car" (no OpenStreetMap: "Top Car").
- Foto do hero: `assets/lp/resort-casa-modelo.jpg`, a mesma casa do convite sem o carro e sem texto. Se o
  cliente mandar a arte do convite sem texto, trocar.
