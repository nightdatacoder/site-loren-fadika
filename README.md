# Site de Maître Loren Fadika

Site vitrine en **Django + Wagtail** (CMS Python) avec **Tailwind CSS v4**, pensé mobile first.
Maître Fadika modifie elle-même ses textes, photos, coordonnées et publie ses actualités depuis `/admin/`.

## Voir le site sans rien installer

Ouvrir `apercu/index.html` dans un navigateur (double-clic). C'est une copie statique de toutes les pages, avec les animations. Le formulaire de contact n'envoie rien dans cet aperçu.

Droits des photos, dessins, polices et bibliothèques : voir `DROITS-ET-LICENCES.md`.

## Lancer le site en local (Windows, macOS ou Linux)

Prérequis : Python 3.12 ou plus.

```bash
python -m venv .venv
# Windows : .venv\Scripts\activate      macOS/Linux : source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_site          # crée toutes les pages avec les textes et les photos
python manage.py createsuperuser    # compte pour se connecter à /admin/
python manage.py runserver
```

Puis ouvrir http://localhost:8000 (site) et http://localhost:8000/admin/ (administration).

`python manage.py seed_site --reset` supprime et recrée toutes les pages (à n'utiliser qu'avant la mise en ligne).

## Modifier le style (Tailwind)

Le CSS compilé `fadika/static/css/site.css` est déjà fourni : **aucune installation de Node n'est nécessaire** pour déployer.
Pour modifier le design, télécharger l'exécutable autonome Tailwind v4
(https://github.com/tailwindlabs/tailwindcss/releases, fichier `tailwindcss-windows-x64.exe`, `-macos-arm64` ou `-linux-x64`), le placer à la racine sous le nom `tailwindcss`, puis :

```bash
./tailwindcss -i fadika/static_src/site.css -o fadika/static/css/site.css --watch     # pendant le travail
./tailwindcss -i fadika/static_src/site.css -o fadika/static/css/site.css --minify    # avant de livrer
```

Couleurs et polices (Unbounded pour les titres, Archivo pour le texte) sont dans le bloc `@theme` de `fadika/static_src/site.css`. Les polices sont auto-hébergées (licences OFL fournies) : aucun appel à Google, conforme RGPD.

## Mise en ligne

Le projet fonctionne chez tout hébergeur qui accepte Python. Variables d'environnement :

| Variable | Exemple | Obligatoire |
|---|---|---|
| `SECRET_KEY` | longue chaîne aléatoire | oui |
| `ALLOWED_HOSTS` | `lorenfadika-avocat.fr,www.lorenfadika-avocat.fr` | oui |
| `SITE_URL` | `https://lorenfadika-avocat.fr` | oui |
| `DATABASE_URL` | `postgres://…` (sinon SQLite) | conseillé |
| `MEDIA_ROOT` | dossier persistant pour les photos envoyées | si disque éphémère |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `DEFAULT_FROM_EMAIL` | SMTP de l'adresse fdkconseil.fr | pour recevoir le formulaire par mail |

- **Render / Railway** : commande de build `./build.sh`, commande de démarrage `gunicorn fadika.wsgi:application --bind 0.0.0.0:$PORT`. Ajouter une base PostgreSQL et un disque persistant monté sur `MEDIA_ROOT`.
- **Heroku-like** : le `Procfile` est prêt.
- **Docker / VPS** : `docker build -t fadika . && docker run -p 8000:8000 --env-file .env fadika`.
- **Hébergement mutualisé (o2switch, etc.)** : créer une application Python (Setup Python App) pointant sur `fadika/wsgi.py`, puis lancer les commandes de `build.sh`.

Après le premier déploiement : `python manage.py createsuperuser`, puis dans l'admin, *Paramètres > Sites* : mettre le vrai nom de domaine.

Les messages du formulaire de contact sont toujours enregistrés dans l'admin (*Formulaires*), même sans SMTP.

## Ce que Maître Fadika peut faire seule dans `/admin/`

- **Paramètres > Coordonnées du cabinet** : email, téléphone, lien de rendez-vous, adresse, zone d'intervention, Instagram, LinkedIn. Le bouton WhatsApp est désactivé par défaut : cocher « Afficher le bouton WhatsApp » une fois le numéro vérifié.
- **Pages** : modifier tous les textes, photos (avec point focal), listes de domaines d'intervention et « Pour qui ».
- **Accueil** : grand titre (chaque partie séparée par une virgule passe à la ligne), section « Et si nous faisions connaissance ? » (titre, texte, photo horizontale), étapes de la méthode, expertises affichées (la première en grille d'univers, les autres dans « Au-delà de la création »).
- **Actualités > Ajouter une sous-page > Article** : publier un article (date, catégorie, image, texte).
- **Ajouter un secteur** : sous *Expertises > Propriété intellectuelle* (ou une famille sous *Expertises*), choisir une illustration parmi les 15 fournies et une disposition (à côté, bandeau, milieu de page ou aucune).
- **Pages Mentions légales et Confidentialité** : compléter les informations manquantes.
- **Formulaires** : lire et exporter les demandes reçues.

## Direction artistique (v6, « portfolio »)

Grande typographie géométrique (Unbounded pour les titres, Archivo pour le texte, licence OFL, auto-hébergées), bandeau défilant des univers (mots modifiables dans l'admin, coupé si le visiteur demande à réduire les animations), catalogue des expertises en cartes photo nettes, À propos en composition centrale. Couleurs de la charte : lie-de-vin et rose pâle.

Les photos des univers viennent de la bibliothèque gratuite d'Unsplash (pas d'Unsplash+) : usage commercial permis, sans attribution obligatoire. Les dessins de la méthode sont dans le domaine public (CC0). Sources, preuves et liste complète dans `DROITS-ET-LICENCES.md`.

## Adresses des pages

`/`, `/a-propos/`, `/expertises/` (et `/expertises/propriete-intellectuelle/<secteur>/`), `/honoraires/`, `/actualites/`, `/contact/`, `/mentions-legales/`, `/confidentialite/`, plus `/sitemap.xml` et `/robots.txt`.

## Structure

```
cabinet/                       application : modèles de pages, illustrations SVG, commande seed_site
  models.py                    Accueil, À propos, Domaine, Honoraires, Contact, Actualités, Article, Page simple
  templates/cabinet/           gabarits des pages
  templates/illus/             15 dessins au trait codés à la main en SVG (aucun rendu IA, aucun droit de tiers)
fadika/templates/base.html     en-tête, menu mobile, pied de page
fadika/static_src/site.css     source Tailwind (thème, composants)
seed/photos/                   photos du shooting importées par seed_site
```

## À compléter avant la mise en ligne

- Mentions légales : SIRET, assurance RCP, coordonnées du médiateur de la consommation, hébergeur.
- Confidentialité : durées de conservation des données du formulaire.
- Nom de domaine et adresse d'envoi des emails.
- WhatsApp : vérifier le numéro, puis activer le bouton dans les paramètres.
- Avis clients : prévus pour une seconde étape.


## Direction v11 (« générique »)

- Premier écran : bandes de cinéma qui s'ouvrent, photo plein cadre, nom en générique ; sur ordinateur, au défilement, la photo se range à droite et la composition éditoriale apparaît (épinglage GSAP). Sur mobile : générique plein écran puis composition en dessous.
- Palette en trois tons : blanc, lie-de-vin profond (`--color-accent-dark`), sombre `#1f1519` (galeries, pied de page). Pas de fond rose derrière les photos.
- Système commun : en-tête de page (`inc/entete.html`), grille de vignettes (`inc/grille_vignettes.html`, `inc/vignette.html`), plan large 21:9 (`inc/plan_large.html`), grandes lignes typographiques (maîtres-mots, modalités d'honoraires).
- Transitions entre les pages : rideau lie-de-vin (`[data-rideau]`, Web Animations API), désactivé si le visiteur réduit les animations.
- Curseur carré et micro-interactions (ordinateur, souris uniquement). Barre « Prendre rendez-vous / WhatsApp » propre au mobile.

## Animations (v8)

- Défilement doux : Lenis 1.3 (licence MIT, `fadika/static/js/vendor/lenis.min.js`).
- Animations au défilement : GSAP 3 + ScrollTrigger (licence GSAP « no charge », usage commercial gratuit, `fadika/static/js/vendor/`).
- Effets : nom qui monte lettre par lettre, photo d'accueil qui s'ouvre avec léger parallaxe, bandeau dont la vitesse suit le défilement, manifeste qui se remplit mot par mot, images révélées par le bas, cartes de la méthode qui s'empilent.
- Tout est coupé si le visiteur demande à réduire les animations (réglage système) ou si JavaScript est désactivé : le contenu reste lisible.
- Tout le code d'animation est dans `fadika/static/js/site.js` (deuxième bloc).
