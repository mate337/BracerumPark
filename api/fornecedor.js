/*
  /api/fornecedor — recebe o cadastro da LP de fornecedores (/fornecedores) e grava uma linha na
  planilha "Fornecedores" do Google Drive. **Não passa pelo CV CRM** (fornecedor não é cliente).

  Mesmo caminho da /api/corretor: a planilha recebe pelo Apps Script publicado nela como
  "App da Web" (código em docs/fornecedores-planilha.gs, instalação em docs/fornecedores.md):
    FORNECEDORES_PLANILHA_URL   URL /exec do Apps Script                            [segredo]
  Sem a variável, ou se a planilha não responder, a função devolve ok:false e grava o cadastro
  no log (Vercel → Logs, "[fornecedor]"); a página oferece mandar o cadastro pelo WhatsApp do Park.

  Entrada (JSON): { lp, idioma, pagina, empresa, responsavel, cargo, telefone, ddi, area,
                    area_outra, attrib:{first,last}, hp, t }
    area = rótulo em PT de uma das CATEGORIAS (o mesmo em qualquer idioma, para a planilha
    filtrar por categoria); "Outra" exige area_outra.
    hp = campo-isca (robô preenche, gente não vê) · t = ms entre abrir a página e enviar.
  Saída: { ok:true, linha } · { ok:false, erro }.
  ?dry=1 (ou "dry":true) devolve a linha que iria para a planilha, sem gravar — para conferir.
*/
'use strict';

const { formataTel } = require('./corretor');

// Áreas de atuação — a lista do formulário (docs/build_lps.py, AREAS_FORNECEDOR) tem que ser
// esta, na mesma grafia: é o valor que vai para a coluna "Área de atuação" e para a consulta
// por categoria da planilha. tests/fornecedor.test.js confere as duas.
const CATEGORIAS = [
  'Construção civil e obras',
  'Estruturas metálicas e Steel Frame',
  'Materiais de construção',
  'Terraplenagem e pavimentação',
  'Elétrica, iluminação e energia',
  'Hidráulica e saneamento',
  'Climatização e refrigeração',
  'Máquinas, equipamentos e locação',
  'Projetos de arquitetura e engenharia',
  'Paisagismo e jardinagem',
  'Segurança e vigilância',
  'Limpeza e facilities',
  'Tecnologia e telecomunicações',
  'Transporte e logística',
  'Alimentação',
  'Mobiliário e decoração',
  'Marketing, eventos e comunicação',
  'Consultoria, jurídico e contábil',
  'Outra',
];

const PAIS = { 55: 'Brasil', 595: 'Paraguai', 54: 'Argentina', 598: 'Uruguai', 56: 'Chile', 591: 'Bolívia',
  1: 'EUA / Canadá', 351: 'Portugal', 34: 'Espanha', 49: 'Alemanha', 86: 'China' };

const limpa = (v, n = 100) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

function validar(b) {
  const empresa = limpa(b.empresa);
  const responsavel = limpa(b.responsavel);
  const cargo = limpa(b.cargo, 80);
  const area = limpa(b.area, 80);
  const outra = limpa(b.area_outra, 100);
  const ddi = String(b.ddi || '').replace(/\D/g, '').slice(0, 4);
  let tel = String(b.telefone || '').replace(/\D/g, '');
  // Quem digita o número já com o código do país (5547…, 595985…) ganha o código duas vezes.
  if (ddi && tel.length > 11 && tel.startsWith(ddi)) tel = tel.slice(ddi.length);
  if (ddi) tel = tel.replace(/^0+/, '');   // PY escreve 0985…; com o DDI o zero sai
  if (empresa.length < 2) return { erro: 'empresa' };
  if (responsavel.length < 2) return { erro: 'responsavel' };
  if (cargo.length < 2) return { erro: 'cargo' };
  if (tel.length < (ddi === '55' ? 10 : 6) || tel.length > 15) return { erro: 'telefone' };
  if (!CATEGORIAS.includes(area)) return { erro: 'area' };
  if (area === 'Outra' && outra.length < 2) return { erro: 'area_outra' };
  return { empresa, responsavel, cargo, ddi, tel, area, outra: area === 'Outra' ? outra : '' };
}

function origemDe(attrib) {
  const at = (attrib && typeof attrib === 'object') ? attrib : {};
  const last = at.last || {}, first = at.first || {};
  const utm = ['utm_source', 'utm_medium', 'utm_campaign'].map((k) => last[k] || first[k]).filter(Boolean);
  if (utm.length) return utm.join(' / ');
  const ref = last.referrer || first.referrer;
  if (!ref) return 'direto';
  try { return new URL(ref).hostname; } catch (e) { return limpa(ref, 80); }
}

function linha(b, v) {
  return {
    data: new Date().toISOString(),
    empresa: v.empresa,
    responsavel: v.responsavel,
    cargo: v.cargo,
    telefone: formataTel(v.ddi, v.tel),
    area: v.area,
    detalhe: v.outra,
    pais: PAIS[v.ddi] || (v.ddi ? `+${v.ddi}` : ''),
    conversa: `https://wa.me/${v.ddi}${v.tel}`,
    idioma: limpa(b.idioma, 5) || 'pt',
    origem: limpa(origemDe(b.attrib), 120),
    pagina: limpa(b.pagina, 200),
  };
}

async function gravar(row) {
  const url = process.env.FORNECEDORES_PLANILHA_URL;
  if (!url) throw Object.assign(new Error('FORNECEDORES_PLANILHA_URL não configurada'), { status: 503 });
  const ctrl = new AbortController();
  const tempo = setTimeout(() => ctrl.abort(), 15000);   // o Apps Script frio leva alguns segundos
  try {
    // O /exec responde com um 302 para script.googleusercontent.com; o fetch segue e devolve o
    // JSON do doPost. text/plain evita qualquer conversão do corpo no Google.
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'text/plain;charset=utf-8', accept: 'application/json' },
      body: JSON.stringify(row),
      redirect: 'follow',
      signal: ctrl.signal,
    });
    const txt = await r.text();
    let d = {};
    try { d = JSON.parse(txt); } catch (e) { d = { bruto: txt.replace(/\s+/g, ' ').slice(0, 160) }; }
    if (!r.ok || d.ok !== true) {
      throw Object.assign(new Error(`planilha respondeu ${r.status}: ${d.erro || d.bruto || 'erro'}`), { status: 502 });
    }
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
  if (b.hp || (Number(b.t) > 0 && Number(b.t) < 2500)) return fim(200, { ok: true, linha: null });

  const v = validar(b);
  if (v.erro) return fim(422, { ok: false, erro: v.erro });
  const row = linha(b, v);

  if (b.dry === true || /[?&]dry=1/.test(req.url || '')) return fim(200, { ok: true, dry: true, linha: row });

  try {
    return fim(200, { ok: true, linha: await gravar(row) });
  } catch (err) {
    // O cadastro não pode sumir: fica no log da função (Vercel → Logs) para a equipe recuperar.
    console.error('[fornecedor] falhou', err.message, JSON.stringify(row));
    return fim(err.status || 502, { ok: false, erro: err.status === 503 ? 'não configurado' : 'planilha indisponível' });
  }
};

module.exports.CATEGORIAS = CATEGORIAS;
module.exports.validar = validar;
module.exports.linha = linha;
