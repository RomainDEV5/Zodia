# Mettre le site en ligne (gratuit)

## 0. Avant tout
Ouvrez `gestion/checklist-mise-en-ligne.html` et traitez ce qui y est listé : coordonnées, photos, informations légales, mode vitrine. **Tant que ce n'est pas fait, ne rendez pas le site public.**

Ce que vous mettez en ligne : **le dossier `site`** (celui qui contient `index.html`). **Pas** le dossier `gestion`.

## 1. Choisir un hébergement

### Option A — Netlify (le plus simple, gratuit)
1. Créez un compte sur netlify.com.
2. Dans « Sites », glissez-déposez le dossier `site`.
3. Le site est en ligne tout de suite sur une adresse du type `nom.netlify.app`.
4. Votre nom de domaine : « Domain management » puis « Add a domain ». Achetez le nom chez OVH, Gandi ou autre (environ 10 à 15 € par an) et suivez les instructions. Le HTTPS (cadenas) est ajouté automatiquement.
5. Le fichier `_headers` active déjà des protections de base.

### Option B — GitHub Pages (gratuit)
1. Créez un dépôt sur github.com et déposez le contenu du dossier `site`.
2. « Settings », « Pages », choisissez la branche principale.
3. Pour un nom de domaine : « Custom domain ».

### Option C — Hébergeur classique (OVH, o2switch, IONOS…)
Envoyez le contenu du dossier `site` par FTP dans le dossier `www` (ou `public_html`). Le fichier `.htaccess` fournit la page 404 et le cache. Activez le certificat HTTPS dans l'espace client, puis décommentez les trois lignes de redirection à la fin de `.htaccess`.

## 2. Remplacer le nom de domaine
Avec la fonction « Chercher / Remplacer dans tous les fichiers » de votre éditeur, remplacez `https://www.atelier-zodia.fr` par votre vraie adresse (pages HTML, `sitemap.xml`, `robots.txt`).

## 3. Recevoir les messages directement
Voir le guide, section « Recevoir les commandes et les messages » (Formspree, gratuit).

## 4. Après la mise en ligne
- Google Search Console : ajoutez votre site et envoyez `sitemap.xml`.
- Fiche Google Business Profile (si vous avez un lieu ou une zone d'activité).
- Testez le lien sur WhatsApp ou Facebook : l'image de partage doit s'afficher.
- Testez le site sur téléphone, en français et en anglais, et envoyez un message de test depuis chaque formulaire.
