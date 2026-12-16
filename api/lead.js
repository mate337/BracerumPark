/*
  /api/lead — recebe o formulário das landing pages e cadastra o lead no CV CRM.

  Função da Vercel (Node), irmã de /api/lotes-status. O token do CV fica só aqui, nas variáveis
  de ambiente do projeto — o navegador nunca o vê. Mesmas variáveis da outra função:
    CVCRM_TOKEN   token do usuário da API                                     [segredo]
    CVCRM_EMAIL   e-mail desse usuário (o perfil precisa de "Leads > Cadastrar/Alterar Lead")
    CVCRM_HOST    opcional, padrão bracerum.cvcrm.com.br
  Opcionais, só se a equipe quiser mudar sem publicar o site de novo:
    CVCRM_EMP_<PRODUTO>   id do empreendimento por produto (ex.: CVCRM_EMP_RESORT=7)
    CVCRM_FILA            idfila_distribuicao_leads (fila de distribuição dos corretores)

  Destino: POST https://{host}/api/v1/comercial/leads  (desenvolvedor.cvcrm.com.br,
  "Cadastra Leads"; cabeçalhos email + token, corpo JSON).

  Empreendimentos no CV (GET /api/v1/cadastros/empreendimentos, 2026-11-10):
    3 Bracerum Hotel · 4 Bracerum Park — Lotes industriais · 7 Bracerum Residence — Condomínios
    (aptos e as casas do Resort, que no CV são "Quadra Q0x (Resort)") · 9 Bracerum Outlet
    (Outlet Premium, Supermercado e lojas).

  Entrada (JSON):
    { lp, produto, idioma, nome, email, telefone, ddi, empresa, pais, perfil, interesse, prazo,
      mensagem, consentimento, pagina, attrib:{first,last}, hp, t }
    hp = campo-isca (robô preenche, gente não vê) · t = ms entre abrir a página e enviar.
    E-mail é opcional (2026-11-12): o CV aceita lead só com telefone ("e-mail OU telefone", doc.
    "Cadastra Leads"); se vier, precisa ser válido. Telefone continua obrigatório.
    lp "cadastro" = /cadastro/, o cadastro rápido da equipe (nome, telefone, empresa, interesse):
    vai com módulo "Cadastro rápido" e tag "cadastro-rapido" em vez de "Landing page".
    lp "site" = formulário que as 7 páginas do site abrem antes do WhatsApp (contato.js, 2026-11-30):
    módulo "Site — WhatsApp", tag "site-whatsapp", mídia "site-whatsapp" quando não há utm.
    lp "experience" = confirmação de presença no Bracerum Experience (/experience, evento de 26/01/2027 em
    Blumenau): módulo "Evento", tag "bracerum-experience", mídia "bracerum-experience" sem utm, conversão
    "Bracerum Experience — presença confirmada" e as pessoas a mais na anotação (acompanhantes: 0–3).
    Sem interesse marcado vai produto "geral", sem empreendimento. Cada confirmação também vira uma linha
    na planilha "Confirmados Evento - Top Car 26.01" do Drive, pelo Apps Script publicado nela
    (docs/experience-planilha.gs): EXPERIENCE_PLANILHA_URL = URL /exec [segredo]. A pessoa vê "confirmado"
    se o CV OU a planilha gravar; o que falhar vai para o log ("[lead]" / "[experience]").
    produtos: [..] (opcional, no lugar de produto) = mais de um interesse; vira idempreendimento em
    lista ([4, 7]) — o CV aceita lista de empreendimentos de interesse — e uma tag por produto.
  Saída: { ok:true, idlead } · { ok:false, erro } — a página mostra o WhatsApp como saída
  quando o CV falha, com os dados já escritos na mensagem, para o lead não se perder.

  ?dry=1 (ou "dry":true) devolve o corpo que seria enviado ao CV, sem enviar — para conferir.
*/
'use strict';

// casas = "Bracerum Residence Casas" do /cadastro/ (as casas do antigo Resort, no CV dentro do 7)
const EMP = { park: 4, lotes: 4, mapa: 4, residence: 7, resort: 7, casas: 7, outlet: 9, business: 9, hotel: 3 };

// utm -> código de origem do CV (lista "origem" da API; desconhecido vira SI = WebSite)
function origem(a) {
  const s = `${a.utm_source || ''} ${a.utm_medium || ''}`.toLowerCase();
  const ref = String(a.referrer || '').toLowerCase();
  if (a.fbclid || /facebook|\bfb\b|meta/.test(s)) return /instagram|\big\b/.test(s) ? 'IG' : 'FB';
  if (/instagram|\big\b/.test(s) || ref.includes('instagram')) return 'IG';
  if (a.gclid || /google|adwords|\bcpc\b/.test(s)) return 'GO';
  if (/linkedin/.test(s) || ref.includes('linkedin')) return 'LK';
  if (/whats/.test(s)) return 'WA';
  if (/tiktok/.test(s)) return 'TT';
  if (/email|e-mail|newsletter/.test(s)) return 'EM';
  if (/folder|offline|qr|impresso|evento|expo/.test(s)) return 'OP';   // material impresso (QR Code)
  if (/google\.|bing\.|duckduckgo|yahoo/.test(ref)) return 'BO';
  return 'SI';
}

const limpa = (v, n = 100) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n);
const slug = (v) => limpa(v, 45).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function validar(b) {
  const nome = limpa(b.nome);
  const email = limpa(b.email).toLowerCase();
  const ddi = '+' + String(b.ddi || '').replace(/\D/g, '').slice(0, 4);
  let tel = String(b.telefone || '').replace(/\D/g, '');
  if (ddi.length > 1) tel = tel.replace(/^0+/, '');   // PY escreve 0985…; com o DDI o zero sai
  if (nome.length < 2) return { erro: 'nome' };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { erro: 'email' };
  if (tel.length < 6 || tel.length > 15) return { erro: 'telefone' };
  return { nome, email, tel, ddi: ddi.length > 1 ? ddi : '' };
}

// id do empreendimento no CV para um produto (variável CVCRM_EMP_<PRODUTO> vence a tabela EMP)
const empDe = (p) => Number(process.env[`CVCRM_EMP_${p.toUpperCase()}`] || EMP[p]) || null;

function montar(b, v) {
  // "produtos" (lista, /cadastro/ com mais de um interesse) ou "produto" (um só, LPs)
  const lista = (Array.isArray(b.produtos) ? b.produtos : [b.produto]).map(slug).filter(Boolean).slice(0, 8);
  const produtos = lista.length ? [...new Set(lista)] : ['park'];
  const produto = produtos[0];
  const lp = slug(b.lp) || produto;
  const at = (b.attrib && typeof b.attrib === 'object') ? b.attrib : {};
  const last = at.last || {}, first = at.first || {};
  // O CV aceita lista de empreendimentos de interesse ([4, 7]); com um só vai o número, como sempre foi.
  const emps = [...new Set(produtos.map(empDe).filter(Boolean))];
  const idemp = emps.length > 1 ? emps : emps[0] || null;

  const campanha = last.utm_campaign || first.utm_campaign || '';
  const rapido = lp === 'cadastro';
  const site = lp === 'site';
  const evento = lp === 'experience';
  const acomp = Math.max(0, Math.min(9, Number(b.acompanhantes) || 0));
  const linhas = [
    rapido ? `Cadastro rápido da equipe (${limpa(b.pagina, 200) || '/cadastro/'})`
      : site ? `Formulário do site antes do WhatsApp (${limpa(b.pagina, 200) || '/'})`
        : evento ? `Evento: Bracerum Experience — 26/01/2027, BMW Top Car, Blumenau (SC) — PRESENÇA CONFIRMADA (${limpa(b.pagina, 200) || '/experience'})`
          : `Landing page: ${lp} (${limpa(b.pagina, 200) || '-'})`,
    evento && `Pessoas: ${1 + acomp} (${acomp ? `+${acomp} acompanhante${acomp > 1 ? 's' : ''}` : 'só a pessoa'})`,
    `Idioma: ${limpa(b.idioma, 5) || 'pt'}`,
    b.perfil && `Perfil: ${limpa(b.perfil)}`,
    b.interesse && `Interesse: ${limpa(b.interesse, 200)}`,
    b.prazo && `Prazo: ${limpa(b.prazo)}`,
    b.empresa && `Empresa: ${limpa(b.empresa)}`,
    b.pais && `País: ${limpa(b.pais)}`,
    b.mensagem && `Mensagem: ${limpa(b.mensagem, 1500)}`,
    `Origem (última): ${['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].map((k) => last[k] || '-').join(' / ')}`,
    first.landing && `Primeira visita: ${limpa(first.at, 30)} em ${limpa(first.landing, 120)}${first.utm_source ? ` (${first.utm_source}/${first.utm_medium || '-'}/${first.utm_campaign || '-'})` : ''}`,
    (last.referrer || first.referrer) && `Referência: ${limpa(last.referrer || first.referrer, 200)}`,
    (last.gclid || last.fbclid) && `Clique de anúncio: ${last.gclid ? 'gclid ' + limpa(last.gclid, 120) : 'fbclid ' + limpa(last.fbclid, 120)}`,
    !rapido && `Consentimento LGPD: ${b.consentimento ? 'sim' : 'não'}`,
  ].filter(Boolean);

  const corpo = {
    nome: v.nome,
    ...(v.email ? { email: v.email } : {}),
    telefone: v.tel,
    ...(v.ddi ? { telefone_ddi: v.ddi } : {}),
    origem: origem({ ...first, ...last }),
    midia: slug(campanha || last.utm_source || (site ? 'site-whatsapp' : evento ? 'bracerum-experience' : `site-${lp}`)) || `site-${lp}`,
    conversao: limpa(evento ? `Bracerum Experience — presença confirmada${acomp ? ` (+${acomp})` : ''}`
      : `${rapido ? 'Cadastro rápido' : site ? 'Site — WhatsApp' : 'LP ' + lp}${b.interesse ? ' — ' + b.interesse : ''}`, 100),
    modulo: rapido ? 'Cadastro rápido' : site ? 'Site — WhatsApp' : evento ? 'Evento' : 'Landing page',
    tags: (rapido ? ['cadastro-rapido', ...produtos]
      : site ? ['site-whatsapp', ...produtos, limpa(b.idioma, 5) || 'pt']
        : evento ? ['bracerum-experience', 'evento', ...produtos.filter((x) => x !== 'geral'), limpa(b.idioma, 5) || 'pt']
          : ['landing-page', lp, ...produtos, limpa(b.idioma, 5) || 'pt']).filter(Boolean),
    interacoes: [{ tipo: 'A', descricao: linhas.join('\n') }],
  };
  if (idemp) corpo.idempreendimento = idemp;
  if (process.env.CVCRM_FILA) corpo.idfila_distribuicao_leads = Number(process.env.CVCRM_FILA);
  return corpo;
}

async function enviar(corpo) {
  const host = process.env.CVCRM_HOST || 'bracerum.cvcrm.com.br';
  const { CVCRM_EMAIL: email, CVCRM_TOKEN: token } = process.env;
  if (!email || !token) throw Object.assign(new Error('CVCRM_EMAIL/CVCRM_TOKEN não configurados'), { status: 503 });
  const url = `https://${host}/api/v1/comercial/leads`;
  const post = async (c) => {
    const r = await fetch(url, {
      method: 'POST',
      headers: { email, token, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(c),
    });
    const txt = await r.text();
    let d = {};
    try { d = JSON.parse(txt); } catch (e) { d = { bruto: txt.slice(0, 300) }; }
    return { r, d };
  };
  let { r, d } = await post(corpo);
  // Lead já existe (mesmo e-mail/telefone): o CV pede permitir_alteracao para registrar a conversão nova.
  const msg = JSON.stringify(d).toLowerCase();
  if (!r.ok && r.status === 400 && /alterar|elterar|existe|duplic/.test(msg)) ({ r, d } = await post({ ...corpo, permitir_alteracao: true }));
  if (!r.ok || d.sucesso === false) {
    throw Object.assign(new Error(`CV respondeu ${r.status}: ${d.error || d.mensagem || d.message || d.bruto || 'erro'}`), { status: 502 });
  }
  return d.idlead || d.id || (d.dados && d.dados.idlead) || null;
}

// +55 47 99136-8987 no Brasil; nos outros países, +595 985516065 (igual ao /api/corretor).
function formataTel(ddi, tel) {
  const d = String(ddi || '').replace(/\D/g, '');
  if (d === '55' && (tel.length === 10 || tel.length === 11)) {
    const ddd = tel.slice(0, 2), n = tel.slice(2);
    return `+55 ${ddd} ${n.slice(0, -4)}-${n.slice(-4)}`;
  }
  return d ? `+${d} ${tel}` : tel;
}

// Linha da planilha de confirmados do Bracerum Experience.
function linhaEvento(b, v, idlead, cvErro) {
  const at = (b.attrib && typeof b.attrib === 'object') ? b.attrib : {};
  const last = at.last || {}, first = at.first || {};
  const utm = ['utm_source', 'utm_medium', 'utm_campaign'].map((k) => last[k] || first[k]).filter(Boolean);
  const ref = last.referrer || first.referrer;
  let origem = utm.length ? utm.join(' / ') : 'direto';
  if (!utm.length && ref) { try { origem = new URL(ref).hostname; } catch (e) { origem = limpa(ref, 80); } }
  const ddi = v.ddi.replace(/\D/g, '');
  return {
    data: new Date().toISOString(),
    nome: v.nome,
    whatsapp: formataTel(ddi, v.tel),
    empresa: limpa(b.empresa),
    email: v.email,
    pessoas: 1 + Math.max(0, Math.min(9, Number(b.acompanhantes) || 0)),
    interesse: limpa(b.interesse, 200),
    conversa: `https://wa.me/${ddi}${v.tel}`,
    idioma: limpa(b.idioma, 5) || 'pt',
    origem: limpa(origem, 120),
    lead: idlead ? `#${idlead}` : cvErro ? 'não entrou no CV' : '',
    pagina: limpa(b.pagina, 200),
  };
}

async function gravarPlanilha(row) {
  const url = process.env.EXPERIENCE_PLANILHA_URL;
  if (!url) throw new Error('EXPERIENCE_PLANILHA_URL não configurada');
  const ctrl = new AbortController();
  const tempo = setTimeout(() => ctrl.abort(), 15000);   // o Apps Script frio leva alguns segundos
  try {
    // O /exec responde com 302 para script.googleusercontent.com; o fetch segue e devolve o JSON do doPost.
    const r = await fetch(url, {
      method: 'POST', redirect: 'follow', signal: ctrl.signal,
      headers: { 'content-type': 'text/plain;charset=utf-8', accept: 'application/json' },
      body: JSON.stringify(row),
    });
    const txt = await r.text();
    let d = {};
    try { d = JSON.parse(txt); } catch (e) { d = { bruto: txt.replace(/\s+/g, ' ').slice(0, 160) }; }
    if (!r.ok || d.ok !== true) throw new Error(`planilha respondeu ${r.status}: ${d.erro || d.bruto || 'erro'}`);
    return d.linha || null;
  } finally {
    clearTimeout(tempo);
  }
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  const fim = (status, obj) => { res.statusCode = status; res.end(JSON.stringify(obj)); };
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return fim(405, { ok: false, erro: 'método' }); }

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== 'object') return fim(400, { ok: false, erro: 'corpo' });

  // Robô: preencheu o campo-isca ou enviou rápido demais. Responde "ok" para não ensinar o robô.
  if (b.hp || (Number(b.t) > 0 && Number(b.t) < 2500)) return fim(200, { ok: true, idlead: null });

  const v = validar(b);
  if (v.erro) return fim(422, { ok: false, erro: v.erro });
  const corpo = montar(b, v);

  const dry = b.dry === true || /[?&]dry=1/.test(req.url || '');
  const evento = slug(b.lp) === 'experience';
  if (dry) return fim(200, { ok: true, dry: true, corpo, ...(evento ? { planilha: linhaEvento(b, v, null, null) } : {}) });

  // Bracerum Experience: CV primeiro (o número do lead vai para a planilha), depois a planilha.
  if (evento) {
    let idlead = null, cvErr = null, linha = null, plErr = null;
    try { idlead = await enviar(corpo); } catch (err) { cvErr = err; }
    try { linha = await gravarPlanilha(linhaEvento(b, v, idlead, cvErr)); } catch (err) { plErr = err; }
    if (cvErr) console.error('[lead] falhou', cvErr.message, JSON.stringify({ nome: corpo.nome, telefone: (corpo.telefone_ddi || '') + corpo.telefone, conversao: corpo.conversao }));
    if (plErr) console.error('[experience] planilha falhou', plErr.message, JSON.stringify(linhaEvento(b, v, idlead, cvErr)));
    if (cvErr && plErr) return fim(cvErr.status || 502, { ok: false, erro: 'CV e planilha indisponíveis' });
    return fim(200, { ok: true, idlead, planilha: !plErr, linha });
  }

  try {
    const idlead = await enviar(corpo);
    return fim(200, { ok: true, idlead });
  } catch (err) {
    // O lead não pode sumir: fica no log da função (Vercel → Logs) para a equipe recuperar.
    console.error('[lead] falhou', err.message, JSON.stringify({ nome: corpo.nome, email: corpo.email || '-',
      telefone: (corpo.telefone_ddi || '') + corpo.telefone, conversao: corpo.conversao, midia: corpo.midia }));
    return fim(err.status || 502, { ok: false, erro: err.status === 503 ? 'não configurado' : 'CV indisponível' });
  }
};

module.exports.origem = origem;
module.exports.montar = montar;
module.exports.validar = validar;
module.exports.linhaEvento = linhaEvento;
