// Testes da /api/lead (montagem do corpo para o CV — nada é enviado).
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { montar, validar } = require('../api/lead.js');

test('formulário do site antes do WhatsApp (lp site) vai com módulo e tags próprios', () => {
  const b = { lp: 'site', produtos: ['park', 'hotel', 'park'], interesse: 'Lote industrial, Bracerum Hotel e Convenções',
    idioma: 'es', pagina: '/hotel.html', nome: 'Ana Prueba', telefone: '0981 123 456', ddi: '595', empresa: 'ACME SA' };
  const v = validar(b);
  assert.ok(!v.erro);
  assert.strictEqual(v.tel, '981123456');          // zero da frente sai com o DDI
  const c = montar(b, v);
  assert.strictEqual(c.modulo, 'Site — WhatsApp');
  assert.deepStrictEqual(c.idempreendimento, [4, 3]);
  assert.strictEqual(c.midia, 'site-whatsapp');
  assert.strictEqual(c.origem, 'SI');
  assert.ok(c.conversao.startsWith('Site — WhatsApp — Lote industrial'));
  assert.deepStrictEqual(c.tags, ['site-whatsapp', 'park', 'hotel', 'es']);
  assert.ok(!('email' in c));                      // e-mail opcional
  assert.match(c.interacoes[0].descricao, /^Formulário do site antes do WhatsApp \(\/hotel\.html\)/);
  assert.match(c.interacoes[0].descricao, /Empresa: ACME SA/);
});

test('lp site com utm usa a campanha como mídia', () => {
  const b = { lp: 'site', produto: 'residence', nome: 'Jo Silva', telefone: '47999990000', ddi: '55',
    attrib: { last: { utm_source: 'instagram', utm_medium: 'social', utm_campaign: 'Bio IG' } } };
  const c = montar(b, validar(b));
  assert.strictEqual(c.midia, 'bio-ig');
  assert.strictEqual(c.origem, 'IG');
  assert.strictEqual(c.idempreendimento, 7);
});

test('LPs continuam iguais', () => {
  const b = { lp: 'folderpark', produto: 'park', nome: 'Jo Silva', email: 'jo@x.com', telefone: '47999990000', ddi: '55' };
  const c = montar(b, validar(b));
  assert.strictEqual(c.modulo, 'Landing page');
  assert.strictEqual(c.midia, 'site-folderpark');
  assert.deepStrictEqual(c.tags.slice(0, 2), ['landing-page', 'folderpark']);
});
