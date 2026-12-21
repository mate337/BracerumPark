// Calendário dos 24 posts do @bracerumpark (21/12/2026 a 03/02/2027), horário de Brasília (UTC-3).
// [nº, ano, mês, dia, hora]
const PLAN = [
  [1, 2026, 12, 21, 18], [2, 2026, 12, 23, 18], [3, 2026, 12, 26, 18], [4, 2026, 12, 28, 12],
  [5, 2026, 12, 30, 18], [6, 2027, 1, 2, 18], [7, 2027, 1, 4, 12], [8, 2027, 1, 6, 18],
  [9, 2027, 1, 8, 18], [10, 2027, 1, 9, 18], [11, 2027, 1, 11, 12], [12, 2027, 1, 13, 18],
  [13, 2027, 1, 15, 18], [14, 2027, 1, 16, 18], [15, 2027, 1, 18, 12], [16, 2027, 1, 20, 18],
  [17, 2027, 1, 22, 18], [18, 2027, 1, 23, 18], [19, 2027, 1, 25, 12], [20, 2027, 1, 27, 18],
  [21, 2027, 1, 29, 18], [22, 2027, 1, 30, 18], [23, 2027, 2, 1, 12], [24, 2027, 2, 3, 18],
].map(([n, y, m, d, h]) => ({ n, at: Date.UTC(y, m - 1, d, h + 3) }));
const TOTAL = PLAN.length, HOUR = 3600000, WAIT = 36 * HOUR;   // o Windsor atualiza os posts cerca de 1 vez por dia
// Um post publicado conta para o horário do calendário se saiu de 3 h antes a 6 h depois dele.
const slotOf = ms => PLAN.find(p => ms >= p.at - 3 * HOUR && ms <= p.at + 6 * HOUR);

{ const call = connector.call, json = t => { try { const x = typeof t === "string" ? JSON.parse(t) : t; return typeof x === "object" ? x : null; } catch {} }, inner = d => (d && Object.keys(d).join() === "result" ? json(d.result) : null); connector.call = async (tool, input) => { const r = await call(tool, input), d = inner(r.data) ?? json(r.text) ?? (r.text[0] === "{" ? json("[" + r.text.replace(/\}\s*\n\{/g, "},{") + "]") : null) ?? r.data; return { text: r.text, data: d?.result === null && Object.keys(d).length === 1 ? null : inner(d) ?? d }; }; }
const read = async (ctx, tool, input) => { const s = ctx.state; if (s.byTap && !ctx.isTap) return null; if (s.tapUntil > ctx.now) input = s.tapInput; try { const r = await connector.call(tool, input); if (s.tapInput && !s.tapUntil) s.byTap = s.tapInput = null; s.tapUntil = 0; return s.byTap && !r.text && !r.data ? null : r; } catch (e) { if (e.confirm) { s.tapUntil = ctx.now + 20000; s.tapInput = input; } else if (!e.message.endsWith("only in an action, after a tap")) throw e; s.byTap = true; return null; } };

const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    quiet: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o, hidden: undefined })),
    round: (icon, label, action, args, o) => Button({ action, args, hidden: o?.hidden }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o, hidden: undefined })),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const INK = "#F7F3EA", SAND = "#CBB88F", BOARD = "#0E0D0B";
const { t, second, quiet, round, chip, gray, muted, accent, root: base } = system({ ground: BOARD, well: "#26231D", ink: INK, gray: "#F7F3EAC2", accent: SAND, muted: "#F7F3EA9E" });
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

const fmt = (ctx, at, o) => new Intl.DateTimeFormat("pt-BR", { timeZone: ctx.timeZone, ...o }).format(at);
const dd = (ctx, at) => fmt(ctx, at, { day: "2-digit", month: "2-digit" });
const hh = (ctx, at) => fmt(ctx, at, { hour: "2-digit", minute: "2-digit", hour12: false }).replace(":00", "h").replace(":", "h");
const wd = (ctx, at) => fmt(ctx, at, { weekday: "short" }).replace(".", "");
const num = n => "Post " + String(n).padStart(2, "0");
// No ar (achado no Instagram), na fila (ainda vai sair), conferindo (passou da hora há pouco), não achado.
const statusOf = (ctx, p) => { const link = (ctx.state.pub || {})[p.n]; if (link !== undefined) return { k: "on", word: "No ar", label: "No ar", icon: "check-circle", link }; if (p.at > ctx.now) return { k: "queue", word: "Na fila", label: "Na fila", icon: "clock" }; if (ctx.now - p.at < WAIT) return { k: "check", word: "Conferindo", label: "Conferindo", icon: "hourglass" }; return { k: "miss", word: "Não achado", label: "Não achado", icon: "warning-circle" }; };
const ORDER = { miss: 0, check: 1, queue: 2, on: 3 };
const posts = ctx => PLAN.map(p => ({ ...p, s: statusOf(ctx, p) })).sort((a, b) => ORDER[a.s.k] - ORDER[b.s.k] || (a.s.k === "on" ? b.at - a.at : a.at - b.at));
const counts = ctx => { const all = PLAN.map(p => statusOf(ctx, p).k); return { on: all.filter(k => k === "on").length, miss: all.filter(k => k === "miss").length }; };
const nextOf = ctx => PLAN.find(p => p.at > ctx.now);

widget = {
  layout: 2,
  initialState: { pub: {}, at: 0, byTap: null, tapUntil: 0, tapInput: null },
  refreshMinutes: 240,
  async load(ctx) {
    const r = await read(ctx, "get_data", { connector: "instagram", fields: ["media_id", "timestamp", "media_permalink"], date_from: "2026-12-21", date_to: "2027-02-04" });
    if (!r) return;
    const d = r.data;
    if (!d || typeof d !== "object") throw new Error("Windsor: resposta sem dados");
    if (d.status && d.status !== "done") return;   // a leitura ainda está em andamento no Windsor
    const rows = d.data === undefined ? [] : d.data;
    if (!Array.isArray(rows)) throw new Error("Windsor: formato inesperado");
    const pub = {};
    for (const m of rows) {
      const ms = Date.parse(String(m?.timestamp ?? "").replace(/([+-]\d\d)(\d\d)$/, "$1:$2")), p = isNaN(ms) ? null : slotOf(ms), link = String(m?.media_permalink ?? "");
      if (p && !pub[p.n]) pub[p.n] = link.startsWith("https://www.instagram.com/") ? link : "";
    }
    ctx.state.pub = pub;
    ctx.state.at = ctx.now;
  },
  timeline(ctx) {
    const marks = PLAN.flatMap(p => [p.at, p.at + WAIT]).filter(at => at > ctx.now).sort((a, b) => a - b).slice(0, 4).map(at => ({ at: at + 1000, state: {} }));
    return [...(ctx.state.tapUntil > ctx.now ? [{ at: ctx.state.tapUntil, state: {} }] : []), ...midnights(ctx.now), ...marks].sort((a, b) => a.at - b.at);
  },
  actions: { async refresh(ctx) { ctx.isTap = true; return widget.load(ctx); } },
  render(ctx) {
    const f = ctx.family, W = ctx.width, H = ctx.height, s = ctx.state, c = counts(ctx), next = nextOf(ctx), list = posts(ctx), has = s.at > 0;
    const root = { ...base, spacing: 0, align: "leading" };
    const armed = s.tapUntil > ctx.now, loadFirst = s.byTap && !has;
    const refresh = o => round(loadFirst ? "download-simple" : "arrow-clockwise", loadFirst ? "Carregar posts" : "Atualizar", "refresh", {}, { frameAlign: "trailing", color: loadFirst ? accent : gray, ...o });
    // Segundo toque para confirmar a leitura no Windsor: botão com texto, no lugar de uma parte que pode esperar.
    const again = o => quiet("Toque de novo", "refresh", {}, { font: 13, padding: { horizontal: 8 }, color: accent, ...o });
    const tally = font => has ? t(c.on + " de " + TOTAL + " no ar", font, "semibold", { color: accent, contentTransition: "numericText" }) : second("De 24 posts", font);
    const age = font => has ? Text({ date: s.at, style: "relative" }, { font, color: muted, lineLimit: 1, ...LEFT }) : second("Sem leitura", font, { color: muted });
    const mark = st => HStack({ spacing: 4 }, Icon(st.icon, { font: 17, style: st.k === "on" ? "fill" : undefined, color: st.k === "on" ? accent : gray }), t(st.word, 13, "regular", { color: st.k === "on" ? accent : st.k === "miss" ? INK : gray }));
    const wide = f !== "medium";
    const row = (p, rh) => {
      const date = chip(dd(ctx, p.at), 13, { width: 58, height: 30, padding: { horizontal: 4 }, textAlign: "center", color: BOARD, background: p.s.k === "on" ? accent : { color: INK, opacity: 0.85 } });
      const body = wide
        ? HStack({ spacing: 10, height: rh, ...LEFT }, date, VStack({ align: "leading", spacing: 4, ...LEFT }, t(num(p.n), 13, "semibold"), second(wd(ctx, p.at) + " · " + hh(ctx, p.at), 13)), mark(p.s))
        : HStack({ spacing: 10, height: rh, ...LEFT }, date, VStack({ align: "leading", spacing: 4, ...LEFT }, t(num(p.n) + " · " + hh(ctx, p.at), 13, "semibold", LEFT), mark(p.s)));
      return p.s.link ? Link(p.s.link, body) : body;
    };
    // Lista com o botão de atualizar no canto de cima, na linha dos botões de página.
    const rows = (title, font, room, pitch, armedHere = true, corner = true) => { const n = Math.max(1, Math.floor((room - 32) / (pitch + 2))), rh = Math.floor((room - 32 - 2 * n) / n);
      const head = armed && armedHere ? Header({ height: 32 }, again(), Spacer({ minLength: 0 })) : Header({ height: 32, padding: { trailing: armed || !corner ? 0 : 40 } }, t(title, font, "semibold", { ...LEFT, minScale: 0.8 }));
      return ZStack({ align: "topTrailing", ...FULL },
      List({ id: "posts", spacing: 2 }, head, list.map(p => row(p, rh))),
      armed || !corner ? null : refresh()); };

    if (f === "small")
      return VStack({ ...root, spacing: 0 },
        HStack({ height: 32, spacing: 4 }, armed ? again({ maxWidth: "infinity" }) : second(next ? "Próximo" : "Calendário", 15, LEFT), armed ? null : refresh()),
        t(next ? dd(ctx, next.at) : "Fim", 28, "bold", { accentable: true, contentTransition: "numericText", height: 34 }),
        second(next ? wd(ctx, next.at) + " · " + hh(ctx, next.at) : "Calendário concluído", 13, { height: 16 }),
        Spacer({ minLength: 0 }), tally(13), age(13));

    if (f === "medium")
      return HStack({ ...root, spacing: 12, align: "top" },
        VStack({ align: "leading", spacing: 0, width: 112, maxHeight: "infinity" },
          second(next ? "Próximo" : "Calendário", 15, { height: 20 }),
          t(next ? dd(ctx, next.at) : "Fim", 28, "bold", { accentable: true, contentTransition: "numericText", height: 34, minScale: 0.7 }),
          second(next ? wd(ctx, next.at) + " · " + hh(ctx, next.at) : "Concluído", 15, { height: 18 }),
          Spacer({ minLength: 0 }), armed ? again({ maxWidth: "infinity" }) : VStack({ align: "leading", spacing: 0, height: 32 }, tally(13), age(13))),
        rows("Fila", 13, H - 40, 43, false));

    const dots = (w, cols = 8) => Dots({ data: PLAN.map(p => { const k = statusOf(ctx, p).k; return k === "on" ? 1 : k === "miss" ? 0.45 : k === "check" ? 0.25 : 0; }), columns: cols, gap: 0.35, shape: "rounded", color: accent, empty: { color: INK, opacity: 0.14 }, today: next ? PLAN.indexOf(next) : undefined, width: w, height: Math.round(w / cols * (TOTAL / cols) * 0.9), label: "Posts do calendário" });
    const hero = t(next ? wd(ctx, next.at) + " " + dd(ctx, next.at) + " · " + hh(ctx, next.at) : "Concluído", 28, "bold", { accentable: true, contentTransition: "numericText", minScale: 0.8, height: 34, ...LEFT });
    const missW = c.miss ? second("· " + c.miss + " não achado" + (c.miss > 1 ? "s" : ""), 15, { fixedSize: true }) : null;
    // Topo alto (extraLarge, extraWide): 20 + 34 + 20 + 16 + 3 x 4 = 102.
    const top = VStack({ align: "leading", spacing: 4, height: 102, ...LEFT },
      second(next ? "Próximo post" : "Calendário", 15, { height: 20 }), hero,
      HStack({ spacing: 8, height: 20 }, tally(15), missW), HStack({ height: 16, ...LEFT }, age(13)));
    // Topo curto (large): 34 + 20 = 54.
    const topLow = VStack({ align: "leading", spacing: 0, height: 54, ...LEFT }, hero, HStack({ spacing: 8, height: 20, ...LEFT }, tally(15), missW));
    if (f === "extraWide") {
      const cw = (W - 40 - 32) / 2;
      return HStack({ ...root, spacing: 32, align: "top" },
        VStack({ align: "leading", spacing: 16, width: cw, maxHeight: "infinity" }, top, dots(cw), Spacer({ minLength: 0 })),
        VStack({ width: cw, maxHeight: "infinity" }, rows("Calendário", 17, H - 40, 56)));
    }
    if (f === "extraLarge") { const dh = Math.round((W - 40) / 12 * 2 * 0.9); return VStack({ ...root, spacing: 12 }, top, dots(W - 40, 12), rows("Calendário", 17, H - 40 - 102 - dh - 24, 56)); }
    return VStack({ ...root, spacing: 6 }, topLow, rows("Calendário", 17, H - 40 - 60, 52));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const c = counts(ctx); return Gauge({ value: c.on, min: 0, max: TOTAL, label: "Posts", valueLabel: String(c.on), style: "circularCapacity" }); },
    rectangular: ctx => { const n = nextOf(ctx), c = counts(ctx); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text("Instagram", { font: 15, weight: "semibold", lineLimit: 1 }),
      Text(n ? "Próximo " + dd(ctx, n.at) + " " + hh(ctx, n.at) : "Calendário concluído", { font: 15, lineLimit: 1, minScale: 0.6 }),
      Text(c.on + " de " + TOTAL + " no ar", { font: 15, lineLimit: 1, minScale: 0.6, color: "secondary" })); },
    inline: ctx => { const n = nextOf(ctx); return Text(n ? "Post " + dd(ctx, n.at) + " " + hh(ctx, n.at) : "Posts concluídos", { lineLimit: 1 }); },
  },
};
