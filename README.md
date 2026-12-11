# L'Atelier Zodia — site de tournage sur bois

Site statique (HTML, CSS, JavaScript) : rien à installer. Ouvrez `index.html` dans un navigateur pour le voir, ou envoyez ce dossier tel quel chez n'importe quel hébergeur.

**Pour la mise en ligne, lisez `PUBLIER.md`. Pour le faire vivre, ouvrez `gestion/GUIDE-UTILISATION.html` (dossier livré à côté de celui-ci).**

## Pages

| Page | Rôle |
|---|---|
| `index.html` | Accueil : présentation, collections, sélection, avis, liste d'attente |
| `boutique.html`, `produit.html?id=…` | Boutique filtrable et fiches produit (photos, gravure, choix du bois, favoris) |
| `bois.html` | Les essences de bois, locales et exotiques |
| `sur-mesure.html`, `bon-cadeau.html` | Demandes de pièce personnalisée et de bon cadeau |
| `galerie.html` | Photos et vidéos de l'atelier, étapes de fabrication |
| `evenements.html` | Marchés, expositions et ateliers d'initiation (avec inscription) |
| `journal.html`, `article.html?id=…` | Articles de l'atelier (français uniquement) |
| `entretien.html` | Conseils d'entretien, à imprimer ou télécharger (`telechargements/`) |
| `avis.html`, `favoris.html`, `recherche.html`, `panier.html`, `compte.html` | Fonctions client |
| `apropos.html`, `contact.html` | Présentation et contact |
| `mentions-legales.html`, `cgv.html`, `politique-confidentialite.html` | Pages légales (modèles à compléter) |
| `en/` | Version anglaise des pages principales |
| `404.html`, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `sw.js` | Technique : page d'erreur, référencement, site installable sur téléphone |

## Fichiers à connaître

- `js/data.js` : réglages, produits, bois, avis, événements, ateliers, galerie.
- `js/horaires.js` : horaires et fermetures (pied de page).
- `js/journal-data.js` : articles du journal.
- `js/i18n.js` : textes de l'interface en français et en anglais.
- `css/base.css` : couleurs (thème sombre par défaut, thème clair), en-tête, pied de page, animations. `css/pages/` : un fichier par type de page.
- `images/` : logos, produits, galerie, motifs.

## Ce qui est en place

- Responsive (320 px à très grand écran) : zones tactiles de 44 px minimum, barre d'achat fixe sur les fiches produit, barre filtres/tri collée en haut de la boutique, pied de page compact sur téléphone, mode paysage et écrans 4K pris en compte ; thème sombre et clair, animations sobres (désactivées si le visiteur le demande).
- Statuts de pièces (disponible, unique, vendu, bientôt) et **mode vitrine** (`CONFIG.mode`).
- Demande de commande par e-mail (ou directement via Formspree), gravure personnalisée, favoris, code promo `BIENVENUE10`.
- Protection des images contre la copie facile, pas de curseur clignotant dans les textes.
- Référencement : titres et descriptions par page, aperçus de partage, sitemap, données structurées, version anglaise signalée à Google.
- Accessibilité : navigation au clavier, lien d'évitement, contrastes vérifiés dans les deux thèmes, textes alternatifs.

## Limites connues

- Pas de gestion de stock ni d'encaissement automatique : voir le guide (lien de paiement `payUrl`).
- L'espace client est une démonstration (aucun mot de passe vérifié).
- Les polices viennent de Google Fonts (voir le guide pour les héberger vous-même).
- Les produits, prix, dimensions, textes d'exemple, coordonnées, et le domaine `atelier-zodia.fr` sont à remplacer : suivez `gestion/checklist-mise-en-ligne.html`.
