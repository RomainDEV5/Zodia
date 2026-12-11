/* ==========================================================================
   L'Atelier Zodia — Horaires & indisponibilités (pied de page)

   ► POUR MODIFIER : changez uniquement les deux blocs ci-dessous.
   ========================================================================== */
(function () {
  'use strict';

  /* 1) HORAIRES HABITUELS
        Heures au format "HH:MM". Mettre null pour un jour fermé. */
  var HORAIRES = {
    lundi:    null,
    mardi:    null,
    mercredi: null,
    jeudi:    null,
    vendredi: null,
    samedi:   { open: '09:00', close: '18:00' },
    dimanche: { open: '09:00', close: '18:00' }
  };

  /* Phrase d'accueil affichée sous le titre */
  var PHRASE = null;   // laisser null pour la phrase par défaut (traduite), ou écrire la vôtre ici

  /* 2) INDISPONIBILITÉS (vacances, week-ends sans tournage, marchés…)
        - from / to : dates au format AAAA-MM-JJ (to = dernier jour inclus)
        - label     : le motif affiché (court et sympa) ; labelEn : sa version anglaise (facultatif)
        Les dates passées disparaissent toutes seules.
        Pour un seul jour : mettre la même date dans from et to.
        EXEMPLES À REMPLACER OU SUPPRIMER : */
  var FERMETURES = [
    { from: '2026-12-12', to: '2026-12-13', label: 'Week-end sans tournage', labelEn: 'Weekend without turning' },
    { from: '2026-12-24', to: '2027-01-03', label: 'Vacances de fin d’année', labelEn: 'End-of-year holidays' }
  ];

  /* ------------------------------------------------------------------------ */
  var Z = window.ZODIA;
  var T = function (k, v) { return Z.t(k, v); };
  var JOURS = T('days'), MOIS = T('months');
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  var hLabel = function (t) {
    var p = t.split(':'), h = p[0].replace(/^0/, '');
    return Z.lang === 'en' ? h + ':' + p[1] : h + 'h' + (p[1] !== '00' ? p[1] : '');
  };
  var toMin = function (t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; };

  // « maintenant » à l'heure de Paris
  function nowParis() {
    var f = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
    var o = {}; f.formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
    var iso = o.year + '-' + o.month + '-' + o.day;
    var d = new Date(Date.UTC(+o.year, +o.month - 1, +o.day));
    return { iso: iso, date: d, dow: d.getUTCDay(), min: (+o.hour % 24) * 60 + +o.minute };
  }
  function isoOf(d) { return d.toISOString().slice(0, 10); }
  function addDays(d, n) { return new Date(d.getTime() + n * 86400000); }
  function parse(iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function fmtDay(iso) {
    var d = parse(iso), n = d.getUTCDate();
    return Z.lang === 'en' ? MOIS[d.getUTCMonth()] + ' ' + n : n + (n === 1 ? T('firstSuffix') : '') + ' ' + MOIS[d.getUTCMonth()];
  }
  function fmtLong(iso) { var d = parse(iso); return (Z.lang === 'en' ? JOURS[d.getUTCDay()] + ', ' : JOURS[d.getUTCDay()] + ' ') + fmtDay(iso); }
  function fmtRange(a, b) {
    if (a === b) return fmtLong(a);
    var da = parse(a), db = parse(b), nb = Math.round((db - da) / 86400000), en = Z.lang === 'en';
    if (nb === 1 && da.getUTCMonth() === db.getUTCMonth())
      return en ? fmtDay(a) + ' & ' + db.getUTCDate() : T('the') + ' ' + da.getUTCDate() + ' ' + T('and') + ' ' + fmtDay(b);
    if (da.getUTCMonth() === db.getUTCMonth())
      return en ? fmtDay(a) + ' – ' + db.getUTCDate() : T('from') + ' ' + da.getUTCDate() + ' ' + T('to') + ' ' + fmtDay(b);
    return en ? fmtDay(a) + ' – ' + fmtDay(b) : T('from') + ' ' + fmtDay(a) + ' ' + T('to') + ' ' + fmtDay(b);
  }
  function closureOn(iso) {
    return FERMETURES.find(function (c) { return iso >= c.from && iso <= c.to; });
  }
  function hoursOn(iso) {
    if (closureOn(iso)) return null;
    return HORAIRES[JOURS_CLES_BY_DOW[parse(iso).getUTCDay()]];
  }
  function nextOpening(now, includeToday) {
    for (var i = includeToday ? 0 : 1; i < 60; i++) {
      var d = addDays(now.date, i), iso = isoOf(d), h = hoursOn(iso);
      if (h) return { iso: iso, h: h, today: i === 0 };
    }
    return null;
  }

  var JOURS_CLES_BY_DOW = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  var JOURS_CLES = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
  function dayName(key) { var i = { dimanche: 0, lundi: 1, mardi: 2, mercredi: 3, jeudi: 4, vendredi: 5, samedi: 6 }[key]; return cap(JOURS[i]); }
  function weekRows() {
    var rows = [];
    JOURS_CLES.forEach(function (j) {
      var h = HORAIRES[j], txt = h ? hLabel(h.open) + ' – ' + hLabel(h.close) : T('closed');
      var last = rows[rows.length - 1];
      if (last && last.txt === txt) last.to = j; else rows.push({ from: j, to: j, txt: txt, open: !!h });
    });
    return rows.map(function (r) {
      var name = r.from === r.to ? dayName(r.from) : dayName(r.from) + ' – ' + dayName(r.to);
      if (r.from === 'samedi' && r.to === 'dimanche') name = T('weekend');
      return '<div class="hours__row' + (r.open ? ' is-open' : '') + '"><dt>' + name + '</dt><dd>' + r.txt + '</dd></div>';
    }).join('');
  }

  function status(now) {
    var cl = closureOn(now.iso);
    if (cl) {
      var back = nextOpening(now, false);
      return { tone: 'off', text: T('stClosedEx'), sub: back ? T('stBack', { day: fmtLong(back.iso), hour: hLabel(back.h.open) }) : cl.label };
    }
    var h = HORAIRES[JOURS_CLES_BY_DOW[now.dow]];
    if (h && now.min >= toMin(h.open) && now.min < toMin(h.close))
      return { tone: 'on', text: T('stOpen'), sub: T('stUntil', { hour: hLabel(h.close) }) };
    if (h && now.min < toMin(h.open))
      return { tone: 'soon', text: T('stSoon'), sub: T('stFrom', { hour: hLabel(h.open) }) };
    var n = nextOpening(now, false);
    return { tone: 'off', text: T('stClosed'), sub: n ? T('stNext', { day: fmtLong(n.iso), hour: hLabel(n.h.open) }) : '' };
  }

  document.addEventListener('DOMContentLoaded', function () {
    var box = document.getElementById('hours');
    if (!box) return;
    var now = nowParis();

    var st = status(now);
    var pill = box.querySelector('[data-hours-status]');
    pill.className = 'hours__status hours__status--' + st.tone;
    pill.innerHTML = '<span class="hours__dot" aria-hidden="true"></span><span><strong>' + st.text + '</strong>' + (st.sub ? '<small>' + st.sub + '</small>' : '') + '</span>';

    box.querySelector('[data-hours-intro]').textContent = PHRASE || T('hoursPhrase');
    box.querySelector('[data-hours-week]').innerHTML = weekRows();

    var upcoming = FERMETURES.filter(function (c) { return c.to >= now.iso; })
      .sort(function (a, b) { return a.from < b.from ? -1 : 1; }).slice(0, 4);
    var notes = box.querySelector('[data-hours-notes]');
    var wrap = box.querySelector('[data-hours-closures]');
    if (!upcoming.length) { wrap.hidden = true; return; }
    wrap.hidden = false;
    notes.innerHTML = upcoming.map(function (c) {
      var live = now.iso >= c.from;
      return '<li><span class="hours__when">' + fmtRange(c.from, c.to) + (live ? ' <em>' + T('now') + '</em>' : '') + '</span><span class="hours__why">' + (Z.lang === 'en' && c.labelEn ? c.labelEn : c.label) + '</span></li>';
    }).join('');
  });
})();
