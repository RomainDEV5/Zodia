/* ==========================================================================
   L'Atelier Zodia — Script commun
   (navigation, thème, panier, fiches produit, réseaux sociaux, animations)
   ========================================================================== */
(function () {
  'use strict';
  var KEY = 'zodia.cart';
  var Z = window.ZODIA;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  Z.esc = esc;

  if (Z.isVitrine()) document.documentElement.classList.add('is-vitrine');

  /* ---------- Panier (stockage local) ----------
     Chaque ligne : { key, id, qty, engraving? } — la clé distingue « Stylo » et « Stylo gravé XY ». */
  Z.unitPrice = function (p, item) {
    return p.price + (item && item.engraving && p.engraving ? p.engraving.price : 0);
  };
  var Cart = {
    items: [],
    load: function () {
      try { this.items = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { this.items = []; }
      this.items = this.items.filter(function (i) {
        var p = Z.getProduct(i.id); if (!p || !Z.isBuyable(p) || !(i.qty > 0)) return false;
        if (!i.key) i.key = i.id + (i.engraving ? '~' + i.engraving : '');
        if (i.engraving && !p.engraving) delete i.engraving;
        return true;
      });
    },
    save: function () {
      try { localStorage.setItem(KEY, JSON.stringify(this.items)); } catch (e) {}
      this.updateBadge();
      document.dispatchEvent(new CustomEvent('cart:change'));
    },
    add: function (id, qty, opts) {
      var eng = opts && opts.engraving ? String(opts.engraving).trim() : '';
      var key = id + (eng ? '~' + eng : '');
      var it = this.items.find(function (i) { return i.key === key; });
      if (it) it.qty += qty || 1;
      else { var n = { key: key, id: id, qty: qty || 1 }; if (eng) n.engraving = eng; this.items.push(n); }
      this.save();
    },
    setQty: function (key, qty) {
      qty = Math.max(0, Math.min(99, parseInt(qty, 10) || 0));
      this.items = this.items.map(function (i) { if (i.key === key) i.qty = qty; return i; })
                             .filter(function (i) { return i.qty > 0; });
      this.save();
    },
    remove: function (key) { this.setQty(key, 0); },
    count: function () { return this.items.reduce(function (n, i) { return n + i.qty; }, 0); },
    subtotal: function () {
      return this.items.reduce(function (s, i) { return s + Z.unitPrice(Z.getProduct(i.id), i) * i.qty; }, 0);
    },
    updateBadge: function () {
      var n = this.count(), grew = this._last !== undefined && n > this._last;
      this._last = n;
      document.querySelectorAll('[data-cart-count]').forEach(function (el) {
        el.textContent = n; el.hidden = n === 0;
        if (grew) { el.classList.remove('is-bump'); void el.offsetWidth; el.classList.add('is-bump'); }
      });
    }
  };
  Z.Cart = Cart;

  /* ---------- Favoris (stockage local) ---------- */
  var FKEY = 'zodia.fav';
  var Fav = {
    list: [],
    load: function () { try { this.list = JSON.parse(localStorage.getItem(FKEY)) || []; } catch (e) { this.list = []; } },
    has: function (id) { return this.list.indexOf(id) > -1; },
    toggle: function (id) {
      var i = this.list.indexOf(id); if (i > -1) this.list.splice(i, 1); else this.list.push(id);
      try { localStorage.setItem(FKEY, JSON.stringify(this.list)); } catch (e) {}
      this.paint(); document.dispatchEvent(new CustomEvent('fav:change'));
    },
    paint: function () {
      var self = this;
      document.querySelectorAll('[data-fav]').forEach(function (b) {
        var on = self.has(b.getAttribute('data-fav'));
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.setAttribute('aria-label', Z.t(on ? 'favRemove' : 'favAdd'));
      });
    }
  };
  Z.Fav = Fav; Fav.load();
  Z.heart = function (p) {
    return '<button type="button" class="fav" data-fav="' + p.id + '" aria-pressed="false" aria-label="' + Z.t('favAdd') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/></svg></button>';
  };

  /* ---------- Dates lisibles (langue du site) ---------- */
  Z.fmtDate = function (iso, withYear) {
    var p = iso.split('-');
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    return new Intl.DateTimeFormat(Z.lang === 'en' ? 'en-GB' : 'fr-FR', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: withYear ? 'numeric' : undefined }).format(d);
  };
  Z.todayISO = function () {
    var o = {}; new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(new Date()).forEach(function (x) { o[x.type] = x.value; });
    return o.year + '-' + o.month + '-' + o.day;
  };

  /* ---------- Notification ---------- */
  Z.toast = function (message) {
    var box = document.getElementById('toasts');
    if (!box) {
      box = document.createElement('div');
      box.id = 'toasts'; box.className = 'toasts';
      box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite');
      document.body.appendChild(box);
    }
    var t = document.createElement('div');
    t.className = 'toast'; t.textContent = message;
    box.appendChild(t);
    setTimeout(function () { t.classList.add('is-leaving'); setTimeout(function () { t.remove(); }, 300); }, 2600);
  };

  /* ---------- Bouton d'action d'une pièce (selon mode et statut) ---------- */
  Z.productAction = function (p, size) {
    var name = Z.pick(p, 'name'), cls = 'btn' + (size === 'big' ? '' : ' btn--small');
    if (p.status === 'vendu') return '<span class="' + cls + ' is-disabled" aria-disabled="true">' + Z.t('soldBtn') + '</span>';
    if (Z.isBuyable(p)) return '<button type="button" class="' + cls + '" data-add="' + p.id + '" aria-label="' + esc(Z.t('addAria', { name: name })) + '">' + Z.t('add') + '</button>';
    var notify = p.status === 'bientot';
    var href = 'contact.html?piece=' + encodeURIComponent(name) + (notify ? '&notify=1' : '');
    return '<a class="' + cls + (notify ? ' btn--ghost' : '') + '" href="' + href + '">' + Z.t(notify ? 'notifyMe' : 'contactPiece') + '</a>';
  };
  Z.statusBadge = function (p) {
    var k = { unique: 'unique', vendu: 'sold', bientot: 'soon' }[p.status];
    return k ? '<span class="tag tag--' + p.status + '">' + Z.t(k) + '</span>' : '';
  };
  Z.priceHtml = function (p) {
    if (Z.isVitrine() && !Z.CONFIG.showPrices) return '';
    return '<span class="price">' + Z.formatPrice(p.price) + '</span>';
  };

  /* ---------- Carte produit (accueil / boutique / recherche) ---------- */
  Z.productCard = function (p) {
    var name = Z.pick(p, 'name'), wood = Z.pick(p, 'wood'), href = 'produit.html?id=' + p.id;
    return '<article class="product-card is-' + p.status + '">' +
      '<div class="product-card__top"><a class="product-card__media" href="' + href + '" tabindex="-1" aria-hidden="true"><img src="' + Z.asset(p.image) + '" alt="" loading="lazy" width="800" height="800">' + Z.statusBadge(p) + '</a>' + Z.heart(p) + '</div>' +
      '<div class="product-card__body">' +
        '<p class="product-card__meta">' + esc(Z.categoryLabel(p.category)) + ' · ' + esc(wood) + '</p>' +
        '<h3 class="product-card__title"><a href="' + href + '">' + esc(name) + '</a></h3>' +
        '<p class="product-card__text">' + esc(Z.pick(p, 'short')) + '</p>' +
        '<div class="product-card__foot">' + Z.priceHtml(p) + Z.productAction(p) + '</div>' +
      '</div></article>';
  };

  /* ---------- Réseaux sociaux (pied de page) ---------- */
  var ICONS = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.5-3.5 3.7V11H8v3.5h2.5V21H14v-6.5h2.4l.6-3.5H14V9.2c0-.5.2-.7 1-.7Z"/></svg>'
  };
  function renderSocial() {
    var box = document.querySelector('[data-social]'); if (!box) return;
    var s = Z.CONFIG.social || {}, html = '';
    Object.keys(ICONS).forEach(function (k) {
      if (s[k]) html += '<a class="social__link" href="' + esc(s[k]) + '" target="_blank" rel="noopener" aria-label="' + k.charAt(0).toUpperCase() + k.slice(1) + '">' + ICONS[k] + '</a>';
    });
    box.innerHTML = html; box.hidden = !html;
  }

  /* ---------- Protection des images (dissuasion) ---------- */
  var MEDIA = 'img, picture, svg, video, .product-card__media, .cart-line__img, .story__visual, .hero__mark, .brand, .site-footer__brand, .empty-cart, .gallery__item, .product-page__media';
  document.addEventListener('contextmenu', function (e) { if (e.target.closest && e.target.closest(MEDIA)) e.preventDefault(); });
  document.addEventListener('dragstart', function (e) { if (e.target.closest && e.target.closest(MEDIA)) e.preventDefault(); });

  /* ---------- Initialisation ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    Cart.load(); Cart.updateBadge(); renderSocial();

    // ajout au panier (délégation d'événement)
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-add]');
      if (!b) return;
      var p = Z.getProduct(b.getAttribute('data-add'));
      if (!p || !Z.isBuyable(p)) return;
      var eng = document.getElementById('pEngrave');
      Cart.add(p.id, 1, { engraving: eng && b.closest('#pAction, #pSticky') ? eng.value : '' });
      Z.toast(Z.t('addedToast', { name: Z.pick(p, 'name') }));
      if (!b.dataset.label) b.dataset.label = b.textContent;
      b.textContent = Z.t('added'); b.classList.add('is-added');
      clearTimeout(b._t);
      b._t = setTimeout(function () { b.textContent = b.dataset.label; b.classList.remove('is-added'); }, 1400);
    });

    // favoris
    Fav.paint();
    document.addEventListener('click', function (e) {
      var f = e.target.closest('[data-fav]'); if (!f) return;
      e.preventDefault(); Fav.toggle(f.getAttribute('data-fav'));
    });

    // statistiques sans cookies (facultatif, voir GUIDE) et application installable
    var an = Z.CONFIG.analytics && Z.CONFIG.analytics.plausibleDomain;
    if (an) { var sc = document.createElement('script'); sc.defer = true; sc.setAttribute('data-domain', an); sc.src = 'https://plausible.io/js/script.js'; document.head.appendChild(sc); }
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register(Z.root + 'sw.js').catch(function () {});
    }

    // thème sombre / clair (sombre par défaut, choix mémorisé)
    var root = document.documentElement;
    function paintTheme() {
      var light = root.dataset.theme === 'light';
      document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
        b.setAttribute('aria-label', Z.t(light ? 'themeDark' : 'themeLight'));
        if (b.hasAttribute('data-theme-label')) b.textContent = Z.t(light ? 'themeDarkLbl' : 'themeLightLbl');
      });
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', light ? '#f6f1e9' : '#15100c');
    }
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        var next = root.dataset.theme === 'light' ? 'dark' : 'light';
        root.dataset.theme = next;
        try { localStorage.setItem('zodia.theme', next); } catch (e) {}
        paintTheme();
      });
    });
    paintTheme();

    // menu mobile
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('site-nav');
    if (toggle && nav) {
      var close = function () {
        nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      };
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.classList.toggle('nav-open', open);
      });
      nav.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
      window.matchMedia('(min-width: 70em)').addEventListener('change', function (m) { if (m.matches) close(); });
    }

    // ombre de l'en-tête au défilement
    var header = document.querySelector('.site-header');
    if (header) {
      var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }

    // lien actif
    var here = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.site-nav a').forEach(function (a) {
      if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
    });

    // année du pied de page
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

    // apparition douce au défilement
    var items = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window && items.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
      items.forEach(function (el) { io.observe(el); });
    } else { items.forEach(function (el) { el.classList.add('is-in'); }); }
  });

  window.addEventListener('storage', function (e) { if (e.key === KEY) { Cart.load(); Cart.updateBadge(); document.dispatchEvent(new CustomEvent('cart:change')); } });
})();
