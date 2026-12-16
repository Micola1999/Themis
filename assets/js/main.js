/* Themis: menu, filtri della collezione e pagina borsa. Nessuna dipendenza. */
(function () {
  'use strict';

  var T = window.THEMIS || {};
  var BORSE = T.BORSE || [];
  var TIPI = T.TIPI || {};
  var COLORI = T.COLORI || {};
  var CONTATTI = T.CONTATTI || {};

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') node.textContent = attrs[k];
      else if (k === 'style') node.setAttribute('style', attrs[k]);
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function urlBorsa(b) { return 'borsa.html?b=' + encodeURIComponent(b.id); }

  /* ---------- Menu mobile ---------- */
  var tendinaBtn = document.querySelector('.nav__tendina-btn');
  if (tendinaBtn) {
    var chiudiTendina = function () { tendinaBtn.setAttribute('aria-expanded', 'false'); };
    tendinaBtn.addEventListener('click', function () {
      tendinaBtn.setAttribute('aria-expanded', String(tendinaBtn.getAttribute('aria-expanded') !== 'true'));
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.nav__tendina')) chiudiTendina(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') chiudiTendina(); });
    document.querySelectorAll('.nav__tendina-menu a').forEach(function (a) { a.addEventListener('click', chiudiTendina); });
  }

  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu-mobile');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var aperto = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!aperto));
      toggle.setAttribute('aria-label', aperto ? 'Apri menu' : 'Chiudi menu');
      menu.setAttribute('data-open', String(!aperto));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Apri menu');
        menu.setAttribute('data-open', 'false');
      }
    });
  }

  /* ---------- Contatti e anno ---------- */
  document.querySelectorAll('[data-email]').forEach(function (a) {
    if (CONTATTI.email) {
      a.href = 'mailto:' + CONTATTI.email;
      if (!a.textContent.trim()) a.textContent = CONTATTI.email;
    } else {
      a.hidden = true;
    }
  });
  document.querySelectorAll('[data-anno]').forEach(function (n) { n.textContent = new Date().getFullYear(); });

  /* ---------- Card ---------- */
  function card(b) {
    return el('a', { class: 'card', href: urlBorsa(b) }, [
      el('div', { class: 'card__foto' }, [
        el('img', { src: b.foto[0], alt: b.alt, loading: 'lazy', decoding: 'async', width: '480', height: '600' })
      ]),
      el('div', { class: 'card__riga' }, [
        el('span', { class: 'card__nome', text: b.nome }),
        el('span', { class: 'card__scopri', 'aria-hidden': 'true', text: 'Scopri' })
      ]),
      el('span', { class: 'card__info', text: TIPI[b.tipo] + ' · ' + COLORI[b.colore].nome })
    ]);
  }

  /* ---------- Collezione con filtri (home) ---------- */
  var griglia = document.getElementById('griglia-borse');
  if (griglia) {
    var params = new URLSearchParams(location.search);
    var borse = BORSE.filter(function (b) { return b.tipo !== 'costume'; });
    var costumi = BORSE.filter(function (b) { return b.tipo === 'costume'; });
    var stato = {
      tipo: TIPI[params.get('tipo')] && params.get('tipo') !== 'costume' ? params.get('tipo') : 'tutte',
      colore: COLORI[params.get('colore')] ? params.get('colore') : 'tutti'
    };
    var rigaTipi = document.getElementById('filtro-tipo');
    var conteggio = document.getElementById('conteggio');
    var vuoto = document.getElementById('nessun-risultato');
    var btnColore = document.getElementById('colore-bottone');
    var pannello = document.getElementById('colore-pannello');
    var togliColore = document.getElementById('colore-togli');

    // Costumi: vetrina a parte, senza filtri
    var grigliaCostumi = document.getElementById('griglia-costumi');
    if (grigliaCostumi) {
      grigliaCostumi.replaceChildren.apply(grigliaCostumi, costumi.map(card));
      var nCostumi = document.getElementById('conteggio-costumi');
      if (nCostumi) nCostumi.textContent = costumi.length === 1 ? '1 pezzo' : costumi.length + ' pezzi';
    }

    function linkTipo(valore, etichetta) {
      var b = el('button', { type: 'button', class: 'filtro', 'data-valore': valore, text: etichetta });
      b.addEventListener('click', function () { stato.tipo = valore; aggiorna(true); });
      return b;
    }
    rigaTipi.appendChild(linkTipo('tutte', 'Tutte'));
    Object.keys(TIPI).forEach(function (k) {
      if (borse.some(function (b) { return b.tipo === k; })) rigaTipi.appendChild(linkTipo(k, TIPI[k]));
    });

    function apri(si) { pannello.hidden = !si; btnColore.setAttribute('aria-expanded', String(si)); }
    btnColore.addEventListener('click', function () { apri(pannello.hidden); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.colore')) apri(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pannello.hidden) { apri(false); btnColore.focus(); } });
    togliColore.addEventListener('click', function () { stato.colore = 'tutti'; aggiorna(true); });

    function costruisciColori() {
      var base = borse.filter(function (b) { return stato.tipo === 'tutte' || b.tipo === stato.tipo; });
      if (stato.colore !== 'tutti' && !base.some(function (b) { return b.colore === stato.colore; })) stato.colore = 'tutti';
      pannello.replaceChildren();
      Object.keys(COLORI).forEach(function (k) {
        var n = base.filter(function (b) { return b.colore === k; }).length;
        if (!n) return;
        var o = el('button', { type: 'button', class: 'colore__opzione', 'data-valore': k, 'aria-pressed': String(stato.colore === k) }, [
          el('span', { class: 'pallino', 'aria-hidden': 'true', style: 'background:' + COLORI[k].campione }),
          el('span', { text: COLORI[k].nome }),
          el('span', { class: 'colore__n', text: String(n) })
        ]);
        o.addEventListener('click', function () { stato.colore = k; apri(false); aggiorna(true); });
        pannello.appendChild(o);
      });
    }

    // Riquadro "su misura": riempie le celle libere dell'ultima riga
    var invito = el('a', { class: 'invito-misura', href: 'su-misura.html' }, [
      el('span', { class: 'invito-misura__titolo', text: 'La immagini diversa?' }),
      el('span', { class: 'invito-misura__testo', text: 'La realizzo su misura, nei colori che ami.' }),
      el('span', { class: 'invito-misura__cta', text: 'Scrivimi' })
    ]);
    function sistemaInvito() {
      if (!invito.parentNode) return;
      var colonne = getComputedStyle(griglia).gridTemplateColumns.split(' ').length;
      var resto = (griglia.children.length - 1) % colonne;
      invito.hidden = resto === 0;
      invito.style.gridColumn = 'span ' + (colonne - resto || 1);
    }
    window.addEventListener('resize', sistemaInvito);

    function aggiorna(dalClick) {
      costruisciColori();
      rigaTipi.querySelectorAll('.filtro').forEach(function (c) {
        c.setAttribute('aria-pressed', String(stato.tipo === c.dataset.valore));
      });
      var scelto = stato.colore !== 'tutti';
      btnColore.querySelector('.colore__testo').textContent = scelto ? 'Colore: ' + COLORI[stato.colore].nome : 'Colore';
      btnColore.querySelector('.colore__pallino').style.background = scelto ? COLORI[stato.colore].campione : '';
      btnColore.classList.toggle('is-scelto', scelto);
      togliColore.hidden = !scelto;

      var visibili = borse.filter(function (b) {
        return (stato.tipo === 'tutte' || b.tipo === stato.tipo) && (!scelto || b.colore === stato.colore);
      });
      griglia.replaceChildren.apply(griglia, visibili.map(card));
      if (visibili.length) griglia.appendChild(invito);
      sistemaInvito();
      conteggio.textContent = visibili.length === 1 ? '1 pezzo' : visibili.length + ' pezzi';
      vuoto.hidden = visibili.length > 0;

      if (dalClick) {
        var q = new URLSearchParams();
        if (stato.tipo !== 'tutte') q.set('tipo', stato.tipo);
        if (scelto) q.set('colore', stato.colore);
        var qs = q.toString();
        history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + '#borse');
      }
    }

    document.getElementById('mostra-tutte').addEventListener('click', function () {
      stato.tipo = 'tutte'; stato.colore = 'tutti'; aggiorna(true);
    });
    aggiorna(false);

    // vecchi link (#collezione, ?categoria=costumi)
    if (location.hash === '#collezione' || params.get('categoria')) {
      var dest = document.getElementById(params.get('categoria') === 'costumi' || params.get('tipo') === 'costume' ? 'costumi' : 'borse');
      requestAnimationFrame(function () { dest.scrollIntoView(); });
    }
  }

  /* ---------- Pagina della singola borsa ---------- */
  var scheda = document.getElementById('scheda');
  if (scheda) {
    var id = new URLSearchParams(location.search).get('b');
    var borsa = BORSE.filter(function (b) { return b.id === id; })[0];

    if (!borsa) {
      document.getElementById('scheda-contenuto').hidden = true;
      document.getElementById('scheda-mancante').hidden = false;
      document.getElementById('briciola-nome').textContent = 'Borsa non trovata';
      BORSE.slice(0, 3).forEach(function (b) { document.getElementById('correlate').appendChild(card(b)); });
      return;
    }

    document.title = borsa.nome + ' · Themis, borse all’uncinetto fatte a mano';
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', borsa.descrizione.replace(/\s*\[.*?\]\s*/g, ' ').trim());

    var briciolaTipo = document.getElementById('briciola-tipo');
    briciolaTipo.textContent = TIPI[borsa.tipo];
    var eCostume = borsa.tipo === 'costume';
    var briciolaCat = document.getElementById('briciola-categoria');
    briciolaCat.textContent = eCostume ? 'Costumi' : 'Borse';
    briciolaCat.href = 'index.html#' + (eCostume ? 'costumi' : 'borse');
    briciolaTipo.parentNode.hidden = eCostume;
    briciolaTipo.href = 'index.html?tipo=' + borsa.tipo + '#borse';
    document.getElementById('briciola-nome').textContent = borsa.nome;

    document.getElementById('scheda-tipo').textContent = TIPI[borsa.tipo] + ' · Fatta a mano';
    document.getElementById('scheda-nome').textContent = borsa.nome;
    document.getElementById('scheda-descrizione').textContent = borsa.descrizione;

    var principale = document.getElementById('foto-principale');
    principale.src = borsa.foto[0];
    principale.alt = borsa.alt;

    var miniature = document.getElementById('miniature');
    if (borsa.foto.length > 1) {
      borsa.foto.forEach(function (src, i) {
        var btn = el('button', { type: 'button', 'aria-label': 'Foto ' + (i + 1), 'aria-current': String(i === 0) }, [
          el('img', { src: src, alt: '', loading: 'lazy' })
        ]);
        btn.addEventListener('click', function () {
          principale.src = src;
          miniature.querySelectorAll('button').forEach(function (m) { m.setAttribute('aria-current', 'false'); });
          btn.setAttribute('aria-current', 'true');
        });
        miniature.appendChild(el('li', {}, [btn]));
      });
    } else {
      miniature.hidden = true;
    }

    var tag = document.getElementById('scheda-tag');
    tag.appendChild(el('a', { class: 'tag', href: borsa.tipo === 'costume' ? 'index.html#costumi' : 'index.html?colore=' + borsa.colore + '#borse' }, [
      el('span', { class: 'pallino', 'aria-hidden': 'true', style: 'background:' + COLORI[borsa.colore].campione }),
      document.createTextNode(COLORI[borsa.colore].nome)
    ]));
    tag.appendChild(el('a', { class: 'tag', href: borsa.tipo === 'costume' ? 'index.html#costumi' : 'index.html?tipo=' + borsa.tipo + '#borse', text: TIPI[borsa.tipo] }));

    var etichette = { materiale: 'Materiale', misure: 'Misure', manico: 'Manico', taglia: 'Taglia', tempi: 'Tempi di realizzazione', cura: 'Cura' };
    var dl = document.getElementById('scheda-dettagli');
    Object.keys(etichette).forEach(function (k) {
      if (borsa.dettagli && borsa.dettagli[k]) {
        dl.appendChild(el('div', {}, [el('dt', { text: etichette[k] }), el('dd', { text: borsa.dettagli[k] })]));
      }
    });

    var altre = BORSE.filter(function (b) { return b.id !== borsa.id && (b.tipo === 'costume') === (borsa.tipo === 'costume'); });
    altre.sort(function (a, b) { return (b.tipo === borsa.tipo) - (a.tipo === borsa.tipo); });
    var correlate = document.getElementById('correlate');
    altre.slice(0, 3).forEach(function (b) { correlate.appendChild(card(b)); });
  }
})();
