# Droits, licences et vérifications : site de Maître Loren Fadika

Vérifié le 19 décembre 2026. Chaque élément du site est listé ici, avec sa source et la preuve de sa licence.

## En résumé

| Élément | Licence | Usage commercial | Mention obligatoire | Coût |
|---|---|---|---|---|
| 13 photos d'ambiance (Unsplash) | Licence Unsplash | Oui | Non | Gratuit |
| 4 dessins de la méthode (Open Doodles) | CC0 1.0 (domaine public) | Oui | Non | Gratuit |
| Polices Unbounded et Archivo | SIL Open Font License 1.1 | Oui | Non (fichier de licence fourni) | Gratuit |
| GSAP 3 et ScrollTrigger (animations) | Licence standard GSAP « sans frais » | Oui | Non | Gratuit |
| Lenis (défilement doux) | MIT | Oui | Garder le fichier de licence (fourni) | Gratuit |
| Django, Wagtail, Tailwind CSS | BSD / MIT | Oui | Non | Gratuit |
| 5 photos de Loren (shooting) | Droits du photographe | **À confirmer avec Loren** | Selon son contrat | Déjà payé par elle |

**Un seul point reste à confirmer, et il ne dépend pas de nous :** les photos de Loren viennent de son shooting. Le contrat avec son photographe doit autoriser leur usage sur son site professionnel. C'est presque toujours le cas pour un shooting commandé dans ce but, mais il faut qu'elle le confirme.

## 1. Photos d'ambiance : Unsplash

**Ce que dit la licence** (https://unsplash.com/license, en français : https://unsplash.com/fr/licence) : Unsplash accorde une licence « irrévocable, non exclusive, mondiale » pour télécharger, copier, modifier, distribuer et utiliser les images, gratuitement, à des fins commerciales ou non, sans demander la permission au photographe et sans obligation de le citer. La seule interdiction écrite : rassembler des photos Unsplash pour créer un service concurrent d'Unsplash. Ce n'est pas notre cas.

**Preuve que ce sont bien des photos gratuites, pas Unsplash+ (payant) :**
- Toutes les photos du site sont servies depuis l'adresse `images.unsplash.com/photo-…`, celle de la bibliothèque gratuite.
- Les photos Unsplash+ payantes sont servies depuis une autre adresse, `plus.unsplash.com/premium_photo-…`, et leur page indique « Licensed under the Unsplash+ License ». Nous l'avons constaté le 19/12/2026 sur une photo Unsplash+ (unsplash.com/photos/close-up-of-a-clothing-rack-TWVpJQt18q4), que nous avons donc écartée.
- Le 19/12/2026, chaque adresse ci-dessous a été retéléchargée et comparée à l'image du site : les 13 correspondent.

**Précaution supplémentaire :** la licence Unsplash couvre le droit d'auteur du photographe, pas les marques, les œuvres d'art ou les personnes visibles sur une photo. Nous avons donc retiré toute photo qui montrait un visage reconnaissable, une œuvre d'un tiers, une marque ou une inscription :
- tableaux exposés (œuvres de tiers) → remplacés par une palette et des pinceaux ;
- écran montrant Instagram et des photos de tiers → remplacé par un anneau lumineux ;
- tribunal américain avec son inscription → remplacé par une salle d'audience vide ;
- portrait de mode au visage reconnaissable → remplacé le 19/12/2026 par des vêtements sur un portant (page : unsplash.com/photos/assorted-garments-hanging-on-rack-0g2QhVhC2K8, indiquée « Free to use under the Unsplash License »).

- personne au casque dont la page d'origine n'a pas pu être retrouvée → remplacée le 23/12/2026 (page : unsplash.com/photos/person-wearing-headphones-from-behind-l16OjjNeGYk).

La liste avec le lien de la page d'origine et l'auteur de chaque photo est dans `Images-du-site-provenance-et-licences.pdf`.

Les personnes qui restent sont de dos, en silhouette ou cachées : aucun visage n'est identifiable.

| Univers | Photo | Adresse d'origine |
|---|---|---|
| Influence & publicité | Tournage de contenu sur trépied (photographe : Ben Iwara) | https://images.unsplash.com/photo-1764013003144-2e367f91c690 |
| Audiovisuel & cinéma | Clap de tournage | https://images.unsplash.com/photo-1485846234645-a62644f84728 |
| Musique | Micro de studio | https://images.unsplash.com/photo-1531651008558-ed1740375b39 |
| Édition littéraire | Pile de livres | https://images.unsplash.com/photo-1519682337058-a94d519337bc |
| Marques | Boîtes neutres | https://images.unsplash.com/photo-1595246007497-15e0ed4b8d96 |
| Spectacle vivant | Silhouettes devant un rideau | https://images.unsplash.com/photo-1503095396549-807759245b35 |
| Arts graphiques et plastiques | Palette et pinceaux | https://images.unsplash.com/photo-1658301720419-d1c963f7993b |
| Mode et luxe | Vêtements sur un portant (photographe : Baylee Gramling) | https://images.unsplash.com/photo-1560869713-885c458366be |
| Représentation d'artistes | Personne de dos au casque (photographe : Georgi Kalaydzhiev) | https://images.unsplash.com/photo-1776779399573-0c19831317df |
| Presse et droit à l'image | Personne cachée derrière un journal | https://images.unsplash.com/photo-1768595408288-22f8215ba8e9 |
| Droit pénal | Salle d'audience vide | https://images.unsplash.com/photo-1711003596872-aa68f08a4b8e |
| Contrats commerciaux | Signature | https://images.unsplash.com/photo-1450101499163-c8848c66ca85 |
| Droit du travail | Documents sur une table | https://images.unsplash.com/photo-1775163024488-e88e4a71179f |

Pour retrouver la page Unsplash d'une photo, coller son adresse dans un navigateur, ou chercher son identifiant « photo-… ». Les fichiers originaux sont dans `seed/unsplash/`.

## 2. Dessins de la section méthode : Open Doodles

| Étape | Dessin |
|---|---|
| 01 Premier échange | Selfie (salut de la main) |
| 02 Proposition tarifée | Reading Side |
| 03 Accompagnement | Plant |
| 04 Défense | Sitting Reading |

- Auteur : Pablo Stanley, collection Open Doodles (https://www.opendoodles.com).
- Licence : CC0 1.0, c'est-à-dire le domaine public. La page https://www.opendoodles.com/about indique que les dessins peuvent être utilisés librement, y compris à des fins commerciales, sans mention. Vérifié le 18/12/2026.
- Texte de la licence CC0 : https://creativecommons.org/publicdomain/zero/1.0/deed.fr
- Les fichiers SVG ont été générés à partir du paquet `react-open-doodles` 1.0.5 (code sous licence MIT, dessins sous CC0), puis recolorés aux couleurs du site.

## 3. Polices

- **Unbounded** (titres) : © The Unbounded Project Authors, SIL Open Font License 1.1. Fichier `fadika/static/fonts/LICENSE-unbounded.txt`.
- **Archivo** (texte) : © The Archivo Project Authors, SIL Open Font License 1.1. Fichier `fadika/static/fonts/LICENSE-archivo.txt`.
- L'OFL autorise l'usage gratuit, y compris commercial, et l'intégration à un site. Seule obligation : ne pas vendre les polices seules. Texte : https://openfontlicense.org
- Les polices sont hébergées sur le site lui-même : aucun appel à Google Fonts, ce qui est conforme au RGPD.

## 4. Bibliothèques

- **GSAP 3 et ScrollTrigger** : licence standard « sans frais » de GSAP (https://gsap.com/community/standard-license/, en vigueur depuis le 30/04/2025). Elle autorise l'usage « sur tout site web », y compris commercial, gratuitement. Seule interdiction : l'utiliser dans un outil de création d'animations sans code qui concurrence Webflow. Ce n'est pas notre cas. La mention de copyright en tête du fichier est conservée.
- **Lenis** : licence MIT, fichier `fadika/static/js/vendor/LICENSE-lenis.txt` conservé.
- **Django** (BSD), **Wagtail** (BSD), **Tailwind CSS** (MIT) : logiciels libres, usage commercial gratuit.

## 5. Photos de Loren

Fichiers 0274, 0275, 0284, 0286 et 0333, issus de son shooting et fournis par elle. **À confirmer avec Loren :** le contrat avec son photographe doit autoriser l'usage sur son site. Si le photographe demande à être crédité, ajouter son nom dans les mentions légales.

## 6. Textes comparés à « Textes du site internet – Maître Loren Fadika.docx »

Tous les textes des pages ont été comparés phrase par phrase à son document.

**Corrigé (remis à ses mots exacts) :**
- Méthode, étape 1 : « Ayant à cœur de rendre le droit accessible, le premier échange entre vous et moi ne donne lieu à aucune facturation. »
- Méthode, étape 2 : « L'objectif de ce premier échange est de comprendre votre demande et de pouvoir vous adresser une proposition tarifée d'intervention. »
- Méthode, étape 3 : « Cette complémentarité me permet de proposer un accompagnement concret, pragmatique au plus près des besoins et des contraintes de mes clients. »
- Carte Droit pénal : « Être défendu avec rigueur et humanité, à chaque étape de la procédure dans toute la France. »

**Retiré (inventé) :** « Propriété intellectuelle et au-delà », « Au-delà de la création » (remplacé par « Autres domaines »), « Une double formation » (remplacé par « Ma double formation »).

**Ajouté parce qu'il figure dans son document :** WhatsApp au 01 84 16 27 62 (bouton sur la page Contact, dans le pied de page et dans la barre mobile).

**Corrections de forme à faire valider :** fautes de frappe corrigées (« à la l'exploitation » → « à l'exploitation », « projets influence » → « projets d'influence », « règlementation » → « réglementation »), listes « Pour qui ? » mises au pluriel et en majuscules.

**Textes de navigation ajoutés (pas du contenu juridique) :** Prendre rendez-vous, Découvrir mon parcours, Univers voisins, Tous les univers, Autres domaines, Défiler, mentions du formulaire. Les mots du bandeau défilant reprennent ses catégories. « France et Afrique de l'Ouest » résume sa phrase « J'accompagne mes clients dans toute la France et en Afrique de l'Ouest ».

**Demandé dans son document mais pas encore fourni :**
- Les avis clients de sa page Google (à anonymiser) : à fournir, rien n'a été inventé.
- Mentions légales (« TBC ») : la page ne contient que ses coordonnées. Il manque SIRET, assurance RCP, médiateur et hébergeur.
- La page Confidentialité contient deux phrases neutres rédigées par nous : à faire valider par Loren.
- Actualités : vide en attendant ses articles (elle pourra les publier depuis l'admin).

