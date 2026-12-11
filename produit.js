/* Fiche produit — remplie à partir de js/data.js et de ?id=... dans l'adresse */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA;
  var wrap = document.getElementById('productPage');
  if (!wrap) return;
  var id = new URLSearchParams(location.search).get('id');
  var p = Z.getProduct(id);
  var missing = document.getElementById('productMissing');
  if (!p) { wrap.hidden = true; missing.hidden = false; return; }

  var name = Z.pick(p, 'name'), wood = Z.pick(p, 'wood'), cat = Z.getCategory(p.category);
  var site = 'L’Atelier Zodia';
  var img = Z.asset(p.image);

  // titre, description et aperçu de partage
  document.title = name + ' — ' + site;
  var desc = Z.pick(p, 'short') + ' ' + wood + '.';
  function setMeta(sel, val) { var m = document.querySelector(sel); if (m) m.setAttribute('content', val); }
  setMeta('meta[name="description"]', desc);
  setMeta('meta[property="og:title"]', name + ' — ' + site);
  setMeta('meta[property="og:description"]', desc);
  var abs = new URL(img, location.href).href;
  setMeta('meta[property="og:image"]', abs);

  // données structurées pour Google
  var ld = { '@context': 'https://schema.org', '@type': 'Product', name: name, description: Z.pick(p, 'desc'), image: abs,
    material: wood, brand: { '@type': 'Brand', name: site } };
  if (p.status === 'disponible' || p.status === 'unique' || p.status === 'vendu') {
    ld.offers = { '@type': 'Offer', priceCurrency: 'EUR', price: String(p.price), url: location.href,
      availability: p.status === 'vendu' ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock' };
  }
  var s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.appendChild(s);

  // contenu
  document.getElementById('pCrumbCat').textContent = Z.categoryLabel(p.category);
  document.getElementById('pCrumbCat').setAttribute('href', 'boutique.html?cat=' + p.category);
  document.getElementById('pCrumbName').textContent = name;
  var im = document.getElementById('pImg'); im.src = img; im.alt = name + ', ' + wood.toLowerCase();
  var imgs = (p.images && p.images.length) ? p.images : [p.image];
  var th = document.getElementById('pThumbs');
  if (imgs.length > 1) {
    th.innerHTML = imgs.map(function (src, k) {
      return '<button type="button" class="thumb" data-src="' + Z.esc(src) + '" aria-label="' + Z.t('pImages', { n: k + 1 }) + '" aria-current="' + (k === 0) + '"><img src="' + Z.asset(src) + '" alt="" width="120" height="120" loading="lazy"></button>';
    }).join('');
    th.addEventListener('click', function (e) {
      var b = e.target.closest('.thumb'); if (!b) return;
      im.src = Z.asset(b.dataset.src);
      th.querySelectorAll('.thumb').forEach(function (x) { x.setAttribute('aria-current', x === b ? 'true' : 'false'); });
    });
  } else { th.hidden = true; }
  document.getElementById('pBadge').innerHTML = Z.statusBadge(p);
  document.getElementById('pMeta').textContent = Z.categoryLabel(p.category) + ' · ' + wood;
  document.getElementById('pName').textContent = name;
  document.getElementById('pPrice').innerHTML = Z.priceHtml(p);
  document.getElementById('pShort').textContent = Z.pick(p, 'short');
  document.getElementById('pDesc').textContent = Z.pick(p, 'desc');
  // gravure personnalisée (facultative)
  var engBox = document.getElementById('pEngraveBox');
  if (p.engraving && Z.isBuyable(p)) {
    engBox.innerHTML = '<label for="pEngrave">' + Z.t('engraveLabel') + '</label>' +
      '<input id="pEngrave" type="text" maxlength="' + p.engraving.max + '" placeholder="' + Z.esc(Z.t('engravePlace')) + '" autocomplete="off">' +
      '<small>' + Z.t('engraveHint', { price: Z.formatPrice(p.engraving.price), max: p.engraving.max }) + '</small>';
  } else { engBox.hidden = true; }
  var act = Z.productAction(p, 'big');
  if (p.payUrl && Z.isBuyable(p)) act += ' <a class="btn btn--ghost" href="' + Z.esc(p.payUrl) + '" target="_blank" rel="noopener">' + Z.t('payOnline') + '</a>';
  document.getElementById('pAction').innerHTML = act;
  document.getElementById('pFav').innerHTML = Z.heart(p); Z.Fav.paint();

  // barre d'achat fixe (téléphone et tablette)
  var st = document.getElementById('pSticky');
  if (st) {
    st.innerHTML = '<div class="sticky-buy__info"><span class="sticky-buy__name">' + Z.esc(name) + '</span>' + Z.priceHtml(p) + '</div>' + Z.productAction(p, 'big');
    var target = document.getElementById('pAction');
    var upd = function () {
      var r = target.getBoundingClientRect();
      var visible = r.top < window.innerHeight && r.bottom > 0;
      var on = !visible && window.scrollY > 120;       // visible dès qu'on a un peu défilé et que le bouton principal n'est pas à l'écran
      st.classList.toggle('is-on', on); document.body.classList.toggle('has-sticky', on);
    };
    window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  }

  // le même objet dans d'autres bois
  var fam = p.family ? Z.PRODUCTS.filter(function (x) { return x.family === p.family && x.status !== 'vendu'; }) : [];
  var famBox = document.getElementById('pFamily');
  if (fam.length > 1) {
    famBox.innerHTML = '<p class="family__label">' + Z.t('otherWoods') + ' : <strong>' + Z.esc(wood) + '</strong></p><div class="family__row">' + fam.map(function (x) {
      var w = Z.getWood(x.wood), c = w ? w.colors : ['#999', '#666'], here = x.id === p.id;
      return '<a class="swatch" href="produit.html?id=' + x.id + '" aria-label="' + Z.esc(Z.pick(x, 'wood') + ' — ' + Z.pick(x, 'name')) + '"' + (here ? ' aria-current="page"' : '') +
        ' style="--c1:' + c[0] + ';--c2:' + c[1] + '" title="' + Z.esc(Z.pick(x, 'wood')) + '"></a>';
    }).join('') + '</div>';
  } else { famBox.hidden = true; }

  var note = document.getElementById('pNote');
  if (p.status === 'bientot') note.textContent = Z.t('soonMsg');
  else if (p.status === 'vendu') { note.innerHTML = Z.esc(Z.t('soldMsg')) + ' <a href="sur-mesure.html">' + Z.t('customLink') + '</a>'; }
  else note.hidden = true;

  var specs = [[Z.t('pWood'), wood], [Z.t('pSize'), Z.pick(p, 'size')], [Z.t('pFinish'), Z.t('pFinishVal')], [Z.t('pMade'), Z.t('pMadeVal')]];
  document.getElementById('pSpecs').innerHTML = specs.filter(function (x) { return x[1]; }).map(function (x) {
    return '<div><dt>' + x[0] + '</dt><dd>' + Z.esc(x[1]) + '</dd></div>'; }).join('');

  document.getElementById('pCare').textContent = cat ? Z.pick(cat, 'care') : '';
  document.getElementById('pDelivery').textContent = Z.t('deliveryTxt', { amount: Z.formatPrice(Z.FREE_SHIPPING_FROM), ship: Z.formatPrice(Z.SHIPPING_FLAT) });

  // pièces voisines : même catégorie d'abord
  var others = Z.PRODUCTS.filter(function (x) { return x.id !== p.id && x.status !== 'vendu'; });
  others.sort(function (a, b) { return (b.category === p.category) - (a.category === p.category); });
  document.getElementById('pSimilar').innerHTML = others.slice(0, 4).map(Z.productCard).join('');
});
