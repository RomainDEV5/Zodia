/* Événements et ateliers — listes lues dans js/data.js */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA, today = Z.todayISO();
  var up = document.getElementById('evUpcoming'), past = document.getElementById('evPast'), pastWrap = document.getElementById('evPastWrap');
  function range(e) {
    return e.to && e.to !== e.from ? Z.fmtDate(e.from) + ' → ' + Z.fmtDate(e.to) : Z.fmtDate(e.from, true);
  }
  function item(e) {
    return '<li class="event"><div class="event__date">' + Z.esc(range(e)) + '</div><div><h3>' + Z.esc(Z.pick(e, 'title')) + '</h3>' +
      (e.place ? '<p class="event__place">' + Z.esc(Z.pick(e, 'place')) + '</p>' : '') + (e.note ? '<p>' + Z.esc(Z.pick(e, 'note')) + '</p>' : '') + '</div></li>';
  }
  var all = (Z.EVENEMENTS || []).slice().sort(function (a, b) { return a.from < b.from ? -1 : 1; });
  var next = all.filter(function (e) { return (e.to || e.from) >= today; });
  var old = all.filter(function (e) { return (e.to || e.from) < today; }).reverse();
  up.innerHTML = next.length ? next.map(item).join('') : '<li class="event event--empty">' + Z.t('evNone') + '</li>';
  if (old.length) { past.innerHTML = old.map(item).join(''); } else if (pastWrap) { pastWrap.hidden = true; }

  // ateliers
  var wl = document.getElementById('wsList'), sel = document.getElementById('wsSession');
  var ws = (Z.ATELIERS || []).filter(function (w) { return w.date >= today; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  if (wl) wl.innerHTML = ws.length ? ws.map(function (w) {
    var full = w.places === 0;
    return '<li class="event"><div class="event__date">' + Z.esc(Z.fmtDate(w.date, true)) + (w.time ? '<br><span>' + Z.esc(Z.pick(w, 'time')) + '</span>' : '') + '</div><div><h3>' + Z.esc(Z.pick(w, 'title')) + '</h3>' +
      '<p class="event__place">' + [w.place ? Z.pick(w, 'place') : '', w.price ? Z.formatPrice(w.price) : '', full ? Z.t('wsFull') : (w.places ? Z.t('wsPlaces', { n: w.places }) : '')].filter(Boolean).map(Z.esc).join(' · ') + '</p></div></li>';
  }).join('') : '<li class="event event--empty">' + Z.t('wsNone') + '</li>';
  if (sel) sel.innerHTML = ws.map(function (w) {
    var label = Z.fmtDate(w.date, true) + ' — ' + Z.pick(w, 'title');
    return '<option value="' + Z.esc(label) + '"' + (w.places === 0 ? ' disabled' : '') + '>' + Z.esc(label) + '</option>';
  }).join('') + '<option>' + Z.t('wsAny') + '</option>';
});
