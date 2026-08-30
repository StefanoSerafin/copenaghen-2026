// js/gallery.js — lightbox foto, nessuna libreria esterna.
// API: Gallery.open([{ full, caption }], startIndex)

const Gallery = (function () {
  let els = {};
  let list = [];
  let index = 0;
  let tsx = null, tsy = null;

  function render() {
    const item = list[index];
    if (!item) return;
    els.content.innerHTML = '';
    const img = document.createElement('img');
    img.src = item.full;
    img.alt = item.caption || '';
    els.content.appendChild(img);
    if (item.caption) {
      const cap = document.createElement('div');
      cap.className = 'lightbox-caption';
      cap.textContent = item.caption;
      els.content.appendChild(cap);
    }
    const multi = list.length > 1;
    els.counter.textContent = multi ? (index + 1) + ' / ' + list.length : '';
    els.counter.hidden = !multi;
    els.prev.hidden = !multi;
    els.next.hidden = !multi;
  }

  function open(mediaList, startIndex) {
    if (!mediaList || !mediaList.length) return;
    list = mediaList;
    index = Math.min(Math.max(startIndex || 0, 0), list.length - 1);
    els.root.hidden = false;
    render();
  }
  function close() { els.root.hidden = true; els.content.innerHTML = ''; }
  function go(d) { index = (index + d + list.length) % list.length; render(); }

  function onStart(e) {
    if (!e.touches || e.touches.length !== 1) return;
    tsx = e.touches[0].clientX; tsy = e.touches[0].clientY;
  }
  function onEnd(e) {
    if (tsx === null) return;
    const t = (e.changedTouches && e.changedTouches[0]) || null;
    if (!t) { tsx = null; return; }
    const dx = t.clientX - tsx, dy = t.clientY - tsy;
    tsx = tsy = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) go(1); else go(-1);
  }

  document.addEventListener('DOMContentLoaded', function () {
    els.root = document.getElementById('lightbox');
    els.content = document.getElementById('lightboxContent');
    els.close = document.getElementById('lightboxClose');
    els.prev = document.getElementById('lightboxPrev');
    els.next = document.getElementById('lightboxNext');
    els.counter = document.getElementById('lightboxCounter');
    els.close.addEventListener('click', close);
    els.prev.addEventListener('click', function () { go(-1); });
    els.next.addEventListener('click', function () { go(1); });
    els.root.addEventListener('click', function (e) { if (e.target === els.root) close(); });
    els.content.addEventListener('touchstart', onStart, { passive: true });
    els.content.addEventListener('touchend', onEnd, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (els.root.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    });
  });

  return { open: open, close: close };
})();
