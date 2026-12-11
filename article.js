/* Article du journal — ?id=... */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA, wrap = document.getElementById('articleBody'); if (!wrap) return;
  var id = new URLSearchParams(location.search).get('id');
  var a = (Z.JOURNAL || []).find(function (x) { return x.id === id; });
  if (!a) { wrap.hidden = true; document.getElementById('articleMissing').hidden = false; return; }
  document.title = a.title + ' — L’Atelier Zodia';
  [['meta[name="description"]', a.summary], ['meta[property="og:title"]', a.title + ' — L’Atelier Zodia'], ['meta[property="og:description"]', a.summary]].forEach(function (x) {
    var m = document.querySelector(x[0]); if (m) m.setAttribute('content', x[1]);
  });
  var ld = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.summary, author: { '@type': 'Organization', name: 'L’Atelier Zodia' } };
  if (a.date) ld.datePublished = a.date;
  var s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
  document.getElementById('aTitle').textContent = a.title;
  document.getElementById('aMeta').textContent = a.date ? Z.fmtDate(a.date, true) : 'Journal de l’atelier';
  document.getElementById('aContent').innerHTML = a.body.map(function (b) {
    return typeof b === 'string' ? '<p>' + Z.esc(b) + '</p>' : '<h2>' + Z.esc(b.h) + '</h2>';
  }).join('');
  var more = (Z.JOURNAL || []).filter(function (x) { return x.id !== a.id; });
  document.getElementById('aMore').innerHTML = more.map(function (x) { return '<li><a href="article.html?id=' + x.id + '">' + Z.esc(x.title) + '</a></li>'; }).join('');
  if (!more.length) document.getElementById('aMoreWrap').hidden = true;
});
