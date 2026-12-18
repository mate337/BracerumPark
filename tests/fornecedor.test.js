// Testes da /api/fornecedor (montagem da linha da planilha — nada é enviado ao Google).
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const handler = require('../api/fornecedor.js');
const { CATEGORIAS, validar, linha } = handler;

const BASE = { empresa: 'Construtora Teste SA', responsavel: 'Ana Prueba', cargo: 'Gerente de compras',
  telefone: '0981 123 456', ddi: '595', area: 'Elétrica, iluminação e energia', idioma: 'es', pagina: '/fornecedores' };

test('a lista de áreas do formulário é a mesma da função (mesma grafia)', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'fornecedores', 'index.html'), 'utf8');
  const sel = html.match(/<select name="area"[^>]*>([\s\S]*?)<\/select>/);
  assert.ok(sel, 'select de área na página');
  const valores = [...sel[1].matchAll(/value="([^"]*)"/g)].map((m) => m[1].replace(/&amp;/g, '&')).filter(Boolean);
  assert.deepStrictEqual(valores, CATEGORIAS);
});

test('a lista de áreas do formulário da home (home.js) também é a mesma', () => {
  const js = fs.readFileSync(path.join(__dirname, '..', 'home.js'), 'utf8');
  const bloco = js.slice(js.indexOf('const AREAS_FORN = ['), js.indexOf('];', js.indexOf('const AREAS_FORN = [')));
  const valores = [...bloco.matchAll(/\{ pt: "([^"]+)"/g)].map((m) => m[1]);
  assert.deepStrictEqual(valores, CATEGORIAS);
});

test('cadastro válido vira a linha da planilha', () => {
  const v = validar(BASE);
  assert.ok(!v.erro, v.erro);
  assert.strictEqual(v.tel, '981123456');          // zero da frente sai com o DDI
  const l = linha(BASE, v);
  assert.strictEqual(l.telefone, '+595 981123456');
  assert.strictEqual(l.pais, 'Paraguai');
  assert.strictEqual(l.area, 'Elétrica, iluminação e energia');
  assert.strictEqual(l.detalhe, '');
  assert.strictEqual(l.conversa, 'https://wa.me/595981123456');
  assert.strictEqual(l.origem, 'direto');
});

test('telefone do Brasil formatado e origem pelos utm', () => {
  const b = { ...BASE, ddi: '55', telefone: '(47) 99999-0000',
    attrib: { last: { utm_source: 'instagram', utm_medium: 'social', utm_campaign: 'fornecedores' } } };
  const l = linha(b, validar(b));
  assert.strictEqual(l.telefone, '+55 47 99999-0000');
  assert.strictEqual(l.pais, 'Brasil');
  assert.strictEqual(l.origem, 'instagram / social / fornecedores');
});

test('"Outra" exige o detalhe; área fora da lista é recusada', () => {
  assert.strictEqual(validar({ ...BASE, area: 'Outra' }).erro, 'area_outra');
  const v = validar({ ...BASE, area: 'Outra', area_outra: 'Topografia' });
  assert.strictEqual(v.outra, 'Topografia');
  assert.strictEqual(validar({ ...BASE, area: 'Qualquer coisa' }).erro, 'area');
  assert.strictEqual(validar({ ...BASE, area_outra: 'ignorado' }).outra, '');   // só vale com "Outra"
});

test('campos obrigatórios', () => {
  for (const [campo, erro] of [['empresa', 'empresa'], ['responsavel', 'responsavel'], ['cargo', 'cargo'], ['telefone', 'telefone']]) {
    assert.strictEqual(validar({ ...BASE, [campo]: '' }).erro, erro);
  }
});

function chamar(body, url = '/api/fornecedor') {
  return new Promise((resolve) => {
    const res = { headers: {}, setHeader(k, v) { this.headers[k] = v; },
      end(txt) { resolve({ status: this.statusCode, json: JSON.parse(txt) }); } };
    handler({ method: 'POST', url, body }, res);
  });
}

test('?dry=1 devolve a linha sem gravar; robô recebe ok sem linha', async () => {
  const r = await chamar({ ...BASE, t: 9000 }, '/api/fornecedor?dry=1');
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.json.dry, true);
  assert.strictEqual(r.json.linha.empresa, 'Construtora Teste SA');
  const robo = await chamar({ ...BASE, hp: 'x' });
  assert.deepStrictEqual(robo.json, { ok: true, linha: null });
  const ruim = await chamar({ ...BASE, area: '', t: 9000 });
  assert.strictEqual(ruim.status, 422);
});

test('sem a variável da planilha: ok:false "não configurado" (e o cadastro vai para o log)', async () => {
  delete process.env.FORNECEDORES_PLANILHA_URL;
  const erro = console.error; console.error = () => {};
  try {
    const r = await chamar({ ...BASE, t: 9000 });
    assert.strictEqual(r.status, 503);
    assert.deepStrictEqual(r.json, { ok: false, erro: 'não configurado' });
  } finally { console.error = erro; }
});
