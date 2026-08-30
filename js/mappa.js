// js/mappa.js — mappa Leaflet per programma. Adattato da islanda-2026/js/map-module.js.
// I pin sono raggruppati per giorno (colore) e numerati nell'ordine dell'itinerario.
// I tracciati a piedi arrivano da PERCORSI (data/percorsi.js); le tappe raggiunte
// in bus/metro restano pin senza linea (il testo della giornata lo spiega).

const GIORNI_MAP = {
  1: { label: 'Sabato 26', color: '#1f6f6f' },
  3: { label: 'Lunedì 28', color: '#c8102e' },
  4: { label: 'Martedì 29', color: '#6a4c93' },
};

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

const CopMap = (function () {
  let map = null;
  let layers = {};

  function pinIcon(color, n) {
    return L.divIcon({
      className: 'cop-pin',
      html: '<div style="background:' + color + ';width:24px;height:24px;border-radius:50% 50% 50% 0;'
        + 'transform:rotate(-45deg);border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4);'
        + 'display:flex;align-items:center;justify-content:center">'
        + '<span style="transform:rotate(45deg);color:#fff;font:700 12px/1 -apple-system,sans-serif">' + n + '</span></div>',
      iconSize: [24, 24], iconAnchor: [12, 24], popupAnchor: [0, -22],
    });
  }

  function popupHtml(t, giornoLabel, n) {
    let h = '<div class="map-popup">';
    if (t.foto) h += '<img src="' + t.foto + '" alt="" onerror="this.style.display=\'none\'">';
    h += '<div class="pt">' + n + '. ' + esc(t.nome) + '</div>';
    h += '<div class="pd">' + esc(giornoLabel) + ' &middot; ' + esc(t.zona) + '</div>';
    if (t.orari) h += '<div class="pd">🕒 ' + esc(t.orari) + '</div>';
    if (t.prezzo) h += '<div class="pd">🎟️ ' + esc(t.prezzo) + '</div>';
    h += '<div>';
    if (t.sito) h += '<a class="pl" href="' + t.sito + '" target="_blank" rel="noopener">Sito ufficiale ↗</a>';
    if (t.gmaps) h += '<a class="pl" href="' + t.gmaps + '" target="_blank" rel="noopener">Indicazioni ↗</a>';
    h += '</div></div>';
    return h;
  }

  function drawRoutes(prog) {
    const byProg = (typeof PERCORSI !== 'undefined') ? PERCORSI[prog.id] : null;
    if (!byProg) return;
    Object.keys(byProg).forEach(function (gStr) {
      const g = Number(gStr);
      const meta = GIORNI_MAP[g];
      if (!meta || !layers[g]) return;
      let seg = [];
      byProg[gStr].forEach(function (pt) {
        if (pt === null) {
          if (seg.length > 1) L.polyline(seg, { color: meta.color, weight: 4, opacity: .8 }).addTo(layers[g]);
          seg = [];
        } else {
          seg.push(pt);
        }
      });
      if (seg.length > 1) L.polyline(seg, { color: meta.color, weight: 4, opacity: .8 }).addTo(layers[g]);
    });
  }

  function renderLegend(el, giorni, hasTransit) {
    el.innerHTML = '';
    giorni.forEach(function (g) {
      const m = GIORNI_MAP[g];
      const item = document.createElement('div');
      item.className = 'map-legend-item';
      item.innerHTML = '<span class="map-legend-swatch" style="background:' + m.color + '"></span>' + m.label;
      item.addEventListener('click', function () {
        if (map.hasLayer(layers[g])) { map.removeLayer(layers[g]); item.classList.add('disabled'); }
        else { map.addLayer(layers[g]); item.classList.remove('disabled'); }
      });
      el.appendChild(item);
    });
    const note = document.createElement('div');
    note.className = 'note';
    note.textContent = 'Domenica 27: gita a Louisiana in treno (non in mappa). '
      + (hasTransit ? 'Le tappe senza linea si raggiungono in bus/metro.' : '');
    el.appendChild(note);
  }

  function init(containerId, legendId, prog) {
    if (map) { map.remove(); map = null; }
    layers = {};

    map = L.map(containerId, { preferCanvas: false }).setView([55.683, 12.58], 13);
    // Tile OpenStreetMap standard: nessuna chiave richiesta. Sito personale a
    // traffico bassissimo, uso conforme alla tile usage policy di OSM.
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    const stops = (prog.mappa || []).filter(function (x) { return TAPPE[x.s]; });
    const giorniPresenti = Array.from(new Set(stops.map(function (x) { return x.g; })))
      .filter(function (g) { return GIORNI_MAP[g]; })
      .sort(function (a, b) { return a - b; });
    giorniPresenti.forEach(function (g) { layers[g] = L.layerGroup().addTo(map); });

    // hotel
    const hm = L.marker(HOTEL.coord, {
      icon: L.divIcon({
        className: 'cop-hotel',
        html: '<div style="font-size:22px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))">🏨</div>',
        iconSize: [24, 24], iconAnchor: [12, 20], popupAnchor: [0, -18],
      }),
    }).bindPopup('<div class="map-popup"><div class="pt">' + esc(HOTEL.nome) + '</div><div class="pd">'
      + esc(HOTEL.indirizzo) + '</div></div>');
    hm.addTo(map);

    // conteggio per giorno per numerare i pin nell'ordine dell'itinerario
    const counter = {};
    const latlngs = [HOTEL.coord];
    stops.forEach(function (x) {
      const t = TAPPE[x.s];
      const meta = GIORNI_MAP[x.g];
      counter[x.g] = (counter[x.g] || 0) + 1;
      const n = counter[x.g];
      const mk = L.marker(t.coord, { icon: pinIcon(meta.color, n) });
      mk.bindPopup(popupHtml(t, meta.label, n));
      mk.addTo(layers[x.g]);
      latlngs.push(t.coord);
    });

    drawRoutes(prog);

    const bounds = L.latLngBounds(latlngs);
    if (bounds.isValid()) map.fitBounds(bounds, { padding: [40, 40] });

    const hasTransit = stops.some(function (x) {
      const byProg = (typeof PERCORSI !== 'undefined') ? PERCORSI[prog.id] : null;
      return !byProg || !byProg[String(x.g)];
    });
    const legendEl = document.getElementById(legendId);
    if (legendEl) renderLegend(legendEl, giorniPresenti, hasTransit);

    setTimeout(function () { if (map) map.invalidateSize(); }, 100);
  }

  return { init: init };
})();
