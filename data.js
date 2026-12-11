/* ==========================================================================
   L'Atelier Zodia — Réglages et catalogue
   C'est LE fichier à modifier pour : le mode de la boutique, les produits,
   les avis, les réseaux sociaux et les photos de la galerie.
   Les champs finissant par « En » sont la version anglaise (facultatifs).
   ========================================================================== */
window.ZODIA = window.ZODIA || {};

/* ---------- RÉGLAGES GÉNÉRAUX ---------- */
ZODIA.CONFIG = {
  /* 'commande' : panier + demande de commande
     'vitrine'  : pas de panier, chaque pièce a un bouton « Me contacter »
     → à utiliser tant que l'entreprise n'est pas ouverte */
  mode: 'commande',
  showPrices: true,                       // mettre false pour masquer les prix en mode vitrine
  social: { instagram: '', facebook: '' }, // adresses complètes, ex. 'https://www.instagram.com/votrecompte'
  analytics: { plausibleDomain: '' }       // statistiques sans cookies : mettre ici votre domaine (voir GUIDE) ; vide = aucune statistique
};

ZODIA.FREE_SHIPPING_FROM = 100;   // livraison offerte à partir de (€)
ZODIA.SHIPPING_FLAT = 9.9;        // frais de port sinon (€)
ZODIA.PROMO_CODES = { BIENVENUE10: 0.10 };  // code → remise

/* ---------- CATÉGORIES (avec les conseils d'entretien) ---------- */
ZODIA.CATEGORIES = [
  { id: 'stylos', label: 'Stylos', labelEn: 'Pens',
    care: 'Essuyez-le d’un chiffon doux et sec. Évitez l’eau et la chaleur. Un peu de cire d’abeille redonne l’éclat au bois.',
    careEn: 'Wipe with a soft, dry cloth. Avoid water and heat. A little beeswax brings the shine back.' },
  { id: 'bols', label: 'Bols', labelEn: 'Bowls',
    care: 'Lavage à la main à l’eau tiède, jamais au lave-vaisselle. Séchez, puis nourrissez au besoin avec une huile alimentaire.',
    careEn: 'Hand wash in lukewarm water, never in the dishwasher. Dry, then feed with food-safe oil when needed.' },
  { id: 'plateaux', label: 'Plateaux', labelEn: 'Platters',
    care: 'Nettoyez à l’éponge humide, séchez aussitôt. Huilez une fois par an avec une huile alimentaire pour garder la belle teinte.',
    careEn: 'Clean with a damp sponge and dry straight away. Oil once a year with food-safe oil to keep the colour.' },
  { id: 'decoration', label: 'Décoration', labelEn: 'Decor',
    care: 'Dépoussiérez avec un chiffon doux. Éloignez des sources de chaleur et de la lumière directe pour préserver les teintes.',
    careEn: 'Dust with a soft cloth. Keep away from heat and direct sunlight to preserve the colours.' },
  { id: 'petits-objets', label: 'Petits objets', labelEn: 'Small objects',
    care: 'Un chiffon sec suffit. Évitez l’eau prolongée. Une goutte d’huile de temps en temps ravive le bois.',
    careEn: 'A dry cloth is enough. Avoid prolonged contact with water. A drop of oil now and then revives the wood.' }
];

/* ---------- PRODUITS ----------
   status : 'disponible' | 'unique' (pièce unique) | 'vendu' | 'bientot' (prochainement)
   Champs facultatifs : images: ['a.jpg','b.jpg'] (plusieurs photos), family: 'stylo' (regroupe les pièces
   identiques en différents bois), engraving: { price: 10, max: 20 } (gravure payante), payUrl: 'https://buy.stripe.com/…'
   (bouton « Payer en ligne » vers un lien de paiement Stripe/PayPal/SumUp).
   Pour ajouter un produit : copier un bloc, changer l'id, déposer la photo dans images/products/.
   Dimensions et textes ci-dessous = EXEMPLES à remplacer par les vôtres. */
ZODIA.PRODUCTS = [
  {
    id: 'stylo-prestige-noyer', name: 'Stylo Prestige Noyer', nameEn: 'Walnut Prestige Pen',
    category: 'stylos', wood: 'Noyer', woodEn: 'Walnut', price: 125, status: 'disponible', featured: true,
    family: 'stylo', engraving: { price: 10, max: 20 },
    image: 'images/products/stylo-prestige-noyer.svg',
    short: 'Stylo tourné fin, finition satinée.', shortEn: 'Slim turned pen with a satin finish.',
    desc: 'Un stylo tourné dans un noyer choisi pour ses veines chaudes, avec des éléments dorés et un mécanisme fiable. Il se prend en main avec un équilibre agréable, pour écrire longtemps sans fatigue.',
    descEn: 'A pen turned from walnut chosen for its warm grain, with gold-coloured fittings and a reliable mechanism. Well balanced in the hand, for long writing sessions.',
    size: 'Longueur 14 cm · Ø 1,3 cm', sizeEn: 'Length 14 cm · Ø 1.3 cm'
  },
  {
    id: 'bol-chene-blanc', name: 'Bol Chêne Blanc', nameEn: 'White Oak Bowl',
    category: 'bols', wood: 'Chêne', woodEn: 'Oak', price: 89, status: 'disponible', featured: true,
    image: 'images/products/bol-chene-blanc.svg',
    short: 'Bol de service large et stable.', shortEn: 'Wide, stable serving bowl.',
    desc: 'Un bol de service large, à bord fin et à ventre généreux, tourné dans un chêne clair. Huilé à la main, il met en valeur les rayons et les veines du bois.',
    descEn: 'A wide serving bowl with a thin rim and generous belly, turned from pale oak. Hand-oiled to bring out the rays and grain of the wood.',
    size: 'Ø 24 cm · Hauteur 9 cm', sizeEn: 'Ø 24 cm · Height 9 cm'
  },
  {
    id: 'plateau-apero-erable', name: 'Plateau Apéro Érable', nameEn: 'Maple Aperitif Platter',
    category: 'plateaux', wood: 'Érable', woodEn: 'Maple', price: 149, status: 'disponible', featured: true,
    image: 'images/products/plateau-apero-erable.svg',
    short: 'Un plateau au dessin simple et intemporel.', shortEn: 'A platter with a simple, timeless design.',
    desc: 'Un grand plateau rond, plat, au petit bord légèrement relevé, taillé dans un érable clair. Il reçoit aussi bien l’apéritif que le fromage.',
    descEn: 'A large, flat round platter with a slightly raised rim, cut from pale maple. Equally at home with an aperitif or a cheese course.',
    size: 'Ø 34 cm · Hauteur 3 cm', sizeEn: 'Ø 34 cm · Height 3 cm'
  },
  {
    id: 'vase-olivier', name: 'Vase Olivier', nameEn: 'Olive Wood Vase',
    category: 'decoration', wood: 'Olivier', woodEn: 'Olive wood', price: 95, status: 'disponible', featured: true,
    image: 'images/products/vase-olivier.svg',
    short: 'Un vase en olivier aux veines marquées.', shortEn: 'An olive wood vase with strong grain.',
    desc: 'Un vase en olivier, bois dense aux veines très marquées, avec un col étroit et un ventre rond. Chaque exemplaire a son propre dessin.',
    descEn: 'A vase in olive wood, a dense timber with bold grain, with a narrow neck and round belly. Every piece has its own pattern.',
    size: 'Hauteur 22 cm · Ø 11 cm', sizeEn: 'Height 22 cm · Ø 11 cm'
  },
  {
    id: 'stylo-premium-merisier', name: 'Stylo Premium Merisier', nameEn: 'Cherry Premium Pen',
    category: 'stylos', wood: 'Merisier', woodEn: 'Cherry', price: 135, status: 'disponible', featured: true,
    family: 'stylo', engraving: { price: 10, max: 20 },
    image: 'images/products/stylo-premium-merisier.svg',
    short: 'Merisier choisi, mécanisme haut de gamme.', shortEn: 'Selected cherry wood, premium mechanism.',
    desc: 'Un stylo en merisier, dont la teinte rouge s’approfondit avec le temps, associé à des éléments argentés. Un objet sobre, fait pour durer.',
    descEn: 'A pen in cherry wood whose red tone deepens over time, paired with silver-coloured fittings. A restrained object made to last.',
    size: 'Longueur 14 cm · Ø 1,3 cm', sizeEn: 'Length 14 cm · Ø 1.3 cm'
  },
  {
    id: 'boite-bijoux-chene', name: 'Boîte à Bijoux Chêne', nameEn: 'Oak Jewellery Box',
    category: 'decoration', wood: 'Chêne', woodEn: 'Oak', price: 115, status: 'disponible', featured: false,
    engraving: { price: 12, max: 20 },
    image: 'images/products/boite-bijoux-chene.svg',
    short: 'Boîte tournée avec couvercle ajusté.', shortEn: 'Turned box with a fitted lid.',
    desc: 'Une boîte tournée dans la masse, dont le couvercle vient se loger exactement sur le corps. Un petit pommeau tourné sert de poignée.',
    descEn: 'A box turned from solid wood, with a lid that sits exactly on the body. A small turned knob serves as the handle.',
    size: 'Ø 10 cm · Hauteur 9 cm', sizeEn: 'Ø 10 cm · Height 9 cm'
  },
  {
    id: 'toupie-hetre', name: 'Toupie en Hêtre', nameEn: 'Beech Spinning Top',
    category: 'petits-objets', wood: 'Hêtre', woodEn: 'Beech', price: 18, status: 'bientot', featured: false,
    image: 'images/products/toupie-hetre.svg',
    short: 'Une toupie simple, qui tourne longtemps.', shortEn: 'A simple top that spins for a long time.',
    desc: 'Une toupie tournée dans un seul morceau de hêtre, équilibrée pour tourner longtemps. Un petit cadeau qui plaît à tous les âges.',
    descEn: 'A spinning top turned from a single piece of beech, balanced to spin for a long time. A small gift for all ages.',
    size: 'Hauteur 7 cm · Ø 4 cm', sizeEn: 'Height 7 cm · Ø 4 cm'
  },
  {
    id: 'bouchon-bouteille-noyer', name: 'Bouchon de Bouteille Noyer', nameEn: 'Walnut Bottle Stopper',
    category: 'petits-objets', wood: 'Noyer', woodEn: 'Walnut', price: 22, status: 'bientot', featured: false,
    image: 'images/products/bouchon-bouteille-noyer.svg',
    short: 'Un bouchon tourné pour vos belles bouteilles.', shortEn: 'A turned stopper for your favourite bottles.',
    desc: 'Un bouchon à tête de noyer tournée, avec une tige en liège alimentaire. Une idée de cadeau pour les amateurs de vin et d’huile d’olive.',
    descEn: 'A stopper with a turned walnut head and a food-grade cork shank. A gift idea for wine and olive oil lovers.',
    size: 'Hauteur 8 cm · tête Ø 3,5 cm', sizeEn: 'Height 8 cm · head Ø 3.5 cm'
  },
  {
    id: 'porte-cles-chene', name: 'Porte-clés Chêne', nameEn: 'Oak Keyring',
    category: 'petits-objets', wood: 'Chêne', woodEn: 'Oak', price: 15, status: 'bientot', featured: false,
    family: 'porte-cles', engraving: { price: 8, max: 12 },
    image: 'images/products/porte-cles-chene.svg',
    short: 'Un petit objet tourné, léger et solide.', shortEn: 'A small turned object, light and sturdy.',
    desc: 'Un porte-clés tourné dans un chêne dense, avec un anneau métallique. Léger, robuste, et chaque exemplaire a ses propres veines.',
    descEn: 'A keyring turned from dense oak, with a metal ring. Light, sturdy, and every one has its own grain.',
    size: 'Longueur 6 cm · Ø 2 cm', sizeEn: 'Length 6 cm · Ø 2 cm'
  },

  /* ----- BOIS EXOTIQUES : stylos et porte-clés (liste de départ, prix d'exemple, tous « bientôt ») ----- */
  {
    id: 'stylo-ebene', name: 'Stylo Ébène', nameEn: 'Ebony Pen',
    category: 'stylos', wood: 'Ébène', woodEn: 'Ebony', price: 145, status: 'bientot', featured: false,
    family: 'stylo', engraving: { price: 10, max: 20 },
    image: 'images/products/stylo-ebene.svg',
    short: 'Noir profond, poli éclatant.', shortEn: 'Deep black, brilliant polish.',
    desc: 'Un stylo tourné dans du ébène, avec des éléments dorés et un mécanisme fiable. Noir profond, poli éclatant. Chaque pièce a son propre dessin.',
    descEn: 'A pen turned from ebony, with gold-coloured fittings and a reliable mechanism. Deep black, brilliant polish. Every piece has its own pattern.',
    size: 'Longueur 14 cm · Ø 1,3 cm', sizeEn: 'Length 14 cm · Ø 1.3 cm'
  },
  {
    id: 'porte-cles-ebene', name: 'Porte-clés Ébène', nameEn: 'Ebony Keyring',
    category: 'petits-objets', wood: 'Ébène', woodEn: 'Ebony', price: 24, status: 'bientot', featured: false,
    family: 'porte-cles', engraving: { price: 8, max: 12 },
    image: 'images/products/porte-cles-ebene.svg',
    short: 'Noir profond, poli éclatant.', shortEn: 'Deep black, brilliant polish.',
    desc: 'Un porte-clés tourné dans du ébène, avec un anneau métallique. Noir profond, poli éclatant. Léger, robuste, unique.',
    descEn: 'A keyring turned from ebony, with a metal ring. Deep black, brilliant polish. Light, sturdy, one of a kind.',
    size: 'Longueur 6 cm · Ø 2 cm', sizeEn: 'Length 6 cm · Ø 2 cm'
  },
  {
    id: 'stylo-padouk', name: 'Stylo Padouk', nameEn: 'Padauk Pen',
    category: 'stylos', wood: 'Padouk', woodEn: 'Padauk', price: 145, status: 'bientot', featured: false,
    family: 'stylo', engraving: { price: 10, max: 20 },
    image: 'images/products/stylo-padouk.svg',
    short: 'Orange-rouge vif, qui fonce avec le temps.', shortEn: 'Vivid orange-red that darkens over time.',
    desc: 'Un stylo tourné dans du padouk, avec des éléments dorés et un mécanisme fiable. Orange-rouge vif, qui fonce avec le temps. Chaque pièce a son propre dessin.',
    descEn: 'A pen turned from padauk, with gold-coloured fittings and a reliable mechanism. Vivid orange-red that darkens over time. Every piece has its own pattern.',
    size: 'Longueur 14 cm · Ø 1,3 cm', sizeEn: 'Length 14 cm · Ø 1.3 cm'
  },
  {
    id: 'porte-cles-padouk', name: 'Porte-clés Padouk', nameEn: 'Padauk Keyring',
    category: 'petits-objets', wood: 'Padouk', woodEn: 'Padauk', price: 24, status: 'bientot', featured: false,
    family: 'porte-cles', engraving: { price: 8, max: 12 },
    image: 'images/products/porte-cles-padouk.svg',
    short: 'Orange-rouge vif, qui fonce avec le temps.', shortEn: 'Vivid orange-red that darkens over time.',
    desc: 'Un porte-clés tourné dans du padouk, avec un anneau métallique. Orange-rouge vif, qui fonce avec le temps. Léger, robuste, unique.',
    descEn: 'A keyring turned from padauk, with a metal ring. Vivid orange-red that darkens over time. Light, sturdy, one of a kind.',
    size: 'Longueur 6 cm · Ø 2 cm', sizeEn: 'Length 6 cm · Ø 2 cm'
  },
  {
    id: 'stylo-palissandre', name: 'Stylo Palissandre', nameEn: 'Rosewood Pen',
    category: 'stylos', wood: 'Palissandre', woodEn: 'Rosewood', price: 145, status: 'bientot', featured: false,
    family: 'stylo', engraving: { price: 10, max: 20 },
    image: 'images/products/stylo-palissandre.svg',
    short: 'Brun chocolat aux reflets violacés.', shortEn: 'Chocolate brown with purplish tones.',
    desc: 'Un stylo tourné dans du palissandre, avec des éléments dorés et un mécanisme fiable. Brun chocolat aux reflets violacés. Chaque pièce a son propre dessin.',
    descEn: 'A pen turned from rosewood, with gold-coloured fittings and a reliable mechanism. Chocolate brown with purplish tones. Every piece has its own pattern.',
    size: 'Longueur 14 cm · Ø 1,3 cm', sizeEn: 'Length 14 cm · Ø 1.3 cm'
  },
  {
    id: 'porte-cles-palissandre', name: 'Porte-clés Palissandre', nameEn: 'Rosewood Keyring',
    category: 'petits-objets', wood: 'Palissandre', woodEn: 'Rosewood', price: 24, status: 'bientot', featured: false,
    family: 'porte-cles', engraving: { price: 8, max: 12 },
    image: 'images/products/porte-cles-palissandre.svg',
    short: 'Brun chocolat aux reflets violacés.', shortEn: 'Chocolate brown with purplish tones.',
    desc: 'Un porte-clés tourné dans du palissandre, avec un anneau métallique. Brun chocolat aux reflets violacés. Léger, robuste, unique.',
    descEn: 'A keyring turned from rosewood, with a metal ring. Chocolate brown with purplish tones. Light, sturdy, one of a kind.',
    size: 'Longueur 6 cm · Ø 2 cm', sizeEn: 'Length 6 cm · Ø 2 cm'
  },
  {
    id: 'stylo-wenge', name: 'Stylo Wengé', nameEn: 'Wenge Pen',
    category: 'stylos', wood: 'Wengé', woodEn: 'Wenge', price: 145, status: 'bientot', featured: false,
    family: 'stylo', engraving: { price: 10, max: 20 },
    image: 'images/products/stylo-wenge.svg',
    short: 'Brun très foncé strié de veines noires.', shortEn: 'Very dark brown with black veins.',
    desc: 'Un stylo tourné dans du wengé, avec des éléments dorés et un mécanisme fiable. Brun très foncé strié de veines noires. Chaque pièce a son propre dessin.',
    descEn: 'A pen turned from wenge, with gold-coloured fittings and a reliable mechanism. Very dark brown with black veins. Every piece has its own pattern.',
    size: 'Longueur 14 cm · Ø 1,3 cm', sizeEn: 'Length 14 cm · Ø 1.3 cm'
  },
  {
    id: 'porte-cles-wenge', name: 'Porte-clés Wengé', nameEn: 'Wenge Keyring',
    category: 'petits-objets', wood: 'Wengé', woodEn: 'Wenge', price: 24, status: 'bientot', featured: false,
    family: 'porte-cles', engraving: { price: 8, max: 12 },
    image: 'images/products/porte-cles-wenge.svg',
    short: 'Brun très foncé strié de veines noires.', shortEn: 'Very dark brown with black veins.',
    desc: 'Un porte-clés tourné dans du wengé, avec un anneau métallique. Brun très foncé strié de veines noires. Léger, robuste, unique.',
    descEn: 'A keyring turned from wenge, with a metal ring. Very dark brown with black veins. Light, sturdy, one of a kind.',
    size: 'Longueur 6 cm · Ø 2 cm', sizeEn: 'Length 6 cm · Ø 2 cm'
  },
  {
    id: 'stylo-zebrano', name: 'Stylo Zebrano', nameEn: 'Zebrano Pen',
    category: 'stylos', wood: 'Zebrano', woodEn: 'Zebrano', price: 145, status: 'bientot', featured: false,
    family: 'stylo', engraving: { price: 10, max: 20 },
    image: 'images/products/stylo-zebrano.svg',
    short: 'Rayures claires et sombres très contrastées.', shortEn: 'Strongly contrasting pale and dark stripes.',
    desc: 'Un stylo tourné dans du zebrano, avec des éléments dorés et un mécanisme fiable. Rayures claires et sombres très contrastées. Chaque pièce a son propre dessin.',
    descEn: 'A pen turned from zebrano, with gold-coloured fittings and a reliable mechanism. Strongly contrasting pale and dark stripes. Every piece has its own pattern.',
    size: 'Longueur 14 cm · Ø 1,3 cm', sizeEn: 'Length 14 cm · Ø 1.3 cm'
  },
  {
    id: 'porte-cles-zebrano', name: 'Porte-clés Zebrano', nameEn: 'Zebrano Keyring',
    category: 'petits-objets', wood: 'Zebrano', woodEn: 'Zebrano', price: 24, status: 'bientot', featured: false,
    family: 'porte-cles', engraving: { price: 8, max: 12 },
    image: 'images/products/porte-cles-zebrano.svg',
    short: 'Rayures claires et sombres très contrastées.', shortEn: 'Strongly contrasting pale and dark stripes.',
    desc: 'Un porte-clés tourné dans du zebrano, avec un anneau métallique. Rayures claires et sombres très contrastées. Léger, robuste, unique.',
    descEn: 'A keyring turned from zebrano, with a metal ring. Strongly contrasting pale and dark stripes. Light, sturdy, one of a kind.',
    size: 'Longueur 6 cm · Ø 2 cm', sizeEn: 'Length 6 cm · Ø 2 cm'
  },
  {
    id: 'stylo-bubinga', name: 'Stylo Bubinga', nameEn: 'Bubinga Pen',
    category: 'stylos', wood: 'Bubinga', woodEn: 'Bubinga', price: 145, status: 'bientot', featured: false,
    family: 'stylo', engraving: { price: 10, max: 20 },
    image: 'images/products/stylo-bubinga.svg',
    short: 'Brun rosé veiné de rouge, satiné.', shortEn: 'Pinkish brown veined with red, satiny.',
    desc: 'Un stylo tourné dans du bubinga, avec des éléments dorés et un mécanisme fiable. Brun rosé veiné de rouge, satiné. Chaque pièce a son propre dessin.',
    descEn: 'A pen turned from bubinga, with gold-coloured fittings and a reliable mechanism. Pinkish brown veined with red, satiny. Every piece has its own pattern.',
    size: 'Longueur 14 cm · Ø 1,3 cm', sizeEn: 'Length 14 cm · Ø 1.3 cm'
  },
  {
    id: 'porte-cles-bubinga', name: 'Porte-clés Bubinga', nameEn: 'Bubinga Keyring',
    category: 'petits-objets', wood: 'Bubinga', woodEn: 'Bubinga', price: 24, status: 'bientot', featured: false,
    family: 'porte-cles', engraving: { price: 8, max: 12 },
    image: 'images/products/porte-cles-bubinga.svg',
    short: 'Brun rosé veiné de rouge, satiné.', shortEn: 'Pinkish brown veined with red, satiny.',
    desc: 'Un porte-clés tourné dans du bubinga, avec un anneau métallique. Brun rosé veiné de rouge, satiné. Léger, robuste, unique.',
    descEn: 'A keyring turned from bubinga, with a metal ring. Pinkish brown veined with red, satiny. Light, sturdy, one of a kind.',
    size: 'Longueur 6 cm · Ø 2 cm', sizeEn: 'Length 6 cm · Ø 2 cm'
  }
];


/* ---------- ESSENCES DE BOIS (page « Nos bois » et formulaire sur mesure) ----------
   exotic: true = bois exotique.  colors = deux teintes pour le petit échantillon coloré.
   LISTE DE DÉPART : remplacez / complétez avec vos bois réels. */
ZODIA.WOODS = [
  { name: 'Noyer', nameEn: 'Walnut', origin: 'Europe', originEn: 'Europe', colors: ['#7a5238', '#4a2f1e'],
    desc: 'Brun chaud aux veines sombres, un classique du tournage qui se travaille et se polit très bien.', descEn: 'Warm brown with dark grain, a turning classic that works and polishes beautifully.' },
  { name: 'Chêne', nameEn: 'Oak', origin: 'Europe', originEn: 'Europe', colors: ['#d4ad78', '#a98354'],
    desc: 'Clair à doré, avec des rayons bien visibles. Solide et très durable.', descEn: 'Pale to golden, with clearly visible rays. Strong and very durable.' },
  { name: 'Érable', nameEn: 'Maple', origin: 'Europe', originEn: 'Europe', colors: ['#eed5a8', '#d3b77f'],
    desc: 'Très clair, au grain fin et régulier. Parfait pour les pièces lumineuses.', descEn: 'Very pale with a fine, even grain. Perfect for bright pieces.' },
  { name: 'Merisier', nameEn: 'Cherry', origin: 'Europe', originEn: 'Europe', colors: ['#c0683f', '#8f4426'],
    desc: 'Rosé au départ, il rougit et s’approfondit avec le temps.', descEn: 'Pinkish at first, it reddens and deepens over time.' },
  { name: 'Olivier', nameEn: 'Olive wood', origin: 'Méditerranée', originEn: 'Mediterranean', colors: ['#b08d52', '#6b5230'],
    desc: 'Veines très contrastées, bois dense et décoratif. Chaque pièce est différente.', descEn: 'Bold, contrasting grain in a dense, decorative wood. No two pieces alike.' },
  { name: 'Hêtre', nameEn: 'Beech', origin: 'Europe', originEn: 'Europe', colors: ['#e0c49a', '#c9a679'],
    desc: 'Clair et fin, idéal pour les petits objets et les jouets.', descEn: 'Pale and fine-grained, ideal for small objects and toys.' },
  { name: 'Ébène', nameEn: 'Ebony', origin: 'Afrique, Asie', originEn: 'Africa, Asia', colors: ['#3a302a', '#0f0c0a'], exotic: true,
    desc: 'Noir profond, très dense, qui prend un poli éclatant. Idéal pour les stylos.', descEn: 'Deep black and very dense, taking a brilliant polish. Ideal for pens.' },
  { name: 'Padouk', nameEn: 'Padauk', origin: 'Afrique centrale', originEn: 'Central Africa', colors: ['#d9672c', '#7a2a0e'], exotic: true,
    desc: 'Orange-rouge vif au départ, il fonce peu à peu vers un brun chaud.', descEn: 'Vivid orange-red at first, slowly darkening to a warm brown.' },
  { name: 'Palissandre', nameEn: 'Rosewood', origin: 'Amérique du Sud, Asie', originEn: 'South America, Asia', colors: ['#80503c', '#34190f'], exotic: true,
    desc: 'Brun chocolat aux reflets violacés et aux veines sombres, légèrement parfumé.', descEn: 'Chocolate brown with purplish tones and dark grain, lightly scented.' },
  { name: 'Wengé', nameEn: 'Wenge', origin: 'Afrique centrale', originEn: 'Central Africa', colors: ['#5a3f31', '#1d130e'], exotic: true,
    desc: 'Brun très foncé strié de fines veines noires, au grain marqué.', descEn: 'Very dark brown streaked with fine black veins and a pronounced grain.' },
  { name: 'Zebrano', nameEn: 'Zebrano', origin: 'Afrique centrale', originEn: 'Central Africa', colors: ['#e8cd96', '#4a3320'], exotic: true,
    desc: 'Rayures claires et sombres très contrastées, qui rappellent le pelage du zèbre.', descEn: 'Strongly contrasting pale and dark stripes, like a zebra’s coat.' },
  { name: 'Bubinga', nameEn: 'Bubinga', origin: 'Afrique centrale', originEn: 'Central Africa', colors: ['#c97d57', '#62321f'], exotic: true,
    desc: 'Brun rosé veiné de rouge, à l’aspect satiné.', descEn: 'Pinkish brown veined with red, with a satiny look.' }
];

/* ---------- AVIS CLIENTS (à remplacer par de vrais avis ; rating = note de 1 à 5, facultatif) ---------- */
ZODIA.AVIS = [
  { text: 'Magnifique travail, la qualité est exceptionnelle.', textEn: 'Beautiful work, the quality is exceptional.', author: 'Julien D.' }
];

/* ---------- ÉVÉNEMENTS : marchés, expositions… (les dates passées passent dans « rendez-vous passés ») ----------
   Exemple à copier :
   { from: '2027-05-15', to: '2027-05-16', title: 'Marché des créateurs', titleEn: 'Makers’ market', place: 'Valenciennes', placeEn: 'Valenciennes', note: 'Stand 12, de 10 h à 18 h', noteEn: 'Stand 12, 10 am – 6 pm' } */
ZODIA.EVENEMENTS = [];

/* ---------- ATELIERS D'INITIATION (sessions réservables) ----------
   Exemple : { date: '2027-06-12', title: 'Initiation au tournage', titleEn: 'Intro to woodturning', time: '14 h – 17 h', timeEn: '2 pm – 5 pm', places: 4, price: 80, place: 'À l’atelier', placeEn: 'At the workshop' } */
ZODIA.ATELIERS = [];

/* ---------- GALERIE (déposer vos photos dans images/galerie/ puis les lister ici) ----------
   Les images ci-dessous sont des illustrations temporaires.
   Pour une VIDÉO : ajouter  video: 'images/galerie/ma-video.mp4'  (src = image d'aperçu de la vidéo).
   Exemple : { src: 'images/galerie/tournage.jpg', video: 'images/galerie/tournage.mp4', alt: 'Tournage d’un bol', altEn: 'Turning a bowl' } */
ZODIA.GALERIE = [
  { src: 'images/products/bol-chene-blanc.svg', alt: 'Bol en chêne tourné', altEn: 'Turned oak bowl' },
  { src: 'images/products/stylo-prestige-noyer.svg', alt: 'Stylo en noyer', altEn: 'Walnut pen' },
  { src: 'images/products/vase-olivier.svg', alt: 'Vase en olivier', altEn: 'Olive wood vase' },
  { src: 'images/products/plateau-apero-erable.svg', alt: 'Plateau en érable', altEn: 'Maple platter' },
  { src: 'images/products/boite-bijoux-chene.svg', alt: 'Boîte à bijoux en chêne', altEn: 'Oak jewellery box' },
  { src: 'images/products/stylo-premium-merisier.svg', alt: 'Stylo en merisier', altEn: 'Cherry pen' },
  { src: 'images/products/toupie-hetre.svg', alt: 'Toupie en hêtre', altEn: 'Beech spinning top' },
  { src: 'images/products/porte-cles-chene.svg', alt: 'Porte-clés en chêne', altEn: 'Oak keyring' }
];

/* ---------- OUTILS (ne pas modifier) ---------- */
ZODIA.formatPrice = function (n) {
  return new Intl.NumberFormat(ZODIA.lang === 'en' ? 'en-IE' : 'fr-FR', { style: 'currency', currency: 'EUR' }).format(n);
};
ZODIA.getProduct = function (id) {
  return ZODIA.PRODUCTS.find(function (p) { return p.id === id; });
};
ZODIA.getWood = function (name) {
  return ZODIA.WOODS.find(function (w) { return w.name === name; });
};
ZODIA.getCategory = function (id) {
  return ZODIA.CATEGORIES.find(function (c) { return c.id === id; });
};
ZODIA.categoryLabel = function (id) {
  var c = ZODIA.getCategory(id);
  return c ? ZODIA.pick(c, 'label') : id;
};
ZODIA.isVitrine = function () { return ZODIA.CONFIG.mode === 'vitrine'; };
ZODIA.isBuyable = function (p) { return !ZODIA.isVitrine() && (p.status === 'disponible' || p.status === 'unique'); };
ZODIA.normalize = function (s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
};
