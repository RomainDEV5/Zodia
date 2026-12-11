/* Boutique — filtres, tri, affichage */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA;
  var grid = document.getElementById('shopGrid');
  if (!grid) return;

  var catBox = document.getElementById('filterCats');
  var woodBox = document.getElementById('filterWoods');
  var range = document.getElementById('filterPrice');
  var priceOut = document.getElementById('priceValue');
  var sort = document.getElementById('sortBy');
  var info = document.getElementById('resultsInfo');
  var empty = document.getElementById('shopEmpty');
  var panel = document.getElementById('filtersPanel');
  var openBtn = document.getElementById('filtersOpen');
  var closeBtns = document.querySelectorAll('[data-filters-close]');

  var woods = Array.from(new Set(Z.PRODUCTS.map(function (p) { return p.wood; }))).sort();
  var woodLabel = {}; Z.PRODUCTS.forEach(function (p) { woodLabel[p.wood] = Z.pick(p, 'wood'); });
  var max = Math.ceil(Math.max.apply(null, Z.PRODUCTS.map(function (p) { return p.price; })) / 10) * 10;
  range.max = max; range.value = max;

  function checkbox(name, value, label, count) {
    return '<li><label class="check"><input type="checkbox" name="' + name + '" value="' + value + '"><span>' + label +
           '</span><small>' + count + '</small></label></li>';
  }
  catBox.innerHTML = Z.CATEGORIES.map(function (c) {
    return checkbox('cat', c.id, Z.pick(c, 'label'), Z.PRODUCTS.filter(function (p) { return p.category === c.id; }).length);
  }).join('');
  woodBox.innerHTML = woods.map(function (w) {
    return checkbox('wood', w, woodLabel[w], Z.PRODUCTS.filter(function (p) { return p.wood === w; }).length);
  }).join('');

  // catégorie présélectionnée via l'adresse (?cat=bols)
  var preset = new URLSearchParams(location.search).get('cat');
  if (preset) {
    var cb = catBox.querySelector('input[value="' + preset + '"]');
    if (cb) cb.checked = true;
  }

  var presetWood = new URLSearchParams(location.search).get('wood');
  if (presetWood) {
    var wb = Array.from(woodBox.querySelectorAll('input')).find(function (i) { return i.value === presetWood; });
    if (wb) wb.checked = true;
  }

  function checked(name) {
    return Array.from(document.querySelectorAll('input[name="' + name + '"]:checked')).map(function (i) { return i.value; });
  }

  /* ---------- Cartes créées une seule fois, puis animées ---------- */
  var EASE = 'cubic-bezier(.2, .7, .2, 1)';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var D = reduce ? 0 : 480;           // durée des déplacements
  var cards = {};
  Z.PRODUCTS.forEach(function (p) {
    var t = document.createElement('div'); t.innerHTML = Z.productCard(p);
    var el = t.firstElementChild; el.dataset.id = p.id; el.hidden = true; cards[p.id] = el;
    grid.appendChild(el);
  });
  var run = 0, first = true;

  function currentList() {
    var cats = checked('cat'), ws = checked('wood'), maxP = Number(range.value);
    priceOut.textContent = Z.formatPrice(maxP);
    var list = Z.PRODUCTS.filter(function (p) {
      return (!cats.length || cats.indexOf(p.category) > -1) &&
             (!ws.length || ws.indexOf(p.wood) > -1) && p.price <= maxP;
    });
    var s = sort.value;
    list.sort(function (a, b) {
      if (s === 'asc') return a.price - b.price;
      if (s === 'desc') return b.price - a.price;
      if (s === 'name') return a.name.localeCompare(b.name, 'fr');
      return Z.PRODUCTS.indexOf(a) - Z.PRODUCTS.indexOf(b);
    });
    var active = cats.length + ws.length + (maxP < max ? 1 : 0);
    document.getElementById('filtersCount').textContent = active ? '(' + active + ')' : '';
    return list;
  }

  function render() {
    var token = ++run;
    var list = currentList();
    var keep = {}; list.forEach(function (p) { keep[p.id] = true; });
    info.textContent = list.length + ' ' + Z.t(list.length > 1 ? 'creations' : 'creation');

    var visible = Z.PRODUCTS.filter(function (p) { return !cards[p.id].hidden; });
    var leaving = visible.filter(function (p) { return !keep[p.id]; });
    var staying = visible.filter(function (p) { return keep[p.id]; });
    var entering = list.filter(function (p) { return cards[p.id].hidden; });

    // 1) les pièces écartées s'effacent doucement, sur place
    leaving.forEach(function (p) { cards[p.id].classList.add('is-out'); });
    empty.hidden = true;

    setTimeout(function () {
      if (token !== run) return;                       // un clic plus récent a pris le relais
      var oldH = grid.offsetHeight;
      var firstRects = {};
      staying.forEach(function (p) { cards[p.id].classList.remove('is-out'); firstRects[p.id] = cards[p.id].getBoundingClientRect(); });

      // 2) on met à jour la grille (ordre, pièces masquées / affichées)
      leaving.forEach(function (p) { var el = cards[p.id]; el.hidden = true; el.classList.remove('is-out'); });
      entering.forEach(function (p) { cards[p.id].hidden = false; });
      list.forEach(function (p) { grid.appendChild(cards[p.id]); });
      Z.PRODUCTS.forEach(function (p) { if (!keep[p.id]) grid.appendChild(cards[p.id]); });

      if (D) {
        // 3) les pièces qui restent glissent vers leur nouvelle place
        staying.forEach(function (p) {
          var el = cards[p.id], r = el.getBoundingClientRect(), f = firstRects[p.id];
          var dx = f.left - r.left, dy = f.top - r.top;
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1)
            el.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: D, easing: EASE });
        });
        // 4) les nouvelles arrivent en fondu, l'une après l'autre
        entering.forEach(function (p, i) {
          cards[p.id].animate(
            [{ opacity: 0, transform: 'translateY(18px) scale(.97)' }, { opacity: 1, transform: 'none' }],
            { duration: D + 120, delay: (first ? 0 : 140) + i * 70, easing: EASE, fill: 'backwards' });
        });
        // 5) la hauteur de la grille s'ajuste sans à-coup
        var newH = grid.offsetHeight;
        if (!first && Math.abs(newH - oldH) > 1)
          grid.animate([{ height: oldH + 'px' }, { height: newH + 'px' }], { duration: D, easing: EASE });
      }

      if (!list.length) {
        empty.hidden = false;
        if (D) empty.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 400, easing: EASE });
      }
      first = false;
    }, leaving.length && D ? 190 : 0);
  }

  var rangeTimer;
  range.addEventListener('input', function () {
    priceOut.textContent = Z.formatPrice(Number(range.value));
    clearTimeout(rangeTimer); rangeTimer = setTimeout(render, 120);
  });

  document.getElementById('filtersForm').addEventListener('input', function (e) { if (e.target !== range) render(); });
  sort.addEventListener('change', render);
  document.getElementById('filtersReset').addEventListener('click', function () {
    document.getElementById('filtersForm').reset(); range.value = max; render();
  });

  // tiroir de filtres (mobile)
  function setPanel(open) {
    panel.classList.toggle('is-open', open);
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('filters-open', open);
  }
  openBtn.addEventListener('click', function () { setPanel(!panel.classList.contains('is-open')); });
  closeBtns.forEach(function (b) { b.addEventListener('click', function () { setPanel(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setPanel(false); });

  render();
});
