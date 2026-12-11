/* Espace client — démonstration locale (aucune donnée envoyée à un serveur) */
document.addEventListener('DOMContentLoaded', function () {
  var KEY = 'zodia.user';
  var views = { login: document.getElementById('viewLogin'), signup: document.getElementById('viewSignup'), dash: document.getElementById('viewDash') };
  if (!views.login) return;

  function show(name) {
    Object.keys(views).forEach(function (k) { views[k].hidden = k !== name; });
  }
  function getUser() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function enter(user) {
    try { localStorage.setItem(KEY, JSON.stringify(user)); } catch (e) {}
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userEmail').textContent = user.email;
    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileEmail').textContent = user.email;
    show('dash');
  }

  document.getElementById('formLogin').addEventListener('submit', function (e) {
    e.preventDefault();
    var email = document.getElementById('loginEmail').value.trim();
    var saved = getUser();
    enter({ email: email, name: saved && saved.email === email ? saved.name : email.split('@')[0] });
  });
  document.getElementById('formSignup').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    enter({ email: f.email.value.trim(), name: f.prenom.value.trim() + ' ' + f.nom.value.trim() });
  });
  document.querySelectorAll('[data-view]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); show(b.dataset.view); });
  });
  document.getElementById('logoutBtn').addEventListener('click', function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    show('login');
  });

  // onglets
  var tabs = document.querySelectorAll('[role="tab"]');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', on ? 'true' : 'false');
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
    });
  });

  var u = getUser();
  if (u) enter(u); else show('login');
});
