/* Laisser un avis — la liste des pièces vient de js/data.js */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA, sel = document.getElementById('piece'); if (!sel) return;
  sel.innerHTML = Z.PRODUCTS.filter(function (p) { return p.status !== 'bientot'; }).map(function (p) { var n = Z.pick(p, 'name'); return '<option value="' + Z.esc(n) + '">' + Z.esc(n) + '</option>'; }).join('') +
    '<option>' + (Z.lang === 'en' ? 'Another piece / the workshop in general' : 'Une autre pièce / l’atelier en général') + '</option>';
  var q = new URLSearchParams(location.search).get('piece'); if (q) sel.value = q;
});
