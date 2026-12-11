/* Recherche — par nom, catégorie ou essence de bois */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA;
  var form = document.getElementById('searchForm');
  if (!form) return;
  var input = document.getElementById('searchInput');
  var results = document.getElementById('searchResults');
  var grid = document.getElementById('searchGrid');
  var title = document.getElementById('searchTitle');
  var empty = document.getElementById('searchEmpty');
  var suggest = document.getElementById('searchSuggest');

  function run(q) {
    q = Z.normalize(q.trim());
    if (!q) { results.hidden = true; suggest.hidden = false; return; }
    var words = q.split(/\s+/);
    var list = Z.PRODUCTS.filter(function (p) {
      var hay = Z.normalize([p.name, p.nameEn, p.wood, p.woodEn, Z.categoryLabel(p.category), p.short, p.shortEn].join(' '));
      return words.every(function (w) { return hay.indexOf(w) > -1; });
    });
    suggest.hidden = true; results.hidden = false;
    title.textContent = list.length + ' ' + Z.t(list.length > 1 ? 'resultMany' : 'resultOne') + ' ' + Z.t('resultFor') + ' « ' + input.value.trim() + ' »';
    grid.innerHTML = list.map(Z.productCard).join('');
    empty.hidden = list.length > 0;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    history.replaceState(null, '', input.value.trim() ? '?q=' + encodeURIComponent(input.value.trim()) : location.pathname);
    run(input.value);
  });
  input.addEventListener('input', function () { run(input.value); });

  document.getElementById('searchChips').innerHTML = Z.CATEGORIES.map(function (c) {
    return '<button type="button" class="chip" data-q="' + Z.pick(c, 'label') + '">' + Z.pick(c, 'label') + '</button>';
  }).join('');
  document.getElementById('searchChips').addEventListener('click', function (e) {
    var b = e.target.closest('[data-q]'); if (!b) return;
    input.value = b.getAttribute('data-q'); run(input.value); input.focus();
  });

  var q = new URLSearchParams(location.search).get('q');
  if (q) { input.value = q; run(q); }
});
