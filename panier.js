/* Panier — lignes, quantités, totaux, code promo */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA, Cart = Z.Cart;
  var list = document.getElementById('cartLines');
  if (!list) return;
  if (Z.isVitrine()) {
    document.getElementById('cartContent').hidden = true;
    var eb = document.getElementById('cartEmpty');
    eb.querySelector('h2').textContent = Z.t('vitrineTitle');
    eb.querySelector('p').textContent = Z.t('vitrineText');
    var a = eb.querySelector('a'); a.textContent = Z.t('vitrineBtn'); a.setAttribute('href', 'contact.html');
    eb.hidden = false; return;
  }
  var PROMO_KEY = 'zodia.promo';
  var promo = null;
  try { promo = localStorage.getItem(PROMO_KEY); } catch (e) {}
  if (promo && !Z.PROMO_CODES[promo]) promo = null;

  function totals() {
    var sub = Cart.subtotal();
    var rate = promo ? Z.PROMO_CODES[promo] : 0;
    var discount = sub * rate;
    var after = sub - discount;
    var ship = after === 0 ? 0 : (after >= Z.FREE_SHIPPING_FROM ? 0 : Z.SHIPPING_FLAT);
    return { sub: sub, discount: discount, ship: ship, total: after + ship, after: after };
  }

  function render() {
    var content = document.getElementById('cartContent');
    var emptyBox = document.getElementById('cartEmpty');
    var has = Cart.items.length > 0;
    content.hidden = !has; emptyBox.hidden = has;
    if (!has) return;

    list.innerHTML = Cart.items.map(function (i) {
      var p = Z.getProduct(i.id);
      return '<li class="cart-line">' +
        '<a class="cart-line__img" href="produit.html?id=' + p.id + '"><img src="' + Z.asset(p.image) + '" alt="" width="120" height="120"></a>' +
        '<div class="cart-line__info"><h3>' + Z.esc(Z.pick(p, 'name')) + '</h3><p>' + Z.esc(Z.pick(p, 'wood')) + ' · ' + Z.formatPrice(Z.unitPrice(p, i)) + '</p>' +
          (i.engraving ? '<p class="cart-line__opt">' + Z.esc(Z.t('engraveOn', { text: i.engraving })) + '</p>' : '') +
          '<button type="button" class="link-btn" data-remove="' + Z.esc(i.key) + '">' + Z.t('remove') + '</button></div>' +
        '<div class="qty" role="group" aria-label="' + Z.esc(Z.t('qtyOf', { name: Z.pick(p, 'name') })) + '">' +
          '<button type="button" data-dec="' + Z.esc(i.key) + '" aria-label="' + Z.t('dec') + '">−</button>' +
          '<input type="number" min="1" max="99" value="' + i.qty + '" data-qty="' + Z.esc(i.key) + '" aria-label="' + Z.t('qty') + '">' +
          '<button type="button" data-inc="' + Z.esc(i.key) + '" aria-label="' + Z.t('inc') + '">+</button></div>' +
        '<p class="cart-line__total">' + Z.formatPrice(Z.unitPrice(p, i) * i.qty) + '</p></li>';
    }).join('');

    var t = totals();
    document.getElementById('sumSub').textContent = Z.formatPrice(t.sub);
    var dl = document.getElementById('sumDiscountLine');
    dl.hidden = !promo;
    document.getElementById('sumDiscount').textContent = '− ' + Z.formatPrice(t.discount);
    document.getElementById('sumShip').textContent = t.ship === 0 ? Z.t('free') : Z.formatPrice(t.ship);
    document.getElementById('sumTotal').textContent = Z.formatPrice(t.total);
    document.getElementById('sumVat').textContent = Z.formatPrice(t.total - t.total / 1.2);
    var missing = Z.FREE_SHIPPING_FROM - t.after;
    document.getElementById('shipHint').textContent = missing > 0
      ? Z.t('shipMissing', { amount: Z.formatPrice(missing) })
      : Z.t('shipFree');
  }

  list.addEventListener('click', function (e) {
    var t;
    if ((t = e.target.closest('[data-remove]'))) Cart.remove(t.dataset.remove);
    else if ((t = e.target.closest('[data-inc]'))) { var a = Cart.items.find(function (i) { return i.key === t.dataset.inc; }); Cart.setQty(t.dataset.inc, a.qty + 1); }
    else if ((t = e.target.closest('[data-dec]'))) { var b = Cart.items.find(function (i) { return i.key === t.dataset.dec; }); Cart.setQty(t.dataset.dec, b.qty - 1); }
  });
  list.addEventListener('change', function (e) {
    var t = e.target.closest('[data-qty]'); if (t) Cart.setQty(t.dataset.qty, t.value);
  });
  document.addEventListener('cart:change', render);

  document.getElementById('promoForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = document.getElementById('promoCode');
    var code = input.value.trim().toUpperCase();
    if (Z.PROMO_CODES[code]) {
      promo = code; try { localStorage.setItem(PROMO_KEY, code); } catch (er) {}
      Z.toast(Z.t('promoOk', { code: code })); input.value = ''; render();
    } else { Z.toast(Z.t('promoBad')); }
  });

  /* ---- Demande de commande ---- */
  var box = document.getElementById('orderBox');
  var form = document.getElementById('orderForm');
  var done = document.getElementById('orderDone');

  document.getElementById('checkoutBtn').addEventListener('click', function () {
    box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { document.getElementById('o-nom').focus({ preventScroll: true }); }, 400);
  });

  function orderText(data) {
    var t = totals(), L = [];
    L.push('DEMANDE DE COMMANDE', '');
    Cart.items.forEach(function (i) {
      var p = Z.getProduct(i.id);
      L.push('• ' + i.qty + ' × ' + p.name + ' (' + p.wood + ') — ' + Z.formatPrice(Z.unitPrice(p, i)) + ' = ' + Z.formatPrice(Z.unitPrice(p, i) * i.qty));
      if (i.engraving) L.push('    Gravure demandée : « ' + i.engraving + ' »');
    });
    L.push('', 'Sous-total : ' + Z.formatPrice(t.sub));
    if (promo) L.push('Code promo ' + promo + ' : − ' + Z.formatPrice(t.discount));
    L.push('Livraison estimée : ' + (t.ship === 0 ? 'offerte' : Z.formatPrice(t.ship)));
    L.push('Total estimé : ' + Z.formatPrice(t.total), '');
    L.push('CLIENT', data.nom, data.email, data.tel ? 'Tél. ' + data.tel : '', '',
           'LIVRAISON (' + data.pays + ')', data.adresse);
    if (data.message) L.push('', 'MESSAGE', data.message);
    return L.filter(function (l) { return l !== undefined; }).join('\n');
  }

  function showDone(html) { done.innerHTML = html; done.hidden = false; done.focus(); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!Cart.items.length) { Z.toast(Z.t('cartEmpty')); return; }
    var fd = new FormData(form), data = {};
    fd.forEach(function (v, k) { data[k] = String(v).trim(); });
    var text = orderText(data);
    var endpoint = form.dataset.endpoint;

    if (endpoint) {
      // envoi direct (Formspree, Netlify, etc.) — voir README
      var btn = document.getElementById('orderSubmit'); btn.disabled = true;
      fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name: data.nom, email: data.email, message: text }) })
        .then(function (r) {
          if (!r.ok) throw new Error();
          Cart.items = []; Cart.save(); form.reset(); form.hidden = true;
          showDone(Z.t('orderDoneSent'));
        })
        .catch(function () { btn.disabled = false; Z.toast(Z.t('sendFail')); });
      return;
    }

    // sans service d'envoi : ouvre la messagerie du client avec la demande prête
    var subject = 'Demande de commande — ' + data.nom;
    window.location.href = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
    showDone(Z.t('orderDoneMail'));
  });

  render();
});
