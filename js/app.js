// js/app.js — routing hash-based e rendering delle sezioni.
// Rotte: #/  #/programmi  #/programma/<A|B|C>  #/mappa[/<A|B|C>]  #/cene  #/info  #/crediti
// Nessun fetch: tutti i dati sono in data/*.js caricati da index.html.

function escHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function bg(url) { return url ? ' style="background-image:url(\'' + url + '\')"' : ''; }
function progById(id) { return PROGRAMMI.find(function (p) { return p.id === id; }); }
function dayColor(g) { return (typeof GIORNI_MAP !== 'undefined' && GIORNI_MAP[g] && GIORNI_MAP[g].color) || '#8b8578'; }

// ---- preferito (localStorage, per-browser) ----
function favGet() {
  try { return localStorage.getItem('cph_preferito') || ''; } catch (e) { return ''; }
}
function favSet(id) {
  try {
    if (favGet() === id) localStorage.removeItem('cph_preferito');
    else localStorage.setItem('cph_preferito', id);
  } catch (e) { /* private mode: ignora */ }
}

// ---- componenti riusabili ----
function progCard(p) {
  let h = '<a class="prog-card" href="#/programma/' + p.id + '">';
  h += '<img class="prog-card-img" src="img/' + p.hero + '.jpg" alt="" onerror="this.style.visibility=\'hidden\'">';
  h += '<div class="prog-card-body">';
  if (p.consigliato) h += '<span class="badge-consigliato">Consigliato</span>';
  h += '<div class="kicker">' + escHtml(p.sottotitolo) + '</div>';
  h += '<h2>' + escHtml(p.nome) + '</h2>';
  h += '<p class="tagline">' + escHtml(p.tagline) + '</p>';
  h += '<div class="chip-row"><span class="chip">' + escHtml(p.meta.ritmo) + '</span>';
  h += '<span class="chip">' + escHtml(p.meta.anima) + '</span></div>';
  h += '</div></a>';
  return h;
}

function vincoliBlock() {
  let h = '<div class="vincoli"><h3>La finestra e i vincoli</h3>';
  VINCOLI.forEach(function (v) {
    h += '<div class="vincolo"><span class="vg">' + escHtml(v.g) + '</span>';
    h += '<div>' + escHtml(v.t) + '</div>';
    h += '<div class="vt">' + escHtml(v.libero) + '</div></div>';
  });
  h += '</div>';
  return h;
}

function tappaCard(slug) {
  const t = TAPPE[slug];
  if (!t) return '';
  let h = '<div class="tappa-card">';
  h += '<img src="' + t.foto + '" alt="' + escHtml(t.nome) + '" loading="lazy"'
    + ' data-lightbox data-full="' + t.foto + '" data-caption="' + escHtml(t.nome) + '"'
    + ' onerror="this.style.display=\'none\'">';
  h += '<div class="tappa-card-body">';
  h += '<div class="zona">' + escHtml(t.zona) + '</div>';
  h += '<h3>' + escHtml(t.nome) + '</h3>';
  h += '<div class="nota">' + escHtml(t.nota) + '</div>';
  h += '<dl class="tappa-facts">';
  if (t.aPiedi) h += '<dt>Dall’hotel</dt><dd>' + escHtml(t.aPiedi) + '</dd>';
  if (t.orari) h += '<dt>Orari</dt><dd>' + escHtml(t.orari) + '</dd>';
  if (t.prezzo) h += '<dt>Prezzo</dt><dd>' + escHtml(t.prezzo) + '</dd>';
  if (t.durata) h += '<dt>Tempo</dt><dd>' + escHtml(t.durata) + '</dd>';
  h += '</dl>';
  h += '<div class="tappa-links">';
  if (t.sito) h += '<a href="' + t.sito + '" target="_blank" rel="noopener">Sito ufficiale ↗</a>';
  if (t.gmaps) h += '<a href="' + t.gmaps + '" target="_blank" rel="noopener">Indicazioni a piedi ↗</a>';
  h += '</div></div></div>';
  return h;
}

// ---- Home ----
function renderHome() {
  let h = '<div class="hero"' + bg('img/home.jpg') + '>';
  h += '<div class="hero-inner"><h1>Tre programmi per Copenaghen</h1>';
  h += '<div class="subtitle">26–29 settembre 2026 · il nostro viaggio di nozze</div></div></div>';

  h += '<div class="home-intro"><p>Ci sposiamo il 25 e il giorno dopo partiamo. A Copenaghen abbiamo '
    + 'due mezze giornate e due giornate piene: poco tempo e diversi incastri obbligati '
    + '(Louisiana apre solo certi giorni, Tivoli è chiuso, molti musei chiudono il lunedì). '
    + 'Qui ci sono <b>tre modi diversi</b> di usare quei giorni. Leggeteli, segnate il preferito, '
    + 'e scegliamo insieme.</p></div>';

  h += '<div class="home-facts">';
  h += '<span class="fact"><b>Arrivo</b> sab 26, ~11:10</span>';
  h += '<span class="fact"><b>Ripartenza</b> mar 29, 19:40</span>';
  h += '<span class="fact"><b>Hotel</b> Babette Guldsmeden, Bredgade 78</span>';
  h += '<span class="fact"><b>3 notti</b>, colazione inclusa</span>';
  h += '</div>';

  PROGRAMMI.forEach(function (p) { h += progCard(p); });

  h += vincoliBlock();

  h += '<a class="prog-map-cta" href="#/programmi">Confronta i tre programmi →</a>';
  h += '<div class="footer-note">Le foto vengono da Wikimedia Commons con licenza libera — '
    + '<a href="#/crediti">crediti</a>. Prezzi e orari raccolti ad agosto 2026: verificare prima di partire.</div>';
  return h;
}

// ---- Programmi (confronto) ----
function renderProgrammi() {
  let h = '<h1>I tre programmi</h1>';
  h += '<p class="section-lead">Tutti e tre includono i sei luoghi che ha scelto Ilenia — Nyhavn, '
    + 'Opera, Rundetårn, CopenHill, Torvehallerne, Louisiana — e una cena importante. '
    + 'Cambiano il ritmo, i quartieri e cosa si privilegia.</p>';

  h += '<div class="confronto-wrap"><table class="confronto"><thead><tr><th></th>';
  h += '<th>A · Il meglio con calma</th><th>B · Architettura &amp; Design</th><th>C · Arte, storia &amp; sapori</th>';
  h += '</tr></thead><tbody>';
  CONFRONTO.righe.forEach(function (r) {
    h += '<tr><th>' + escHtml(r.k) + '</th>';
    h += '<td class="rec">' + escHtml(r.A) + '</td>';
    h += '<td>' + escHtml(r.B) + '</td>';
    h += '<td>' + escHtml(r.C) + '</td></tr>';
  });
  h += '</tbody></table></div>';

  h += '<div class="raccomandazione">' + escHtml(CONFRONTO.raccomandazione) + '</div>';

  h += '<h2 style="margin-top:26px">Apri un programma</h2>';
  PROGRAMMI.forEach(function (p) { h += progCard(p); });
  return h;
}

// ---- Programma (dettaglio) ----
function renderProgramma(id) {
  const p = progById(id);
  if (!p) return render404();
  const fav = favGet() === id;

  let h = '<a class="back-link" href="#/programmi">← Tutti i programmi</a>';
  h += '<div class="hero"' + bg('img/' + p.hero + '.jpg') + '>';
  h += '<div class="hero-inner"><h1>' + escHtml(p.nome) + '</h1>';
  h += '<div class="subtitle">' + escHtml(p.sottotitolo) + '</div></div></div>';

  h += '<p>' + escHtml(p.tagline) + '</p>';

  h += '<div class="prog-meta">';
  h += '<div><b>Ritmo:</b> ' + escHtml(p.meta.ritmo) + '</div>';
  h += '<div><b>Tempo all’aperto:</b> ' + escHtml(p.meta.meteo) + '</div>';
  h += '<div><b>A chi si adatta:</b> ' + escHtml(p.meta.perChi) + '</div>';
  h += '</div>';

  h += '<button class="fav-btn' + (fav ? ' on' : '') + '" data-fav="' + id + '">'
    + (fav ? '❤️ Il tuo preferito' : '🤍 Segna come preferito') + '</button>';
  h += '<div class="fav-note">Si salva solo su questo telefono. Fai scegliere anche a '
    + (favGet() ? 'chi non l’ha ancora fatto' : 'Ilenia sul suo') + ' e confrontate.</div>';

  h += '<a class="prog-map-cta" href="#/mappa/' + id + '">🗺️ Vedi la mappa dei percorsi</a>';

  p.giorni.forEach(function (g) {
    const col = dayColor(g.n);
    h += '<div class="day">';
    h += '<div class="day-head"><span class="day-tag" style="background:' + col + '">Giorno ' + g.n + '</span>';
    h += '<span class="day-date">' + escHtml(g.data) + '</span></div>';
    h += '<h2>' + escHtml(g.titolo) + '</h2>';
    h += '<div class="day-sintesi">' + escHtml(g.sintesi) + '</div>';
    if (g.treno) h += '<div class="gita-note">🚆 <b>Gita.</b> ' + escHtml(g.treno) + '</div>';
    h += '<ul class="voci">';
    g.voci.forEach(function (v) {
      h += '<li class="voce"><div class="voce-ora">' + escHtml(v.ora || '') + '</div>';
      h += '<div class="voce-body">';
      const t = v.tappa && TAPPE[v.tappa];
      if (t) {
        h += '<div class="voce-titolo"><span class="lb-link" data-lightbox data-full="' + t.foto
          + '" data-caption="' + escHtml(t.nome) + '">' + escHtml(v.titolo) + '</span></div>';
      } else {
        h += '<div class="voce-titolo">' + escHtml(v.titolo) + '</div>';
      }
      if (v.testo) h += '<div class="voce-testo">' + escHtml(v.testo) + '</div>';
      if (v.spostamento) h += '<span class="voce-sposta">🚶 ' + escHtml(v.spostamento) + '</span>';
      if (t) {
        h += '<div>';
        if (t.sito) h += '<a class="voce-tappa-link" href="' + t.sito + '" target="_blank" rel="noopener">Sito ↗</a> ';
        if (t.gmaps) h += '<a class="voce-tappa-link" href="' + t.gmaps + '" target="_blank" rel="noopener">Indicazioni ↗</a>';
        h += '</div>';
      }
      h += '</div></li>';
    });
    h += '</ul></div>';
  });

  h += '<a class="prog-map-cta" href="#/mappa/' + id + '">🗺️ Vedi la mappa dei percorsi</a>';
  h += '<div class="footer-note">Orari e prezzi: verificare sui siti ufficiali prima di partire. '
    + 'Dettaglio dei luoghi nella sezione <a href="#/info">Info</a>.</div>';
  return h;
}

// ---- Mappa ----
function renderMappa(id) {
  const valid = id && progById(id) ? id : (favGet() && progById(favGet()) ? favGet() : 'A');
  let h = '<div class="map-switch">';
  PROGRAMMI.forEach(function (p) {
    h += '<a href="#/mappa/' + p.id + '" class="' + (p.id === valid ? 'active' : '') + '">'
      + p.id + ' · ' + escHtml(p.nome) + '</a>';
  });
  h += '</div>';
  h += '<div class="map-container"><div id="leafletMap"></div><div class="map-legend" id="mapLegend"></div></div>';
  return { html: h, prog: progById(valid) };
}

// ---- Cene ----
function renderCene() {
  let h = '<h1>Cene</h1>';
  h += '<h2>La cena di luna di miele</h2>';
  h += '<p class="section-lead">' + escHtml(CENE.introLuna) + '</p>';
  CENE.luna.forEach(function (c) {
    h += '<div class="cena-card">';
    h += '<div class="livello">' + escHtml(c.livello) + '</div>';
    h += '<h3>' + escHtml(c.nome) + '</h3>';
    h += '<div class="stelle">' + escHtml(c.stelle) + '</div>';
    h += '<div class="prezzo"><b>Prezzo:</b> ' + escHtml(c.prezzo) + '</div>';
    h += '<div class="quando"><b>Quando:</b> ' + escHtml(c.quando) + '</div>';
    h += '<div class="testo">' + escHtml(c.testo) + '</div>';
    h += '<div class="tappa-links"><a href="' + c.link + '" target="_blank" rel="noopener">Prenota ↗</a>';
    if (c.link2) h += '<a href="' + c.link2 + '" target="_blank" rel="noopener">Alternativa ↗</a>';
    h += '</div></div>';
  });
  h += '<div class="raccomandazione">' + escHtml(CENE.consiglioLuna) + '</div>';

  h += '<h2 style="margin-top:26px">Alternative per le altre sere</h2>';
  h += '<table class="alt-table"><tbody>';
  CENE.alternative.forEach(function (a) {
    h += '<tr><td><a href="' + a.link + '" target="_blank" rel="noopener">' + escHtml(a.nome) + '</a></td>'
      + '<td>' + escHtml(a.cosa) + '. <em>' + escHtml(a.dove) + '.</em> ' + escHtml(a.nota) + '</td></tr>';
  });
  h += '</tbody></table>';

  h += '<h2 style="margin-top:26px">Da prenotare</h2>';
  CENE.checklist.forEach(function (grp) {
    h += '<div class="check-group"><h3>' + escHtml(grp.quando) + '</h3><ul>';
    grp.voci.forEach(function (v) { h += '<li>' + escHtml(v) + '</li>'; });
    h += '</ul></div>';
  });
  return h;
}

// ---- Info ----
function renderInfo() {
  let h = '<h1>Informazioni pratiche</h1>';
  h += '<p class="section-lead">' + escHtml(PRATICA.intro) + '</p>';
  PRATICA.sezioni.forEach(function (s) {
    h += '<div class="info-sec"><h3>' + s.icona + ' ' + escHtml(s.titolo) + '</h3><ul>';
    s.punti.forEach(function (p) { h += '<li>' + escHtml(p) + '</li>'; });
    h += '</ul></div>';
  });

  h += '<h2 style="margin-top:26px">I sei luoghi di Ilenia</h2>';
  PRATICA.luoghiFissi.forEach(function (slug) { h += tappaCard(slug); });

  h += '<h2 style="margin-top:22px">Fonti</h2><ul>';
  PRATICA.fonti.forEach(function (f) {
    h += '<li><a href="' + f.u + '" target="_blank" rel="noopener">' + escHtml(f.t) + ' ↗</a></li>';
  });
  h += '</ul>';
  h += '<div class="footer-note"><a href="#/crediti">Crediti fotografici</a> · '
    + 'I dati di prenotazione (voli, hotel, transfer) restano nel dossier privato, non su questo sito.</div>';
  return h;
}

// ---- Crediti ----
function renderCrediti() {
  let h = '<a class="back-link" href="#/info">← Info</a><h1>Crediti fotografici</h1>';
  h += '<p>Tutte le foto vengono da <a href="https://commons.wikimedia.org" target="_blank" rel="noopener">Wikimedia Commons</a> '
    + 'con licenza libera (CC0, pubblico dominio, CC BY o CC BY-SA).</p>';
  h += '<ul class="crediti-list">';
  (typeof CREDITI !== 'undefined' ? CREDITI : []).forEach(function (c) {
    h += '<li><b>' + escHtml(c.slug) + '</b> — ' + escHtml(c.autore) + ', ' + escHtml(c.licenza);
    if (c.fonte) h += ' · <a href="' + c.fonte + '" target="_blank" rel="noopener">fonte ↗</a>';
    h += '</li>';
  });
  h += '</ul>';
  h += '<p style="font-size:.8rem;color:var(--ink-faint)">Mappa: © OpenStreetMap, © CARTO. '
    + 'Routing pedonale: Valhalla (OpenStreetMap). Itinerari e testi: elaborazione personale, agosto 2026.</p>';
  return h;
}

function render404() { return '<h1>Pagina non trovata</h1><a href="#/">Torna alla home</a>'; }

// ---- router ----
function parseHash() {
  const parts = (location.hash || '#/').replace(/^#/, '').split('/').filter(Boolean);
  return { name: parts[0] || '', param: parts[1] };
}
function updateActiveTab(name) {
  const route = name === '' ? '/' : '/' + name;
  document.querySelectorAll('.tab-link').forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('data-route') === route);
  });
}

function wireLightbox(root) {
  root.querySelectorAll('[data-lightbox]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      Gallery.open([{ full: el.getAttribute('data-full'), caption: el.getAttribute('data-caption') }], 0);
    });
  });
}

function render() {
  const view = document.getElementById('view');
  const r = parseHash();
  let html = '';
  let wide = false;
  let mapProg = null;

  switch (r.name) {
    case '': html = renderHome(); break;
    case 'programmi': html = renderProgrammi(); break;
    case 'programma': html = renderProgramma((r.param || '').toUpperCase()); break;
    case 'mappa': {
      const m = renderMappa((r.param || '').toUpperCase());
      html = m.html; wide = true; mapProg = m.prog;
      break;
    }
    case 'cene': html = renderCene(); break;
    case 'info': html = renderInfo(); break;
    case 'crediti': html = renderCrediti(); break;
    default: html = render404();
  }

  view.className = 'view' + (wide ? ' view-wide' : '');
  view.innerHTML = html;
  updateActiveTab(r.name);
  window.scrollTo(0, 0);

  wireLightbox(view);

  view.querySelectorAll('[data-fav]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      favSet(btn.getAttribute('data-fav'));
      render();
    });
  });

  if (r.name === 'mappa' && mapProg) {
    setTimeout(function () { CopMap.init('leafletMap', 'mapLegend', mapProg); }, 0);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  window.addEventListener('hashchange', render);
  render();
});
