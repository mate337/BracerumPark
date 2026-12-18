/* ==========================================================
   BRACERUM/PARK — formulário de contato antes do WhatsApp
   ----------------------------------------------------------
   Todo link de WhatsApp das 7 páginas (wa.me — botão flutuante, rodapé, bloco
   de contato do bracerum.html) abre primeiro este formulário: área de interesse,
   nome, WhatsApp (DDI + número), empresa e e-mail (opcionais). Ao enviar:
     1. o WhatsApp do Park abre já com nome e interesse escritos na mensagem —
        no próprio toque, senão o navegador bloqueia a janela;
     2. o lead vai para o CV por /api/lead (a mesma função das LPs, lp "site"),
        com keepalive: termina mesmo se a página sair para o WhatsApp. Se o CV
        falhar, a função grava o lead no log e a mensagem chega ao WhatsApp
        do Park do mesmo jeito.
   Quem já preencheu (localStorage "bp-lead", 90 dias) vai direto ao WhatsApp,
   com a mensagem do nome dele — sem lead em dobro.
   O mesmo formulário também pode ficar embutido na página: qualquer
   <div data-ctf-inline> (o contato da home) recebe-o no lugar, com o mesmo envio.
   Textos em {pt,en,es} pelo tr() do i18n.js; re-renderiza no "langchange".
   Carregado depois do script.js nas 7 páginas. Estilos: ".ctf" no style.css.
   ========================================================== */
(function () {
  'use strict';
  var W = window, D = document;
  var WA = '5547991368987';
  var KEY = 'bp-lead', VALIDADE = 90 * 864e5;
  var t = function (o) { return (typeof tr === 'function') ? tr(o) : o.pt; };
  var lang = function () { return (typeof getLang === 'function') ? getLang() : 'pt'; };
  var track = function (n, p) { try { if (W.bpTrack) W.bpTrack(n, p || {}); } catch (e) {} };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var fill = function (s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? '' : o[k]; }); };

  /* ---------- textos ---------- */
  var TX = {
    eyebrow: { pt: 'Fale conosco', en: 'Contact us', es: 'Contáctenos' },
    title: { pt: 'Converse com o Bracerum Park pelo <em>WhatsApp</em>', en: 'Talk to Bracerum Park on <em>WhatsApp</em>', es: 'Hable con Bracerum Park por <em>WhatsApp</em>' },
    lead: { pt: 'Conte em poucos segundos o que você procura — um especialista continua a conversa no WhatsApp.',
            en: 'Tell us in a few seconds what you are looking for — a specialist picks up the conversation on WhatsApp.',
            es: 'Cuéntenos en pocos segundos qué busca — un especialista continúa la conversación por WhatsApp.' },
    interest: { pt: 'Qual é o seu interesse?', en: 'What are you interested in?', es: '¿Cuál es su interés?' },
    interestHint: { pt: 'Pode marcar mais de um', en: 'You can pick more than one', es: 'Puede marcar más de uno' },
    name: { pt: 'Nome completo', en: 'Full name', es: 'Nombre completo' },
    phone: { pt: 'WhatsApp', en: 'WhatsApp', es: 'WhatsApp' },
    ddi: { pt: 'Código do país', en: 'Country code', es: 'Código de país' },
    other: { pt: 'Outro', en: 'Other', es: 'Otro' },
    company: { pt: 'Empresa', en: 'Company', es: 'Empresa' },
    email: { pt: 'E-mail', en: 'E-mail', es: 'E-mail' },
    optional: { pt: 'opcional', en: 'optional', es: 'opcional' },
    submit: { pt: 'Continuar no WhatsApp', en: 'Continue on WhatsApp', es: 'Continuar en WhatsApp' },
    close: { pt: 'Fechar', en: 'Close', es: 'Cerrar' },
    legal: { pt: 'Ao continuar, você autoriza o Bracerum Park a usar estes dados para responder ao seu contato.',
             en: 'By continuing, you allow Bracerum Park to use this information to reply to your enquiry.',
             es: 'Al continuar, usted autoriza a Bracerum Park a usar estos datos para responder a su contacto.' },
    errPick: { pt: 'Marque pelo menos uma área de interesse.', en: 'Pick at least one area of interest.', es: 'Marque al menos un área de interés.' },
    errName: { pt: 'Escreva seu nome.', en: 'Please enter your name.', es: 'Escriba su nombre.' },
    errPhone: { pt: 'Confira o número de WhatsApp, com DDD.', en: 'Please check the WhatsApp number, with area code.', es: 'Revise el número de WhatsApp, con el código de área.' },
    errEmail: { pt: 'Confira o e-mail (ou deixe em branco).', en: 'Please check the e-mail (or leave it blank).', es: 'Revise el e-mail (o déjelo en blanco).' },
    okT: { pt: 'Pronto, {nome}.', en: 'All set, {nome}.', es: 'Listo, {nome}.' },
    okP: { pt: 'Abrimos o WhatsApp do Bracerum Park com a sua mensagem. Se ele não abriu, toque no botão abaixo.',
           en: 'We opened Bracerum Park’s WhatsApp with your message. If it did not open, tap the button below.',
           es: 'Abrimos el WhatsApp de Bracerum Park con su mensaje. Si no se abrió, toque el botón de abajo.' },
    okWa: { pt: 'Abrir o WhatsApp', en: 'Open WhatsApp', es: 'Abrir WhatsApp' },
    // mensagem que chega ao WhatsApp do Park
    msg: { pt: 'Olá! Sou {nome}{emp}. Estou no site do Bracerum Park e tenho interesse em: {int}.',
           en: 'Hello! I am {nome}{emp}. I am on the Bracerum Park website and I am interested in: {int}.',
           es: '¡Hola! Soy {nome}{emp}. Estoy en el sitio de Bracerum Park y me interesa: {int}.' },
    msgEmp: { pt: ', da {x}', en: ', from {x}', es: ', de {x}' },
    msgVolta: { pt: 'Olá! Sou {nome} e voltei ao site do Bracerum Park. Gostaria de continuar a conversa.',
                en: 'Hello! I am {nome} and I am back on the Bracerum Park website. I would like to continue our conversation.',
                es: '¡Hola! Soy {nome} y volví al sitio de Bracerum Park. Me gustaría continuar la conversación.' }
  };

  // Áreas de interesse → produto da /api/lead (empreendimento no CV: park 4 · residence 7 · outlet 9 · hotel 3).
  // "rot.pt" é o rótulo que vai para o CV, em português em qualquer idioma.
  var AREAS = [
    { v: 'park', rot: { pt: 'Lote industrial', en: 'Industrial lot', es: 'Lote industrial' } },
    { v: 'residence', rot: { pt: 'Bracerum Residence (casas e apartamentos)', en: 'Bracerum Residence (houses and apartments)', es: 'Bracerum Residence (casas y departamentos)' } },
    { v: 'outlet', rot: { pt: 'Loja no Bracerum Outlet', en: 'Store at Bracerum Outlet', es: 'Local en Bracerum Outlet' } },
    { v: 'hotel', rot: { pt: 'Bracerum Hotel e Convenções', en: 'Bracerum Hotel and Conventions', es: 'Bracerum Hotel y Convenciones' } },
    { v: 'outro', produto: 'park', rot: { pt: 'Outro assunto', en: 'Something else', es: 'Otro asunto' } }
  ];
  // Página → área já marcada (o visitante pode trocar)
  var PAGINA = { 'hotel': 'hotel', 'resort': 'residence', 'select': 'outlet' };
  var DDI = [['55', 'BR +55'], ['595', 'PY +595'], ['54', 'AR +54'], ['598', 'UY +598'], ['56', 'CL +56'], ['591', 'BO +591'], ['1', 'US +1'], ['', '']];

  var waLink = function (msg) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg); };
  function salvo() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || 'null');
      return (s && s.nome && Date.now() - s.t < VALIDADE) ? s : null;
    } catch (e) { return null; }
  }

  /* ---------- montagem ----------
     Uma "instância" = um lugar onde o formulário aparece: o <dialog> (todas as páginas)
     ou um bloco [data-ctf-inline] embutido na página (o contato da home). As duas usam o
     mesmo formulário, a mesma validação e o mesmo envio. */
  function formHtml(pre) {
    return '' +
        '<form class="ctf__form" novalidate>' +
          '<fieldset class="ctf__areas"><legend>' + esc(t(TX.interest)) + ' <small>' + esc(t(TX.interestHint)) + '</small></legend>' +
            AREAS.map(function (a) {
              return '<label class="ctf__chip"><input type="checkbox" name="area" value="' + a.v + '"' + (a.v === pre ? ' checked' : '') + ' /><span>' + esc(t(a.rot)) + '</span></label>';
            }).join('') +
          '</fieldset>' +
          '<label class="ctf__f"><span>' + esc(t(TX.name)) + '</span><input name="nome" autocomplete="name" maxlength="100" required /></label>' +
          '<label class="ctf__f"><span>' + esc(t(TX.phone)) + '</span>' +
            '<span class="ctf__tel"><select name="ddi" aria-label="' + esc(t(TX.ddi)) + '">' +
              DDI.map(function (d) { return '<option value="' + d[0] + '">' + esc(d[1] || t(TX.other)) + '</option>'; }).join('') +
            '</select><input name="ddiOutro" inputmode="numeric" maxlength="4" placeholder="+351" aria-label="' + esc(t(TX.ddi)) + '" hidden />' +
            '<input name="telefone" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="20" required /></span></label>' +
          '<div class="ctf__row">' +
            '<label class="ctf__f"><span>' + esc(t(TX.company)) + ' <small>' + esc(t(TX.optional)) + '</small></span><input name="empresa" autocomplete="organization" maxlength="100" /></label>' +
            '<label class="ctf__f"><span>' + esc(t(TX.email)) + ' <small>' + esc(t(TX.optional)) + '</small></span><input name="email" type="email" autocomplete="email" maxlength="100" /></label>' +
          '</div>' +
          '<input class="ctf__hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />' +
          '<p class="ctf__err" role="alert" aria-live="assertive"></p>' +
          '<button type="submit" class="btn btn--light ctf__go"><span>' + esc(t(TX.submit)) + '</span> <span class="btn__arrow">→</span></button>' +
          '<p class="ctf__legal">' + esc(t(TX.legal)) + '</p>' +
        '</form>' +
        '<div class="ctf__done" hidden></div>';
  }
  function paginaPre() {
    var pag = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
    return PAGINA[pag];
  }
  function dialogHtml() {
    return '' +
      '<div class="ctf__box">' +
        '<button type="button" class="ctf__x" data-close aria-label="' + esc(t(TX.close)) + '">×</button>' +
        '<div class="ctf__head">' +
          '<p class="eyebrow">' + esc(t(TX.eyebrow)) + '</p>' +
          '<h2 class="ctf__title" id="ctf-title">' + t(TX.title) + '</h2>' +
          '<p class="ctf__lead">' + esc(t(TX.lead)) + '</p>' +
        '</div>' +
        formHtml(paginaPre()) +
      '</div>';
  }
  function inlineHtml() {
    return '' +
      '<div class="ctf__head">' +
        '<h3 class="ctf__title">' + t(TX.title) + '</h3>' +
        '<p class="ctf__lead">' + esc(t(TX.lead)) + '</p>' +
      '</div>' + formHtml(paginaPre());
  }

  // (Re)desenha a instância guardando o que já foi digitado (troca de idioma).
  function render(inst) {
    var antes = inst.form ? new FormData(inst.form) : null;
    var areas = inst.form ? [].map.call(inst.form.querySelectorAll('input[name="area"]:checked'), function (i) { return i.value; }) : null;
    var feito = inst.ultimo && !inst.root.querySelector('.ctf__done').hidden;
    inst.root.innerHTML = inst.html();
    var form = inst.form = inst.root.querySelector('form');
    if (antes) {
      antes.forEach(function (v, k) { var f = form.elements[k]; if (f && k !== 'area') f.value = v; });
      form.querySelectorAll('input[name="area"]').forEach(function (i) { i.checked = areas.indexOf(i.value) > -1; });
      outroDdi(form);
    } else ddiPorIdioma(form);
    if (feito) mostrarFeito(inst);
    form.addEventListener('submit', function (e) { enviar(inst, e); });
    form.elements.ddi.addEventListener('change', function () { form.elements.ddi.dataset.touched = '1'; outroDdi(form); });
    form.addEventListener('input', function (e) {
      if (e.target.name === 'area') form.querySelectorAll('input[name="area"]').forEach(function (i) { i.removeAttribute('aria-invalid'); });
      else if (e.target.removeAttribute) e.target.removeAttribute('aria-invalid');
      if (!form.querySelector('[aria-invalid]')) form.querySelector('.ctf__err').textContent = '';
    });
  }
  function ddiPorIdioma(form) {
    var s = form.elements.ddi;
    if (!s.dataset.touched) s.value = lang() === 'es' ? '595' : '55';
    outroDdi(form);
  }
  function outroDdi(form) {
    var o = form.elements.ddiOutro; o.hidden = form.elements.ddi.value !== '';
  }

  /* ---------- o <dialog> ---------- */
  var dlg = null, aberto = false;
  var caixa = { root: null, form: null, T0: 0, ultimo: null, html: dialogHtml };
  function montar() {
    if (!dlg) {
      dlg = caixa.root = D.createElement('dialog');
      dlg.className = 'ctf';
      dlg.setAttribute('aria-labelledby', 'ctf-title');
      D.body.appendChild(dlg);
      dlg.addEventListener('click', function (e) {
        if (e.target === dlg || e.target.closest('[data-close]')) fechar();   // fundo escuro ou ×
      });
      dlg.addEventListener('close', function () { aberto = false; D.documentElement.classList.remove('ctf-open'); });
    }
    render(caixa);
  }

  /* ---------- abrir / fechar ---------- */
  var origem = null;
  function abrir(link) {
    if (!dlg) montar();
    else if (!dlg.querySelector('.ctf__done').hidden) { caixa.ultimo = null; montar(); }   // novo contato: formulário de novo
    origem = link || null;
    if (aberto) return;
    aberto = true; caixa.T0 = Date.now();
    D.documentElement.classList.add('ctf-open');
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    var form = caixa.form;
    var foco = form.querySelector('input[name="area"]:checked') ? form.elements.nome : form.querySelector('input[name="area"]');
    if (!dlg.querySelector('.ctf__done').hidden) foco = dlg.querySelector('.ctf__done a');
    if (foco) setTimeout(function () { foco.focus({ preventScroll: true }); }, 40);
    track('contact_form_open', { origem: (link && (link.className || '').split(' ')[0]) || '' });
  }
  function fechar() {
    if (!dlg) return;
    if (typeof dlg.close === 'function' && dlg.open) dlg.close(); else { dlg.removeAttribute('open'); aberto = false; D.documentElement.classList.remove('ctf-open'); }
    if (origem && origem.focus) origem.focus({ preventScroll: true });
  }

  /* ---------- embutido na página: <div data-ctf-inline> ---------- */
  var embutidos = [];
  function embutir(el) {
    if (!el || el._ctf) return;
    var inst = el._ctf = { root: el, form: null, T0: Date.now(), ultimo: null, html: inlineHtml, inline: true };
    render(inst);
    embutidos.push(inst);
  }

  /* ---------- envio ---------- */
  function erro(form, msg, campo) {
    form.querySelector('.ctf__err').textContent = msg || '';
    if (campo) { campo.setAttribute('aria-invalid', 'true'); campo.focus(); }
  }
  function enviar(inst, e) {
    e.preventDefault();
    var form = inst.form, f = form.elements;
    var marcadas = [].filter.call(form.querySelectorAll('input[name="area"]'), function (i) { return i.checked; })
      .map(function (i) { return AREAS.filter(function (a) { return a.v === i.value; })[0]; });
    var nome = f.nome.value.replace(/\s+/g, ' ').trim();
    var ddi = f.ddi.value || f.ddiOutro.value.replace(/\D/g, '');
    var tel = f.telefone.value.replace(/\D/g, '');
    var email = f.email.value.trim();
    var empresa = f.empresa.value.replace(/\s+/g, ' ').trim();
    if (!marcadas.length) return erro(form, t(TX.errPick), form.querySelector('input[name="area"]'));
    if (nome.length < 2) return erro(form, t(TX.errName), f.nome);
    if (tel.length < (ddi === '55' ? 10 : 7) || tel.length > 15) return erro(form, t(TX.errPhone), f.telefone);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return erro(form, t(TX.errEmail), f.email);
    erro(form, '');

    var produtos = marcadas.map(function (a) { return a.produto || a.v; });
    var interesse = marcadas.map(function (a) { return a.rot.pt; }).join(', ');
    var msg = fill(t(TX.msg), {
      nome: nome,
      emp: empresa ? fill(t(TX.msgEmp), { x: empresa }) : '',
      int: marcadas.map(function (a) { return t(a.rot); }).join(', ')
    });
    var url = waLink(msg);
    var origemForm = inst.inline ? 'formulario_contato_pagina' : 'formulario_contato';

    // 1. WhatsApp no próprio toque (depois de um fetch o navegador bloquearia a janela)
    var win = null;
    try { win = W.open(url, '_blank'); if (win) win.opener = null; } catch (x) { win = null; }
    track('whatsapp_click', { origem: origemForm, interesse: interesse });

    // 2. lead no CV, em segundo plano — keepalive termina mesmo se a página sair
    var body = {
      lp: 'site', produtos: produtos, interesse: interesse, idioma: lang(),
      pagina: location.pathname + location.search,
      nome: nome, telefone: tel, ddi: ddi, email: email, empresa: empresa,
      consentimento: true, hp: f.website.value, t: Date.now() - inst.T0,
      attrib: (W.bpAttribution && W.bpAttribution()) || {}
    };
    try {
      fetch('/api/lead', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .catch(function () { return { ok: false, erro: 'rede' }; })
        .then(function (d) {
          if (d && d.ok) track('generate_lead', { lp: 'site', produto: produtos[0], interesse: interesse, value: 1, currency: 'USD', origem: origemForm });
          else track('lead_error', { lp: 'site', erro: d && d.erro });
        });
    } catch (x) { /* o WhatsApp já abriu com os dados na mensagem */ }

    try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), nome: nome })); } catch (x) {}
    inst.ultimo = { nome: nome, url: url };
    mostrarFeito(inst);
    if (!win) location.href = url;   // janela bloqueada (navegador de app): vai no mesmo separador
  }
  function mostrarFeito(inst) {
    var box = inst.root.querySelector('.ctf__done'), u = inst.ultimo;
    var tag = inst.inline ? 'h3' : 'h2';
    box.innerHTML = '<p class="eyebrow">' + esc(t(TX.eyebrow)) + '</p>' +
      '<' + tag + ' class="ctf__title">' + esc(fill(t(TX.okT), { nome: u.nome.split(' ')[0] })) + '</' + tag + '>' +
      '<p class="ctf__lead">' + esc(t(TX.okP)) + '</p>' +
      '<a class="btn btn--light" target="_blank" rel="noopener" data-track="whatsapp_click" data-ctf-pass href="' + esc(u.url) + '"><span>' + esc(t(TX.okWa)) + '</span> <span class="btn__arrow">→</span></a>';
    inst.form.hidden = true;
    var head = inst.root.querySelector('.ctf__head'); if (head) head.hidden = true;
    box.hidden = false;
  }

  /* ---------- interceptar os links de WhatsApp ---------- */
  var ehWa = function (a) { return /^https?:\/\/(wa\.me|api\.whatsapp\.com|(www\.)?whatsapp\.com)\//i.test(a.href || ''); };
  // fase de captura na window: roda antes do tracking.js (captura no document), então o
  // clique que só abre o formulário não conta como whatsapp_click — conta como contact_form_open.
  W.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !ehWa(a) || a.hasAttribute('data-ctf-pass') || (dlg && dlg.contains(a)) || a.closest('[data-ctf-inline]')) return;
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   // nova aba/janela: deixa
    var s = salvo();
    if (s) {
      // já se cadastrou: direto ao WhatsApp, com o nome na mensagem
      a.href = waLink(fill(t(TX.msgVolta), { nome: s.nome }));
      return;   // o tracking.js conta o whatsapp_click normalmente
    }
    e.preventDefault();
    e.stopPropagation();
    abrir(a);
  }, true);

  // API pequena para outros botões: window.bpContato.open(); .inline(el) embute o formulário num bloco.
  W.bpContato = {
    open: function () { if (salvo()) { W.open(waLink(fill(t(TX.msgVolta), { nome: salvo().nome })), '_blank'); } else abrir(null); },
    inline: embutir
  };
  D.querySelectorAll('[data-ctf-inline]').forEach(embutir);

  D.addEventListener('langchange', function () {
    if (dlg) montar();
    embutidos.forEach(render);
  });
})();
