/* Sur mesure — la liste des bois vient de js/data.js (ZODIA.WOODS) */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA, sel = document.getElementById('essence');
  if (!sel) return;
  var html = Z.WOODS.map(function (w) { return '<option value="' + Z.esc(w.name) + '">' + Z.esc(Z.pick(w, 'name')) + (w.exotic ? ' ★' : '') + '</option>'; }).join('');
  sel.innerHTML = html + '<option>' + Z.t('woodUnsure') + '</option>';
});
