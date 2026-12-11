/* Journal — liste des articles (js/journal-data.js) */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA, box = document.getElementById('journalList');
  if (!box) return;
  var list = Z.JOURNAL || [];
  box.innerHTML = list.length ? list.map(function (a) {
    var words = a.body.map(function (b) { return typeof b === 'string' ? b : b.h; }).join(' ').split(/\s+/).length;
    return '<article class="post-card"><h2><a href="article.html?id=' + a.id + '">' + Z.esc(a.title) + '</a></h2><p>' + Z.esc(a.summary) + '</p>' +
      '<p class="post-card__meta">' + (a.date ? Z.esc(Z.fmtDate(a.date, true)) + ' · ' : '') + Z.t('minRead', { n: Math.max(1, Math.round(words / 200)) }) + '</p>' +
      '<a class="link-arrow" href="article.html?id=' + a.id + '">' + Z.t('readMore') + '</a></article>';
  }).join('') : '<p class="empty">' + Z.t('jrNone') + '</p>';
});
