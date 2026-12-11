/* Entretien — conseils par famille (lus dans js/data.js) + impression */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA;
  var box = document.getElementById('careFamilies');
  if (box) box.innerHTML = Z.CATEGORIES.map(function (c) {
    return '<div class="care-family"><h3>' + Z.esc(Z.pick(c, 'label')) + '</h3><p>' + Z.esc(Z.pick(c, 'care')) + '</p></div>';
  }).join('');
  var btn = document.getElementById('printBtn');
  if (btn) btn.addEventListener('click', function () { window.print(); });
});
