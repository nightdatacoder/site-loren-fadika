# Site de Maître Loren Fadika

Site statique : uniquement du HTML, du CSS et du JavaScript. Aucun serveur ni base de données n'est nécessaire.

## Mettre en ligne

Envoyer **tout le contenu de ce dossier** (sauf `README.md`, `DROITS-ET-LICENCES.md` et le PDF des images, qui sont facultatifs) à la racine de l'hébergement. La page d'accueil est `index.html`.

- `.htaccess` sert la page `404.html` sur les hébergements Apache (dont Hostinger, où le site est hébergé : tout déposer dans `public_html`). Netlify, Vercel et GitHub Pages utilisent `404.html` d'eux-mêmes.
- Le domaine indiqué dans les balises de partage, `sitemap.xml` et `robots.txt` est `https://fdkconseil.fr`. Si le site est sur une autre adresse, remplacer cette adresse dans tous les fichiers.

## Ce qui a changé par rapport à la version Django

- Plus d'administration : les textes se modifient directement dans les fichiers HTML.
- Le formulaire de contact ouvre la messagerie du visiteur avec le message déjà rempli, adressé à loren@fdkconseil.fr. Pour un envoi direct depuis la page, il faudra brancher un service de formulaire (Formspree, Web3Forms…).
- Calendly, l'e-mail et WhatsApp fonctionnent comme avant.

La version Django et Wagtail est conservée dans la branche `version-django`.
