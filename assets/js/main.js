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
    var stato = {
      tipo: TIPI[params.get('tipo')] ? params.get('tipo') : 'tutte',
      colore: COLORI[params.get('colore')] ? params.get('colore') : 'tutti'
    };
    var rigaTipi = document.getElementById('filtro-tipo');
    var rigaColori = document.getElementById('filtro-colore');
    var conteggio = document.getElementById('conteggio');
    var vuoto = document.getElementById('nessun-risultato');

    var usati = function (campo) { return BORSE.map(function (b) { return b[campo]; }); };
    var tipiUsati = usati('tipo');
    var coloriUsati = usati('colore');

    function chip(gruppo, valore, etichetta, campione) {
      var b = el('button', { type: 'button', class: 'chip' + (campione ? ' chip--colore' : ''), 'data-gruppo': gruppo, 'data-valore': valore }, [
        campione ? el('span', { class: 'pallino', 'aria-hidden': 'true', style: 'background:' + campione }) : null,
        document.createTextNode(etichetta)
      ]);
      b.addEventListener('click', function () { stato[gruppo] = valore; aggiorna(true); });
      return b;
    }

    rigaTipi.appendChild(chip('tipo', 'tutte', 'Tutte'));
    Object.keys(TIPI).forEach(function (k) { if (tipiUsati.indexOf(k) > -1) rigaTipi.appendChild(chip('tipo', k, TIPI[k])); });
    rigaColori.appendChild(chip('colore', 'tutti', 'Tutti', 'linear-gradient(135deg, #F7F2EC 50%, #EFD5CE 50%)'));
    Object.keys(COLORI).forEach(function (k) { if (coloriUsati.indexOf(k) > -1) rigaColori.appendChild(chip('colore', k, COLORI[k].nome, COLORI[k].campione)); });

    function aggiorna(dalClick) {
      document.querySelectorAll('.chip[data-gruppo]').forEach(function (c) {
        c.setAttribute('aria-pressed', String(stato[c.dataset.gruppo] === c.dataset.valore));
      });
      var visibili = BORSE.filter(function (b) {
        return (stato.tipo === 'tutte' || b.tipo === stato.tipo) && (stato.colore === 'tutti' || b.colore === stato.colore);
      });
      griglia.replaceChildren.apply(griglia, visibili.map(card));
      conteggio.textContent = visibili.length === 1 ? '1 creazione' : visibili.length + ' creazioni';
      vuoto.hidden = visibili.length > 0;

      if (dalClick) {
        var q = new URLSearchParams();
        if (stato.tipo !== 'tutte') q.set('tipo', stato.tipo);
        if (stato.colore !== 'tutti') q.set('colore', stato.colore);
        var qs = q.toString();
        history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + '#collezione');
      }
    }

    document.getElementById('mostra-tutte').addEventListener('click', function () {
      stato.tipo = 'tutte'; stato.colore = 'tutti'; aggiorna(true);
    });
    aggiorna(false);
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
    briciolaTipo.href = 'index.html?tipo=' + borsa.tipo + '#collezione';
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
    tag.appendChild(el('a', { class: 'tag', href: 'index.html?colore=' + borsa.colore + '#collezione' }, [
      el('span', { class: 'pallino', 'aria-hidden': 'true', style: 'background:' + COLORI[borsa.colore].campione }),
      document.createTextNode(COLORI[borsa.colore].nome)
    ]));
    tag.appendChild(el('a', { class: 'tag', href: 'index.html?tipo=' + borsa.tipo + '#collezione', text: TIPI[borsa.tipo] }));

    var etichette = { materiale: 'Materiale', misure: 'Misure', manico: 'Manico', taglia: 'Taglia', tempi: 'Tempi di realizzazione', cura: 'Cura' };
    var dl = document.getElementById('scheda-dettagli');
    Object.keys(etichette).forEach(function (k) {
      if (borsa.dettagli && borsa.dettagli[k]) {
        dl.appendChild(el('div', {}, [el('dt', { text: etichette[k] }), el('dd', { text: borsa.dettagli[k] })]));
      }
    });

    var altre = BORSE.filter(function (b) { return b.id !== borsa.id; });
    altre.sort(function (a, b) { return (b.tipo === borsa.tipo) - (a.tipo === borsa.tipo); });
    var correlate = document.getElementById('correlate');
    altre.slice(0, 3).forEach(function (b) { correlate.appendChild(card(b)); });
  }
})();
