/* Accueil — produits à la une + avis clients */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA;
  var host = document.getElementById('featured');
  if (host) host.innerHTML = Z.PRODUCTS.filter(function (p) { return p.featured && p.status !== 'vendu'; }).slice(0, 4).map(Z.productCard).join('');

  function stars(a) {
    if (!a.rating) return '';
    return '<span class="stars" role="img" aria-label="' + Z.t('starsOf', { n: a.rating }) + '">' + '★'.repeat(a.rating) + '<span class="stars__off">' + '★'.repeat(5 - a.rating) + '</span></span> ';
  }
  var box = document.getElementById('avis');
  if (box && Z.AVIS && Z.AVIS.length) {
    if (Z.AVIS.length === 1) {
      var a = Z.AVIS[0];
      box.className = 'quote';
      box.innerHTML = '<blockquote>« ' + Z.esc(Z.pick(a, 'text')) + ' »</blockquote><figcaption>' + stars(a) + Z.esc(a.author) + '</figcaption>';
    } else {
      box.className = 'reviews';
      box.innerHTML = Z.AVIS.map(function (a) {
        return '<figure class="review"><blockquote>« ' + Z.esc(Z.pick(a, 'text')) + ' »</blockquote><figcaption>' + stars(a) + Z.esc(a.author) + '</figcaption></figure>';
      }).join('');
    }
  } else if (box) { box.closest('section').hidden = true; }
});

/* Prochain rendez-vous (bandeau d'accueil, affiché seulement s'il y en a un) */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA, band = document.getElementById('nextEvent'); if (!band) return;
  var today = Z.todayISO();
  var n = (Z.EVENEMENTS || []).filter(function (e) { return (e.to || e.from) >= today; }).sort(function (a, b) { return a.from < b.from ? -1 : 1; })[0];
  if (!n) { band.hidden = true; return; }
  document.getElementById('nextEventText').innerHTML = '<strong>' + Z.esc(Z.pick(n, 'title')) + '</strong> · ' + Z.esc(Z.fmtDate(n.from)) + (n.place ? ' · ' + Z.esc(Z.pick(n, 'place')) : '');
  band.hidden = false;
});
