/* ==========================================================================
   Formulaires par e-mail (contact, sur mesure, liste d'attente)
   Tout formulaire portant l'attribut data-mail-form est géré ici :
   - sans réglage : ouvre la messagerie du visiteur avec le message prérempli ;
   - avec data-endpoint="https://formspree.io/f/xxxx" : envoi direct, sans messagerie.
   data-to = adresse qui reçoit le message ; data-subject = objet de l'e-mail.
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  var Z = window.ZODIA;
  document.querySelectorAll('form[data-mail-form]').forEach(function (form) {
    var done = form.querySelector('[data-done]');
    var isNews = form.hasAttribute('data-newsletter');

    // préremplissage depuis l'adresse : ?piece=Nom&notify=1
    var qs = new URLSearchParams(location.search), piece = qs.get('piece');
    if (piece && form.elements.message && !form.elements.message.value) {
      var notify = qs.get('notify');
      form.elements.message.value = Z.lang === 'en'
        ? (notify ? 'Hello, please let me know when this piece is available: ' : 'Hello, I would like more information about: ') + piece + '.'
        : (notify ? 'Bonjour, merci de me prévenir quand cette pièce sera disponible : ' : 'Bonjour, je souhaite des informations sur : ') + piece + '.';
      if (form.elements.sujet) form.elements.sujet.selectedIndex = 0;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = [], data = {};
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || el.type === 'submit' || el.type === 'button') return;
        var val = el.type === 'checkbox' ? (el.checked ? 'oui' : 'non') : String(el.value).trim();
        if (!val) return;
        var lab = el.id && form.querySelector('label[for="' + el.id + '"]');
        var label = lab ? lab.textContent.replace(/\(.*?\)/g, '').trim() : el.name;
        lines.push(label + ' : ' + val); data[el.name] = val;
      });
      var subject = form.dataset.subject || 'Message depuis le site';
      if (form.elements.sujet) subject += ' — ' + form.elements.sujet.value;
      if (form.elements.nom && form.elements.nom.value && !isNews) subject += ' (' + form.elements.nom.value + ')';
      var body = lines.join('\n');
      var endpoint = form.dataset.endpoint;

      function finish(sent) {
        if (!done) return;
        done.textContent = Z.t(isNews ? (sent ? 'newsletterDoneSent' : 'newsletterDoneMail') : (sent ? 'formDoneSent' : 'formDoneMail'));
        done.hidden = false;
      }
      if (endpoint) {
        var btn = form.querySelector('[type="submit"]'); if (btn) btn.disabled = true;
        data.message_complet = body;
        fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
          .then(function (r) { if (!r.ok) throw new Error(); form.reset(); finish(true); })
          .catch(function () { Z.toast(Z.t('sendFail')); })
          .then(function () { if (btn) btn.disabled = false; });
        return;
      }
      window.location.href = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      finish(false);
    });
  });
});
