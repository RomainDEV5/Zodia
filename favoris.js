/* Favoris — liste des pièces mises de côté (stockées sur l'appareil) */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA, grid = document.getElementById('favGrid'), empty = document.getElementById('favEmpty');
  if (!grid) return;
  function render() {
    var list = Z.Fav.list.map(Z.getProduct).filter(Boolean);
    grid.innerHTML = list.map(Z.productCard).join('');
    empty.hidden = list.length > 0; grid.hidden = list.length === 0;
    Z.Fav.paint();
  }
  document.addEventListener('fav:change', function () { setTimeout(render, 250); });
  render();
});
