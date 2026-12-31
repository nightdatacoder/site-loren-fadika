# Site de Maître Loren Fadika (Next.js)

Site vitrine en **Next.js 16 (App Router)**, exporté en **site statique** : aucun serveur Node n'est nécessaire en production.

## Commandes

```bash
npm install
npm run dev      # développement sur http://localhost:3000
npm run build    # génère le site statique dans out/
```

## Mise en ligne (Hostinger)

Lancer `npm run build`, puis envoyer **le contenu du dossier `out/`** dans `public_html`. Le fichier `.htaccess` (dans `public/`) sert la page 404.

## Organisation

| Dossier | Contenu |
|---|---|
| `app/` | Une page par dossier (`app/a-propos/page.jsx` = `/a-propos/`). Les balises SEO de chaque page sont dans son `export const metadata`. |
| `app/layout.jsx` | Gabarit commun : `<head>`, en-tête, menu mobile, pied de page, barre mobile, chargement des scripts. |
| `components/` | Blocs partagés : `EnTete`, `MenuMobile`, `PiedDePage`, `BarreMobile`, `Echanger` (bloc « Prendre rendez-vous » en bas des pages), `dessins/` (dessins SVG de l'accueil). |
| `lib/site.js` | Coordonnées (e-mail, téléphone, Calendly, WhatsApp, domaine) et menu principal. |
| `public/static/` | CSS compilé (Tailwind v4), polices, images de l'interface, scripts. |
| `public/media/` | Photos du site. |

## Styles et animations

- Le CSS est le fichier Tailwind déjà compilé `public/static/css/site.css`. Les classes utilisées dans les pages y sont toutes présentes. Pour ajouter de nouvelles classes Tailwind, il faudra brancher Tailwind v4 sur le projet ou écrire le CSS à la main.
- Les animations (GSAP, ScrollTrigger, Lenis) et les comportements (menu mobile, ruban, onglets, formulaire) sont dans `public/static/js/site.js`, chargé par `components/Scripts.jsx` après l'affichage. Les liens internes sont de simples `<a>` (rechargement complet) pour que ces scripts et le rideau de transition fonctionnent sur chaque page.

## Formulaire de contact

Sans serveur, le formulaire de la page Contact ouvre la messagerie du visiteur avec le message rempli (adresse dans `data-mailto`). Pour un envoi direct, brancher un service de formulaire (Formspree, Web3Forms…) ou un script PHP côté Hostinger.

## Domaine

Le domaine utilisé pour les balises canoniques, Open Graph, `sitemap.xml` et `robots.txt` est `https://lorenfadikaavocate.fr` (`lib/site.js` et `public/`).

## Historique

- Branche `main` : la même version en HTML statique, prête à déposer.
- Branche `version-django` : l'ancienne version Django + Wagtail.
