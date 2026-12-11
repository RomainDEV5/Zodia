/* Nos bois — cartes d'essences + liens vers les pièces disponibles */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA;
  function card(w) {
    var n = Z.PRODUCTS.filter(function (p) { return p.wood === w.name; }).length;
    var wood = Z.pick(w, 'name');
    var link = n
      ? '<a class="link-arrow" href="boutique.html?wood=' + encodeURIComponent(w.name) + '">' + Z.t('woodSee', { name: wood, n: n }) + '</a>'
      : '<a class="link-arrow" href="sur-mesure.html">' + Z.t('woodCustom') + '</a>';
    return '<article class="wood-card"><div class="wood-card__swatch" style="--c1:' + w.colors[0] + ';--c2:' + w.colors[1] + '" aria-hidden="true"></div>' +
      '<div class="wood-card__body"><p class="wood-card__origin">' + Z.esc(Z.pick(w, 'origin')) + '</p><h3>' + Z.esc(wood) + '</h3>' +
      '<p>' + Z.esc(Z.pick(w, 'desc')) + '</p>' + link + '</div></article>';
  }
  var local = document.getElementById('woodsLocal'), exo = document.getElementById('woodsExotic');
  if (local) local.innerHTML = Z.WOODS.filter(function (w) { return !w.exotic; }).map(card).join('');
  if (exo) exo.innerHTML = Z.WOODS.filter(function (w) { return w.exotic; }).map(card).join('');
});
