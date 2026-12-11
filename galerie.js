/* Galerie — grille de photos + visionneuse plein écran (clavier et tactile) */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA;
  var grid = document.getElementById('galleryGrid');
  if (!grid) return;
  var items = Z.GALERIE || [];
  grid.innerHTML = items.map(function (g, i) {
    return '<li><button type="button" class="gallery__item" data-i="' + i + '" aria-label="' + Z.esc(Z.pick(g, 'alt')) + '">' +
      '<img src="' + Z.asset(g.src) + '" alt="" loading="lazy" width="800" height="800">' +
      (g.video ? '<span class="gallery__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>' : '') + '</button></li>';
  }).join('');

  var box = document.getElementById('lightbox');
  var img = document.getElementById('lbImg'), cap = document.getElementById('lbCap');
  var cur = 0, opener = null;

  function show(i) {
    cur = (i + items.length) % items.length;
    var g = items[cur];
    var vid = document.getElementById('lbVideo');
    if (vid) { vid.pause(); vid.hidden = !g.video; if (g.video) { vid.src = Z.asset(g.video); vid.poster = Z.asset(g.src); } else { vid.removeAttribute('src'); } }
    img.hidden = !!g.video;
    img.src = Z.asset(g.src); img.alt = Z.pick(g, 'alt');
    cap.textContent = Z.t('photo', { n: cur + 1, total: items.length }) + ' — ' + Z.pick(g, 'alt');
  }
  function open(i, from) {
    opener = from; show(i); box.hidden = false; document.body.classList.add('lb-open');
    document.getElementById('lbClose').focus();
  }
  function close() { var v = document.getElementById('lbVideo'); if (v) v.pause(); box.hidden = true; document.body.classList.remove('lb-open'); if (opener) opener.focus(); }

  grid.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) open(+b.dataset.i, b); });
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', function () { show(cur - 1); });
  document.getElementById('lbNext').addEventListener('click', function () { show(cur + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
  });
  var x0 = null;   // balayage tactile
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  });
});
