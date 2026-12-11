/* ==========================================================================
   L'Atelier Zodia — Langues (français / anglais)
   Le français est la langue du dossier principal, l'anglais est dans /en/.
   ========================================================================== */
window.ZODIA = window.ZODIA || {};
(function (Z) {
  'use strict';
  var html = document.documentElement;
  Z.lang = html.lang === 'en' ? 'en' : 'fr';
  Z.root = html.getAttribute('data-root') || '';   // '' en français, '../' en anglais
  Z.asset = function (path) { return Z.root + path; };

  var S = {
    fr: {
      add: 'Ajouter', added: 'Ajouté ✓', addAria: 'Ajouter {name} au panier',
      addedToast: '« {name} » ajouté au panier',
      contactPiece: 'Me contacter', notifyMe: 'Me prévenir', sold: 'Vendu', unique: 'Pièce unique', soon: 'Bientôt', soldBtn: 'Vendu',
      themeLight: 'Passer en mode clair', themeDark: 'Passer en mode sombre', themeLightLbl: 'Mode clair', themeDarkLbl: 'Mode sombre',
      creation: 'création', creations: 'créations',
      resultOne: 'résultat', resultMany: 'résultats', resultFor: 'pour',
      remove: 'Retirer', qtyOf: 'Quantité de {name}', dec: 'Diminuer', inc: 'Augmenter', qty: 'Quantité',
      shipMissing: 'Plus que {amount} pour la livraison offerte.', shipFree: 'Livraison offerte sur cette commande.', free: 'Offerte',
      promoOk: 'Code « {code} » appliqué', promoBad: 'Ce code n’est pas valide', cartEmpty: 'Votre panier est vide',
      orderDoneMail: '<strong>Votre messagerie s’ouvre avec votre demande prête à partir.</strong> Il ne reste qu’à l’envoyer : je reviens vers vous sous 24 h pour confirmer la disponibilité et le total avec les frais de port.',
      orderDoneSent: '<strong>Merci, votre demande est bien partie !</strong> Je reviens vers vous sous 24 h pour confirmer la disponibilité et le total avec les frais de port.',
      sendFail: 'L’envoi a échoué, réessayez ou écrivez-nous.',
      vitrineTitle: 'La boutique est en mode vitrine', vitrineText: 'Les commandes se font pour l’instant sur demande : écrivez-nous en indiquant la pièce qui vous plaît.',
      vitrineBtn: 'Nous écrire',
      newsletterDoneMail: 'Votre messagerie s’ouvre avec votre inscription prête à partir : il ne reste qu’à l’envoyer. Merci !',
      newsletterDoneSent: 'Merci, vous êtes inscrit(e) ! Vous serez prévenu(e) de la prochaine série.',
      formDoneMail: 'Votre messagerie s’ouvre avec le message prêt à partir. Il ne reste qu’à l’envoyer.',
      formDoneSent: 'Merci, votre message est bien parti ! Je vous réponds sous 24 h.',
      pFinish: 'Finition', pWood: 'Essence', pSize: 'Dimensions', pMade: 'Fabrication', pMadeVal: 'Tournée à la main, pièce non standardisée', pFinishVal: 'Huile naturelle',
      care: 'Entretien', delivery: 'Livraison', deliveryTxt: 'Offerte dès {amount} d’achat, sinon {ship}. Expédition sous 3 jours ouvrés pour les pièces en stock.',
      similar: 'Vous aimerez aussi', notFoundTitle: 'Création introuvable', notFoundText: 'Cette pièce n’existe plus ou le lien est incorrect.', backShop: 'Retour à la boutique',
      home: 'Accueil', shop: 'Boutique', soonMsg: 'Cette pièce arrive bientôt. Laissez-nous un message pour être prévenu(e).',
      soldMsg: 'Cette pièce unique a trouvé preneur. Écrivez-nous pour une création sur mesure dans le même esprit.',
      customLink: 'Demander une pièce sur mesure',
      woodSee: 'Voir les pièces en {name} ({n})', woodCustom: 'Demander une pièce sur mesure', woodUnsure: 'Je ne sais pas, conseillez-moi',
      favAdd: 'Ajouter aux favoris', favRemove: 'Retirer des favoris', favEmptyT: 'Aucun favori pour le moment', favEmptyP: 'Touchez le cœur d’une pièce pour la retrouver ici.',
      engraveLabel: 'Gravure personnalisée', engravePlace: 'Initiales ou texte (facultatif)', engraveHint: '+ {price}, {max} caractères maximum', engraveOn: 'Gravure : « {text} »',
      otherWoods: 'Autres bois', payOnline: 'Payer en ligne', pImages: 'Photo {n}',
      evNone: 'Aucun rendez-vous annoncé pour le moment. Revenez bientôt, ou inscrivez-vous à la liste d’attente.', evPast: 'Rendez-vous passés',
      wsNone: 'Les prochaines sessions seront annoncées bientôt.', wsPlaces: '{n} places', wsAny: 'Peu importe, prévenez-moi des prochaines sessions', wsFull: 'complet',
      nextEvent: 'Prochain rendez-vous', seeAll: 'Tout voir', allDay: '',
      jrNone: 'Les premiers articles arrivent bientôt.', jrBack: 'Retour au journal', jrNotFound: 'Article introuvable', readMore: 'Lire l’article', minRead: '{n} min de lecture',
      leaveReview: 'Laisser un avis', starsOf: '{n} étoiles sur 5',
      close: 'Fermer', prev: 'Précédente', next: 'Suivante', photo: 'Photo {n} sur {total}',
      /* horaires */
      days: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
      months: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
      weekend: 'Week-end', closed: 'Fermé', from: 'Du', to: 'au', the: 'Les', and: 'et', firstSuffix: 'er',
      hoursPhrase: 'L’atelier tourne le week-end. En semaine, je réponds à vos messages dès que possible.',
      stClosedEx: 'Atelier fermé exceptionnellement', stBack: 'Retour {day} à {hour}',
      stOpen: 'Atelier ouvert maintenant', stUntil: 'Jusqu’à {hour}', stSoon: 'Ouverture aujourd’hui', stFrom: 'À partir de {hour}',
      stClosed: 'Atelier fermé pour le moment', stNext: 'Prochaine ouverture : {day} à {hour}', now: 'en ce moment', hourSep: 'h'
    },
    en: {
      add: 'Add', added: 'Added ✓', addAria: 'Add {name} to basket',
      addedToast: '“{name}” added to your basket',
      contactPiece: 'Get in touch', notifyMe: 'Notify me', sold: 'Sold', unique: 'One of a kind', soon: 'Coming soon', soldBtn: 'Sold',
      themeLight: 'Switch to light mode', themeDark: 'Switch to dark mode', themeLightLbl: 'Light mode', themeDarkLbl: 'Dark mode',
      creation: 'piece', creations: 'pieces',
      resultOne: 'result', resultMany: 'results', resultFor: 'for',
      remove: 'Remove', qtyOf: 'Quantity of {name}', dec: 'Decrease', inc: 'Increase', qty: 'Quantity',
      shipMissing: 'Only {amount} more for free delivery.', shipFree: 'Free delivery on this order.', free: 'Free',
      promoOk: 'Code “{code}” applied', promoBad: 'This code is not valid', cartEmpty: 'Your basket is empty',
      orderDoneMail: '<strong>Your email app is opening with your request ready to send.</strong> Just press send: I will get back to you within 24 h to confirm availability and the total including shipping.',
      orderDoneSent: '<strong>Thank you, your request has been sent!</strong> I will get back to you within 24 h to confirm availability and the total including shipping.',
      sendFail: 'Sending failed, please try again or write to us.',
      vitrineTitle: 'The shop is in showcase mode', vitrineText: 'Orders are currently taken on request: write to us and tell us which piece you like.',
      vitrineBtn: 'Write to us',
      newsletterDoneMail: 'Your email app is opening with your sign-up ready to send: just press send. Thank you!',
      newsletterDoneSent: 'Thank you, you are signed up! You will hear about the next series.',
      formDoneMail: 'Your email app is opening with your message ready to send. Just press send.',
      formDoneSent: 'Thank you, your message has been sent! I will reply within 24 h.',
      pFinish: 'Finish', pWood: 'Wood', pSize: 'Size', pMade: 'Making', pMadeVal: 'Hand-turned, not mass-produced', pFinishVal: 'Natural oil',
      care: 'Care', delivery: 'Delivery', deliveryTxt: 'Free from {amount}, otherwise {ship}. Items in stock ship within 3 working days.',
      similar: 'You may also like', notFoundTitle: 'Piece not found', notFoundText: 'This piece no longer exists or the link is wrong.', backShop: 'Back to the shop',
      home: 'Home', shop: 'Shop', soonMsg: 'This piece is coming soon. Leave us a message to be notified.',
      soldMsg: 'This one-of-a-kind piece has found a home. Write to us for a custom piece in the same spirit.',
      customLink: 'Request a custom piece',
      woodSee: 'See the pieces in {name} ({n})', woodCustom: 'Request a custom piece', woodUnsure: 'Not sure, advise me',
      favAdd: 'Add to favourites', favRemove: 'Remove from favourites', favEmptyT: 'No favourites yet', favEmptyP: 'Tap the heart on a piece to find it here.',
      engraveLabel: 'Personalised engraving', engravePlace: 'Initials or text (optional)', engraveHint: '+ {price}, {max} characters maximum', engraveOn: 'Engraving: “{text}”',
      otherWoods: 'Other woods', payOnline: 'Pay online', pImages: 'Photo {n}',
      evNone: 'No dates announced for now. Check back soon, or join the waiting list.', evPast: 'Past events',
      wsNone: 'The next sessions will be announced soon.', wsPlaces: '{n} places', wsAny: 'Any, let me know about the next sessions', wsFull: 'full',
      nextEvent: 'Next date', seeAll: 'See all', allDay: '',
      jrNone: 'The first articles are coming soon.', jrBack: 'Back to the journal', jrNotFound: 'Article not found', readMore: 'Read the article', minRead: '{n} min read',
      leaveReview: 'Leave a review', starsOf: '{n} out of 5 stars',
      close: 'Close', prev: 'Previous', next: 'Next', photo: 'Photo {n} of {total}',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      weekend: 'Weekend', closed: 'Closed', from: 'From', to: 'to', the: '', and: 'and', firstSuffix: '',
      hoursPhrase: 'The workshop runs on weekends. During the week, I reply to your messages as soon as I can.',
      stClosedEx: 'Workshop closed for now', stBack: 'Back on {day} at {hour}',
      stOpen: 'Workshop open now', stUntil: 'Until {hour}', stSoon: 'Opening today', stFrom: 'From {hour}',
      stClosed: 'Workshop currently closed', stNext: 'Next opening: {day} at {hour}', now: 'now', hourSep: ':'
    }
  };
  Z.t = function (key, vars) {
    var s = (S[Z.lang] && S[Z.lang][key] !== undefined) ? S[Z.lang][key] : S.fr[key];
    if (typeof s === 'string' && vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] !== undefined ? vars[k] : m; });
    return s;
  };
  // champ traduit d'un objet : pick(p, 'name') → p.nameEn en anglais s'il existe
  Z.pick = function (obj, field) {
    if (Z.lang === 'en') { var v = obj[field + 'En']; if (v !== undefined && v !== '') return v; }
    return obj[field];
  };
})(window.ZODIA);
