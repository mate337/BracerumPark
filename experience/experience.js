/* =====================================================================
   Bracerum Experience (/experience) — escrito à mão; a página é gerada por
   docs/build_lps.py e o lp/lp.js cuida de idioma, topo, WhatsApp e revelar.
     1. confirmação de presença → POST /api/lead (lp "experience") → lead no CV
     2. mapa do local (MapLibre + OpenFreeMap, sem chave; carrega perto da seção)
     3. maquete 3D embutida (3dmasterplan/?embed=1, carrega perto da seção) e
        os pontos do guia do parque, que abrem a área na maquete
   ===================================================================== */
(function () {
  'use strict';
  var D = document, W = window;
  var CFG = {};
  try { CFG = JSON.parse((D.getElementById('lp-config') || {}).textContent || '{}'); } catch (e) {}
  var EV = CFG.evento || {};
  var WA_PARK = '5547991368987';

  var UI = {
    pt: {
      name: 'Escreva seu nome.', phone: 'Confira o WhatsApp (com DDD).', email: 'Confira o e-mail — ou deixe em branco.',
      consent: 'Marque a autorização de contato para confirmar.', busy: 'Confirmando…',
      okT: 'Presença confirmada, {nome}. <em>Até dia 26.</em>',
      okP: 'Guardamos o seu lugar{mais}. Te esperamos às 19h, na BMW Top Car — e a equipe do Bracerum Park fala com você pelo WhatsApp.',
      mais1: ' e o de mais 1 pessoa', maisN: ' e o de mais {n} pessoas',
      okCal: 'Salvar na agenda', okIcs: 'Agenda do celular (.ics)', ok3d: 'Explorar a maquete 3D',
      failT: 'Não conseguimos confirmar agora.',
      failP: 'Sua confirmação não se perde: toque abaixo e ela segue pelo WhatsApp, já escrita.',
      failWa: 'Confirmar pelo WhatsApp',
      wa: 'Olá! Sou {nome}{emp} e confirmo presença no Bracerum Experience, dia 26/01, às 19h, na BMW Top Car em Blumenau.{acomp}{int}',
      waAcomp: ' Vou com mais {n} pessoa(s).', waInt: ' Tenho interesse em: {x}.', waEmp: ', da {x},',
      mapOff: 'Mapa indisponível agora.', mapOpen: 'Abrir no Google Maps',
      lblEv: 'Bracerum Experience · 26.01', lblPark: 'Bracerum Park · Villeta'
    },
    en: {
      name: 'Please enter your name.', phone: 'Please check your WhatsApp number.', email: 'Please check the e-mail — or leave it blank.',
      consent: 'Please tick the contact authorisation to confirm.', busy: 'Confirming…',
      okT: 'You are confirmed, {nome}. <em>See you on the 26th.</em>',
      okP: 'Your seat is saved{mais}. See you at 7 pm at BMW Top Car — the Bracerum Park team will contact you on WhatsApp.',
      mais1: ', plus 1 guest', maisN: ', plus {n} guests',
      okCal: 'Add to calendar', okIcs: 'Phone calendar (.ics)', ok3d: 'Explore the 3D model',
      failT: 'We could not confirm right now.',
      failP: 'Your RSVP is not lost: tap below and it goes through WhatsApp, already written.',
      failWa: 'Confirm via WhatsApp',
      wa: 'Hello! I am {nome}{emp} and I confirm my attendance at Bracerum Experience on 26 Jan at 7 pm at BMW Top Car, Blumenau.{acomp}{int}',
      waAcomp: ' I am bringing {n} guest(s).', waInt: ' I am interested in: {x}.', waEmp: ', from {x},',
      mapOff: 'Map unavailable right now.', mapOpen: 'Open in Google Maps',
      lblEv: 'Bracerum Experience · 26 Jan', lblPark: 'Bracerum Park · Villeta'
    },
    es: {
      name: 'Escriba su nombre.', phone: 'Revise el WhatsApp (con código de área).', email: 'Revise el e-mail — o déjelo en blanco.',
      consent: 'Marque la autorización de contacto para confirmar.', busy: 'Confirmando…',
      okT: 'Asistencia confirmada, {nome}. <em>Hasta el 26.</em>',
      okP: 'Reservamos su lugar{mais}. Le esperamos a las 19 h en BMW Top Car — el equipo de Bracerum Park le escribe por WhatsApp.',
      mais1: ' y el de 1 persona más', maisN: ' y el de {n} personas más',
      okCal: 'Guardar en la agenda', okIcs: 'Agenda del celular (.ics)', ok3d: 'Explorar la maqueta 3D',
      failT: 'No pudimos confirmar ahora.',
      failP: 'Su confirmación no se pierde: toque abajo y sigue por WhatsApp, ya escrita.',
      failWa: 'Confirmar por WhatsApp',
      wa: '¡Hola! Soy {nome}{emp} y confirmo asistencia a Bracerum Experience, el 26/01, a las 19 h, en BMW Top Car, Blumenau.{acomp}{int}',
      waAcomp: ' Voy con {n} persona(s) más.', waInt: ' Me interesa: {x}.', waEmp: ', de {x},',
      mapOff: 'Mapa no disponible ahora.', mapOpen: 'Abrir en Google Maps',
      lblEv: 'Bracerum Experience · 26.01', lblPark: 'Bracerum Park · Villeta'
    }
  };
  function lang() { var l = (D.documentElement.lang || 'pt').slice(0, 2); return UI[l] ? l : 'pt'; }
  function u(k) { return UI[lang()][k] || UI.pt[k]; }
  function fill(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function track(ev, p) { try { if (W.bpTrack) W.bpTrack(ev, p || {}); } catch (e) {} }
  function near(el, fn, margin) {
    if (!el) return;
    if (!('IntersectionObserver' in W)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); fn(); } }, { rootMargin: margin || '600px 0px' });
    io.observe(el);
  }
  var T0 = Date.now();

  /* ---------- 1. confirmação de presença ------------------------------- */
  var box = D.getElementById('form'), form = box && box.querySelector('form');
  function txtOf(input) {   // rótulo da opção em PT (o CV recebe o mesmo texto em qualquer idioma)
    var b = input.closest('label').querySelector('b');
    var t = D.createElement('span'); t.innerHTML = b._pt || b.innerHTML; return t.textContent.trim();
  }
  function txtCur(input) { return input.closest('label').querySelector('b').textContent.trim(); }
  function err(msg) { var e = box.querySelector('.form__err'); if (e) e.textContent = msg || ''; }

  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(form), o = {};
    fd.forEach(function (v, k) { if (k !== 'produtos') o[k] = String(v).trim(); });
    form.querySelectorAll('[aria-invalid]').forEach(function (f) { f.removeAttribute('aria-invalid'); });
    var bad = function (n, m) { var f = form.querySelector('[name="' + n + '"]'); if (f) { f.setAttribute('aria-invalid', 'true'); f.focus(); } err(m); };
    var nome = (o.nome || '').replace(/\s+/g, ' ');
    var tel = (o.telefone || '').replace(/\D/g, '');
    if (nome.length < 2) return bad('nome', u('name'));
    if (tel.length < (o.ddi === '55' ? 10 : 7)) return bad('telefone', u('phone'));
    if (o.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(o.email)) return bad('email', u('email'));
    if (!form.querySelector('[name="consentimento"]').checked) return bad('consentimento', u('consent'));
    err('');

    var marcados = [].slice.call(form.querySelectorAll('input[name="produtos"]:checked'));
    var produtos = marcados.map(function (i) { return i.value; });
    var acomp = Number(o.acompanhantes || 0);
    var body = {
      lp: 'experience', produto: produtos[0] || 'geral', produtos: produtos.length ? produtos : undefined,
      idioma: lang(), pagina: location.pathname + location.search,
      nome: nome, email: o.email || '', telefone: tel, ddi: o.ddi, empresa: o.empresa || '',
      interesse: marcados.map(txtOf).join(', '), acompanhantes: acomp,
      consentimento: true, hp: o.website || '', t: Date.now() - T0,
      attrib: (W.bpAttribution && W.bpAttribution()) || {}
    };
    var waMsg = fill(u('wa'), {
      nome: nome, emp: o.empresa ? fill(u('waEmp'), { x: o.empresa }) : '',
      acomp: acomp ? fill(u('waAcomp'), { n: acomp }) : '',
      int: marcados.length ? fill(u('waInt'), { x: marcados.map(txtCur).join(', ') }) : ''
    });
    var waUrl = 'https://wa.me/' + (CFG.wa || WA_PARK) + '?text=' + encodeURIComponent(waMsg);
    box.classList.add('is-busy');
    var btn = form.querySelector('button[type="submit"]'), btnHtml = btn.innerHTML; btn.textContent = u('busy');

    var finish = function (ok) {
      box.classList.remove('is-busy'); btn.innerHTML = btnHtml;
      var first = esc(nome.split(' ')[0]);
      var mais = acomp === 1 ? u('mais1') : acomp > 1 ? fill(u('maisN'), { n: acomp }) : '';
      var done = box.querySelector('.done');
      done.innerHTML = ok
        ? '<span class="eyebrow">Bracerum Experience</span><p class="h3">' + fill(u('okT'), { nome: first }) + '</p><p>' + esc(fill(u('okP'), { mais: mais })) + '</p>' +
          '<div class="ev-btns"><a class="btn btn--ink" target="_blank" rel="noopener" data-track="add_calendar" href="' + esc(CFG.gcal || '#') + '">' + esc(u('okCal')) + '</a>' +
          '<a class="btn btn--line" href="../experience/bracerum-experience.ics" download data-track="add_calendar_ics">' + esc(u('okIcs')) + '</a>' +
          '<a class="btn btn--line" href="#masterplan">' + esc(u('ok3d')) + '</a></div>'
        : '<p class="h3">' + esc(u('failT')) + '</p><p>' + esc(u('failP')) + '</p>' +
          '<a class="btn btn--ink" target="_blank" rel="noopener" data-track="rsvp_whatsapp_fallback" href="' + esc(waUrl) + '">' + esc(u('failWa')) + '</a>';
      form.hidden = true; done.hidden = false;
      ['.form__head', '.form__bar', '.form__sub'].forEach(function (s) { var n = box.querySelector(s); if (n) n.hidden = true; });
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    fetch(CFG.envio || '/api/lead', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (d) {
        if (d && d.ok) {
          track('generate_lead', { lp: 'experience', produto: body.produto, value: 1, currency: 'USD' });
          track('rsvp_confirm', { lp: 'experience', acompanhantes: acomp });
          try { localStorage.setItem('bp-rsvp-experience', JSON.stringify({ nome: nome, t: Date.now() })); } catch (x) {}
          finish(true);
        } else { track('lead_error', { lp: 'experience', erro: d && d.erro }); finish(false); }
      })
      .catch(function () { track('lead_error', { lp: 'experience', erro: 'rede' }); finish(false); });
  });

  /* ---------- 2. mapa do local ----------------------------------------- */
  var mapEl = D.getElementById('evmap'), map = null, marks = [];
  var EVT = [EV.lng || -49.0673961, EV.lat || -26.9359395];
  var PARK = EV.park ? [EV.park[1], EV.park[0]] : [-57.7333, -25.7715];
  function loadCss(h) { var l = D.createElement('link'); l.rel = 'stylesheet'; l.href = h; D.head.appendChild(l); }
  function loadJs(src, ok, bad) { var s = D.createElement('script'); s.src = src; s.onload = ok; s.onerror = bad; D.head.appendChild(s); }
  function mapFail() {
    mapEl.classList.add('is-off');
    mapEl.innerHTML = '<p>' + esc(u('mapOff')) + '<br /><a class="linkarrow" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Top Car BMW Rua Hermann Huscher 729 Blumenau SC') + '">' + esc(u('mapOpen')) + ' →</a></p>';
  }
  function marker(ll, cls, key) {
    var el = D.createElement('div'); el.innerHTML = '<div class="evpin ' + cls + '"></div>';
    var lb = D.createElement('div'); lb.className = 'evlbl'; lb.dataset.k = key; lb.textContent = u(key);
    var m1 = new maplibregl.Marker({ element: el }).setLngLat(ll).addTo(map);
    var m2 = new maplibregl.Marker({ element: lb, anchor: 'bottom' }).setLngLat(ll).addTo(map);
    marks.push(m1, m2);
  }
  function go(where, instant) {
    if (!map) return;
    D.querySelectorAll('.evmap__tabs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.go === where)); });
    var o = instant ? { duration: 0 } : { duration: 2200, essential: true };
    if (where === 'park') map.flyTo(Object.assign({ center: PARK, zoom: 12.5 }, o));
    else if (where === 'ambos') map.fitBounds([[Math.min(EVT[0], PARK[0]), Math.min(EVT[1], PARK[1])], [Math.max(EVT[0], PARK[0]), Math.max(EVT[1], PARK[1])]], Object.assign({ padding: 70 }, o));
    else map.flyTo(Object.assign({ center: EVT, zoom: 15.2 }, o));
  }
  function initMap() {
    if (!mapEl) return;
    var V = '4.7.1';
    loadCss('https://unpkg.com/maplibre-gl@' + V + '/dist/maplibre-gl.css');
    loadJs('https://unpkg.com/maplibre-gl@' + V + '/dist/maplibre-gl.js', function () {
      try {
        if (maplibregl.supported && !maplibregl.supported()) return mapFail();
        map = new maplibregl.Map({
          container: mapEl, style: 'https://tiles.openfreemap.org/styles/positron', center: EVT, zoom: 15.2,
          attributionControl: { compact: true }, cooperativeGestures: true, dragRotate: false, pitchWithRotate: false
        });
        map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
        map.on('load', function () {
          marker(EVT, '', 'lblEv'); marker(PARK, 'evpin--park', 'lblPark');
          map.addSource('ev-linha', { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: [EVT, PARK] } } });
          map.addLayer({ id: 'ev-linha', type: 'line', source: 'ev-linha', paint: { 'line-color': '#473315', 'line-width': 1.5, 'line-dasharray': [2, 2] } });
        });
        map.on('error', function (ev) { if (ev && ev.error && /style/i.test(String(ev.error.message))) mapFail(); });
      } catch (x) { mapFail(); }
    }, mapFail);
  }
  D.querySelectorAll('.evmap__tabs button').forEach(function (b) {
    b.addEventListener('click', function () { go(b.dataset.go); track('map_view', { ponto: b.dataset.go }); });
  });
  near(mapEl, initMap, '700px 0px');

  /* ---------- 3. maquete 3D + guia do parque ------------------------------ */
  var fr = D.getElementById('mp3d');
  function load3d(area) {
    if (!fr) return;
    var base = fr.dataset.src || '../3dmasterplan/?embed=1';
    // a maquete lê o #área só ao abrir: muda a query para recarregar no ponto pedido (o resto vem do cache)
    var src = area ? base + '&p=' + encodeURIComponent(area) + '#' + encodeURIComponent(area) : base;
    if (fr.getAttribute('src') !== src) fr.setAttribute('src', src);
  }
  if (fr) {
    near(fr, function () { if (!fr.getAttribute('src')) load3d(); }, '500px 0px');
    W.addEventListener('load', function () {   // carrega em ocioso também, como na home (não com economia de dados)
      var c = navigator.connection; if (c && c.saveData) return;
      setTimeout(function () { (W.requestIdleCallback || setTimeout)(function () { if (!fr.getAttribute('src')) load3d(); }); }, 3000);
    });
  }
  D.querySelectorAll('[data-area]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!fr || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      load3d(a.dataset.area);
      var f = D.querySelector('.mp3d__frame'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' });
      track('open_3d', { area: a.dataset.area, origem: 'guia' });
    });
  });

  /* ---------- idioma ------------------------------------------------------ */
  D.addEventListener('lp:lang', function () { D.querySelectorAll('.evlbl').forEach(function (l) { l.textContent = u(l.dataset.k); }); });
})();
