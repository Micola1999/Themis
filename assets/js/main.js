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

  // Chiave di una variante: l'etichetta (es. iniziali) oppure il colore
  function chiave(v) { return v.etichetta || v.colore; }
  function urlBorsa(b, scelta) {
    return 'borsa.html?b=' + encodeURIComponent(b.id) + (scelta ? '&v=' + encodeURIComponent(scelta) : '');
  }

  // Ogni creazione ha almeno una variante; la prima è la copertina
  BORSE.forEach(function (b) {
    if (!b.varianti) b.varianti = [{ colore: b.colore, foto: b.foto, alt: b.alt }];
    b.colore = b.varianti[0].colore;
  });
  function variante(b, k) {
    return b.varianti.filter(function (v) { return chiave(v) === k || v.colore === k; })[0];
  }
  function haColore(b, colore) { return b.varianti.some(function (v) { return v.colore === colore; }); }
  function pallino(colore) {
    return el('span', { class: 'pallino', 'aria-hidden': 'true', style: 'background:' + COLORI[colore].campione });
  }
  function modelli(n) { return n === 1 ? '1 modello' : n + ' modelli'; }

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
  function card(b, coloreScelto) {
    var v = variante(b, coloreScelto) || b.varianti[0];
    var info = el('span', { class: 'card__info' });
    if (b.tipo === 'juta') {
      // la juta è sempre dello stesso colore: non lo indichiamo
      info.textContent = TIPI[b.tipo];
    } else if (b.varianti.length > 1) {
      info.appendChild(document.createTextNode(TIPI[b.tipo] + ' · ' + b.varianti.length + ' colori'));
      info.appendChild(el('span', { class: 'card__colori', 'aria-hidden': 'true' },
        b.varianti.map(function (x) { return pallino(x.colore); })));
    } else {
      info.textContent = TIPI[b.tipo] + ' · ' + COLORI[v.colore].nome;
    }
    return el('a', { class: 'card', href: urlBorsa(b, v === b.varianti[0] ? '' : chiave(v)) }, [
      el('div', { class: 'card__foto' }, [
        el('img', { src: v.foto[0], alt: v.alt, loading: 'lazy', decoding: 'async', width: '480', height: '600' })
      ]),
      el('div', { class: 'card__riga' }, [
        el('span', { class: 'card__nome', text: b.nome }),
        el('span', { class: 'card__scopri', 'aria-hidden': 'true', text: 'Scopri' })
      ]),
      info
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
      grigliaCostumi.replaceChildren.apply(grigliaCostumi, costumi.map(function (b) { return card(b); }));
      var nCostumi = document.getElementById('conteggio-costumi');
      if (nCostumi) nCostumi.textContent = modelli(costumi.length);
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
      if (stato.colore !== 'tutti' && !base.some(function (b) { return haColore(b, stato.colore); })) stato.colore = 'tutti';
      pannello.replaceChildren();
      Object.keys(COLORI).forEach(function (k) {
        var n = base.filter(function (b) { return haColore(b, k); }).length;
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

    // Fascia "su misura" sotto la griglia delle borse
    var invito = el('a', { class: 'fascia-misura', href: 'https://www.instagram.com/themis.creations/', target: '_blank', rel: 'noopener' }, [
      el('span', { class: 'fascia-misura__testo', text: 'La immagini diversa? La realizzo su misura, nei colori che ami.' }),
      el('span', { class: 'fascia-misura__cta', text: 'Scrivimi' })
    ]);
    griglia.after(invito);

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
        return (stato.tipo === 'tutte' || b.tipo === stato.tipo) && (!scelto || haColore(b, stato.colore));
      });
      griglia.replaceChildren.apply(griglia, visibili.map(function (b) { return card(b, stato.colore); }));
      invito.hidden = !visibili.length;
      conteggio.textContent = modelli(visibili.length);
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
    var query = new URLSearchParams(location.search);
    var id = query.get('b');
    var coloreIniziale = query.get('v') || query.get('colore');
    var borsa = BORSE.filter(function (b) { return b.id === id; })[0];
    // vecchi indirizzi delle borse ora unite in un solo modello
    if (!borsa) {
      BORSE.forEach(function (b) {
        b.varianti.forEach(function (v) {
          if (v.vecchioId === id) { borsa = b; coloreIniziale = chiave(v); }
        });
      });
    }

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

    document.getElementById('scheda-tipo').textContent = TIPI[borsa.tipo];
    document.getElementById('scheda-nome').textContent = borsa.nome;
    document.getElementById('scheda-descrizione').textContent = borsa.descrizione;

    var principale = document.getElementById('foto-principale');
    var miniature = document.getElementById('miniature');
    var tag = document.getElementById('scheda-tag');
    var dl = document.getElementById('scheda-dettagli');
    var etichette = { materiale: 'Materiale', misure: 'Misure', manico: 'Manico', taglia: 'Taglia', tempi: 'Tempi di realizzazione', cura: 'Cura' };
    var eVariabile = borsa.varianti.length > 1;

    // Scelta del colore (solo se il modello esiste in più colori)
    var scelta = null;
    // versioni con etichetta (es. iniziali): si sfogliano con le frecce
    var aFrecce = eVariabile && !!borsa.varianti[0].etichetta;
    if (eVariabile && !aFrecce) {
      var nomeColore = el('strong', {});
      var bottoni = el('div', { class: 'colori__bottoni' }, borsa.varianti.map(function (v) {
        var nome = v.etichetta || COLORI[v.colore].nome;
        var btn = el('button', { type: 'button', class: 'colori__btn' + (v.etichetta ? ' colori__btn--testo' : ''), 'data-scelta': chiave(v), 'aria-label': nome, title: nome },
          [v.etichetta ? document.createTextNode(v.etichetta) : pallino(v.colore)]);
        btn.addEventListener('click', function () {
          mostra(v);
          history.replaceState(null, '', urlBorsa(borsa, chiave(v)));
        });
        return btn;
      }));
      scelta = el('div', { class: 'colori', role: 'group', 'aria-label': 'Scegli: ' + (borsa.scelta || 'Colore') }, [
        el('p', { class: 'colori__titolo' }, [document.createTextNode((borsa.scelta || 'Colore') + ': '), nomeColore]),
        bottoni
      ]);
      tag.parentNode.insertBefore(scelta, tag);
    }

    // Foto principale con frecce e pallini quando ce n'è più di una
    var vista = el('div', { class: 'galleria__vista' });
    principale.parentNode.insertBefore(vista, principale);
    vista.appendChild(principale);
    var foto = [], indice = 0;
    function freccia(classe, etichetta, passo) {
      var b = el('button', { type: 'button', class: 'freccia ' + classe, 'aria-label': etichetta });
      b.addEventListener('click', function () { vai(indice + passo); });
      vista.appendChild(b);
      return b;
    }
    var prima = freccia('freccia--sx', 'Foto precedente', -1);
    var dopo = freccia('freccia--dx', 'Foto successiva', 1);
    var punti = el('div', { class: 'galleria__punti', 'aria-hidden': 'true' });
    vista.appendChild(punti);
    function disegna() {
      var f = foto[indice];
      principale.src = f.src;
      principale.alt = f.alt;
      punti.querySelectorAll('span').forEach(function (p, i) { p.classList.toggle('attivo', i === indice); });
    }
    function vai(i) {
      indice = (i + foto.length) % foto.length;
      disegna();
      if (aFrecce) history.replaceState(null, '', urlBorsa(borsa, chiave(foto[indice].v)));
    }
    document.addEventListener('keydown', function (e) {
      if (foto.length < 2) return;
      if (e.key === 'ArrowLeft') vai(indice - 1);
      if (e.key === 'ArrowRight') vai(indice + 1);
    });
    var toccoX = null;
    vista.addEventListener('touchstart', function (e) { toccoX = e.touches[0].clientX; }, { passive: true });
    vista.addEventListener('touchend', function (e) {
      if (toccoX === null || foto.length < 2) return;
      var dx = e.changedTouches[0].clientX - toccoX;
      if (Math.abs(dx) > 40) vai(indice + (dx < 0 ? 1 : -1));
      toccoX = null;
    });

    function mostra(v) {
      if (aFrecce) {
        foto = borsa.varianti.map(function (x) { return { src: x.foto[0], alt: x.alt, v: x }; });
        indice = borsa.varianti.indexOf(v);
      } else {
        foto = v.foto.map(function (src) { return { src: src, alt: v.alt, v: v }; });
        indice = 0;
      }
      prima.hidden = dopo.hidden = punti.hidden = foto.length < 2;
      punti.replaceChildren.apply(punti, foto.map(function () { return el('span', {}); }));
      miniature.hidden = true;
      disegna();

      if (scelta) {
        scelta.querySelector('strong').textContent = v.etichetta || COLORI[v.colore].nome;
        scelta.querySelectorAll('.colori__btn').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b.dataset.scelta === chiave(v)));
        });
      }

      var eCost = borsa.tipo === 'costume';
      tag.replaceChildren();
      if (borsa.tipo !== 'juta' && !eVariabile) {
        tag.appendChild(el('a', { class: 'tag', href: eCost ? 'index.html#costumi' : 'index.html?colore=' + v.colore + '#borse' }, [
          pallino(v.colore),
          document.createTextNode(COLORI[v.colore].nome)
        ]));
      }
      tag.appendChild(el('a', { class: 'tag', href: eCost ? 'index.html#costumi' : 'index.html?tipo=' + borsa.tipo + '#borse', text: TIPI[borsa.tipo] }));

      dl.replaceChildren();
      Object.keys(etichette).forEach(function (k) {
        var valore = (k === 'manico' && v.manico) || (borsa.dettagli && borsa.dettagli[k]);
        if (valore) dl.appendChild(el('div', {}, [el('dt', { text: etichette[k] }), el('dd', { text: valore })]));
      });
    }

    mostra(variante(borsa, coloreIniziale) || borsa.varianti[0]);

    var altre = BORSE.filter(function (b) { return b.id !== borsa.id && (b.tipo === 'costume') === (borsa.tipo === 'costume'); });
    altre.sort(function (a, b) { return (b.tipo === borsa.tipo) - (a.tipo === borsa.tipo); });
    var correlate = document.getElementById('correlate');
    altre.slice(0, 3).forEach(function (b) { correlate.appendChild(card(b)); });
  }
})();

// Chi sono: la storia di Atena si sfoglia di lato
(function () {
  var pista = document.querySelector('.scorri');
  var bottone = document.querySelector('[data-scorri]');
  if (!pista || !bottone) return;
  var pagine = pista.children;
  var attuale = 0;
  function aggiorna() {
    attuale = Math.round(pista.scrollLeft / pista.clientWidth) || 0;
    bottone.textContent = attuale ? '← Caterina' : 'Atena, la prima borsa →';
    // Su telefono l'altezza segue la pagina visibile
    pista.style.height = window.innerWidth < 900 ? pagine[attuale].offsetHeight + 'px' : '';
  }
  bottone.addEventListener('click', function () {
    pista.scrollTo({ left: attuale ? 0 : pista.clientWidth, behavior: 'smooth' });
  });
  pista.addEventListener('scroll', aggiorna, { passive: true });
  window.addEventListener('resize', aggiorna);
  window.addEventListener('load', aggiorna);
  aggiorna();
})();
