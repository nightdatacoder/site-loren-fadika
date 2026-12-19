"""Crée l'arborescence complète du site avec les textes fournis par Maître Fadika.

Usage : python manage.py seed_site            (refuse si le site existe déjà)
        python manage.py seed_site --reset    (supprime et recrée toutes les pages)
"""
from datetime import date
from pathlib import Path

from django.conf import settings
from django.core.files.images import ImageFile
from django.core.management.base import BaseCommand
from wagtail.images.models import Image
from wagtail.models import Page, Site

from cabinet.models import (
    AboutPage,
    ExpertisesIndexPage,
    AboutValue,
    CabinetSettings,
    ContactField,
    ContactPage,
    DomainPage,
    FeeMode,
    FeesPage,
    HomePage,
    LegalPage,
    NewsIndexPage,
)

PHOTOS = Path(settings.BASE_DIR) / "seed" / "photos"
UNSPLASH = Path(settings.BASE_DIR) / "seed" / "unsplash"


def bloc(items, accroche="", titre="", pour_qui=None, intitule="Mes domaines d'intervention", ancre=""):
    return (
        "interventions",
        {
            "titre": titre,
            "ancre": ancre,
            "accroche": accroche,
            "intitule": intitule,
            "items": items,
            "pour_qui": pour_qui or [],
        },
    )


def L(texte):
    """« Producteurs, auteurs, … » -> liste de publics."""
    return [t.strip().rstrip(".") for t in texte.split(",") if t.strip()]


# Ordre : les deux entrées prioritaires (influence, audiovisuel) en tête du portail.
PI_SECTEURS = [
    dict(
        title="Influence & publicité",
        slug="influence-publicite",
        illustration="u-influence",
        disposition="cote",
        accroche="De la stratégie et du brief de campagne à la diffusion des contenus, sécuriser vos projets d'influence et de publicité.",
        items=[
            "Contrats de collaboration entre influenceurs et agences/marques",
            "Contrats d'accompagnement créatif entre agences et marques",
            "Mise en conformité avec la loi et décrets encadrant l'influence commerciale",
            "Contrats d'agent et de management d'influenceurs",
            "Mise en conformité à la réglementation de la publicité (secteurs interdits et secteurs encadrés)",
            "Litiges : impayés, rupture de partenariat, contrefaçon, contenus portant atteinte à votre image, violation d'exclusivité",
            "Etc.",
        ],
        pour_qui="Influenceurs, agences d'influence, agences de communication, managers, marques",
    ),
    dict(
        title="Audiovisuel & cinéma",
        slug="audiovisuel-cinema",
        illustration="u-audiovisuel",
        disposition="bandeau",
        accroche="De l'écriture à l'exploitation, sécuriser chaque étape de la vie d'une œuvre audiovisuelle et cinématographique.",
        items=[
            "Contrats d'auteurs : contrats de commande et de cession de droits, de réalisateur, d'adaptation, d'option",
            "Contrats de coproduction/conventions de co-développement",
            "Contrats d'artistes-interprètes",
            "Contrats de compositeurs",
            "Contrats d'animation",
            "Autorisations de tournage : lieux, cessions de droits à l'image",
            "Mandat de distribution",
            "Formats audiovisuels : acquisition",
            "Vérification de la chaîne de droits et sécurisation des projets",
            "Contrats de travail",
            "Litiges : contrefaçon, rupture de collaboration, non-paiement de rémunérations, précontentieux et contentieux entre coproducteurs",
            "Etc.",
        ],
        pour_qui="Producteurs, auteurs, musiciens, réalisateurs, chaînes de télévision, plateformes",
    ),
    dict(
        title="Musique",
        slug="musique",
        illustration="u-musique",
        disposition="cote",
        accroche="De la composition à l'exploitation, accompagner les acteurs de l'industrie musicale.",
        items=[
            "Contrats d'enregistrement exclusif, de licence, de distribution, de production phonographique",
            "Contrats d'édition musicale",
            "Contrats d'artistes-interprètes",
            "Contrats de commande de musique originale, de composition et de synchronisation",
            "Contrats de management, de booking et de représentation d'artistes",
            "Contrats de spectacle et de production de concerts",
            "Gestion collective et organismes de gestion des droits",
            "Litiges : contrefaçon, manquement contractuel, redditions de comptes, rémunérations impayées, violation d'exclusivité",
            "Etc.",
        ],
        pour_qui="Artistes, auteurs-compositeurs, labels, éditeurs, managers, distributeurs, tourneurs, réalisateurs de clips",
    ),
    dict(
        title="Édition littéraire",
        slug="edition-litteraire",
        illustration="u-edition",
        disposition="milieu",
        accroche="De la commande du manuscrit à sa commercialisation, accompagner et protéger les ouvrages littéraires.",
        items=[
            "Contrats d'édition (papier et numérique)",
            "Contrats de commande, d'illustration, de traduction, de coédition et d'adaptation",
            "Cession et gestion des droits dérivés : adaptation audiovisuelle",
            "Autoédition et édition à compte d'auteur",
            "Reddition des comptes, suivi des ventes et des redevances",
            "Résiliation du contrat d'édition, récupération des droits, manquement de l'éditeur ou de l'auteur à ses obligations",
            "Contrats d'agent littéraire et de représentation d'auteurs",
            "Protection des œuvres, des titres, des personnages et des univers",
            "Litiges : plagiat, contrefaçon, atteinte au droit moral, défaut de paiement",
            "Etc.",
        ],
        pour_qui="Auteurs, illustrateurs, traducteurs, maisons d'édition, agents littéraires",
    ),
    dict(
        title="Marques",
        slug="marques",
        illustration="u-marques",
        disposition="milieu",
        accroche="Constituer et protéger un actif immatériel de votre activité.",
        items=[
            "Recherches d'antériorité et analyse de disponibilité d'un nom, d'un logo, d'un slogan",
            "Définition de la stratégie de dépôt de la marque",
            "Protection des pseudonymes, noms d'artistes, noms de formats, titres d'œuvres",
            "Contrats de cession, de licence, de coexistence et de franchise de marque",
            "Surveillance et défense : oppositions, mises en demeure, actions en contrefaçon, en nullité ou en déchéance",
        ],
        pour_qui="Entrepreneurs de tous horizons",
    ),
    dict(
        title="Spectacle vivant",
        slug="spectacle-vivant",
        illustration="u-spectacle",
        disposition="bandeau",
        accroche="Du texte à la scène, sécuriser vos créations et représentations.",
        items=[
            "Droits d'auteur sur les textes, mises en scène, chorégraphies, compositions et créations visuelles ou sonores du spectacle",
            "Contrats de commande, de cession et d'adaptation d'une œuvre pour la scène",
            "Contrats d'artistes-interprètes et d'engagement des équipes artistiques et techniques",
            "Contrats de production, de coproduction, de coréalisation et de tournée",
            "Contrats de cession du droit d'exploitation d'un spectacle et contrats avec les salles, théâtres et festivals",
            "Captation, enregistrement et diffusion d'un spectacle/concert",
            "Structuration de la compagnie ou de la société de production : association, société, statut d'entrepreneur de spectacles",
            "Litiges : plagiat, atteinte au droit moral, rupture de collaboration, annulation de représentations, impayés",
            "Etc.",
        ],
        pour_qui="Compagnies de théâtre et de danse, metteurs en scène, chorégraphes, comédiens, humoristes, producteurs et tourneurs, festivals, lieux de représentation",
    ),
    dict(
        title="Arts graphiques et plastiques",
        slug="arts-graphiques-plastiques",
        illustration="u-arts",
        disposition="cote",
        accroche="De l'art à la galerie, protéger les œuvres et leur exposition.",
        items=[
            "Contrats de commande d'œuvres, d'illustrations, de visuels et de créations graphiques",
            "Relations avec les galeries : dépôt, vente, représentation, exposition, prêt d'œuvres",
            "Vente d'œuvres originales et droit de suite",
            "Contrats d'exploitation des œuvres (produits dérivés, collaborations, licences)",
            "Contrats d'agent et de représentation d'artistes graphiques et plastiques",
            "Protection du droit moral",
            "Intelligence artificielle et création",
            "Statut de l'artiste-auteur et structuration de son activité",
            "Litiges : contrefaçon, utilisation non autorisée, impayés",
            "Etc.",
        ],
        pour_qui="Peintres, sculpteurs, photographes, illustrateurs, designers graphiques, galeries, collectionneurs, architectes",
    ),
    dict(
        title="Mode et luxe",
        slug="mode-luxe",
        illustration="u-mode",
        disposition="milieu",
        accroche="De la création à la commercialisation, protéger les savoir-faire et stratégies commerciales des acteurs de la mode et du luxe.",
        intro="<p>J'accompagne les créateurs indépendants, les maisons, les marques de mode, de maroquinerie, de joaillerie et de cosmétique, ainsi que les agences, les créateurs de contenus et les égéries qui travaillent avec elles.</p>",
        items=[
            "Protection des créations : droit d'auteur, dessins et modèles, marques, logos",
            "Stratégie de marque",
            "Contrats avec les ateliers, fabricants, sous-traitants et fournisseurs",
            "Contrats avec les influenceurs, égéries, mannequins et prestataires",
            "Distribution, vente en ligne, marketplaces et revente",
            "Lutte contre la contrefaçon et les imitations : mises en demeure, saisies, actions en justice, actions auprès des plateformes",
            "Litiges : contrefaçon, parasitisme, concurrence déloyale, rupture de collaboration, impayés",
            "Etc.",
        ],
        pour_qui="Créateurs et stylistes, égéries, mannequins, marques, agences",
    ),
    dict(
        title="Représentation d'artistes, d'auteurs et d'influenceurs",
        slug="representation",
        illustration="u-representation",
        disposition="cote",
        accroche="Un agent qui est un professionnel du droit, à vos côtés, au quotidien, pour accompagner votre développement.",
        intro="<p>J'accompagne les artistes, les auteurs et les influenceurs en qualité d'agent dans tous les secteurs artistiques en portant votre voix et vos intérêts auprès des producteurs, des éditeurs, des labels, des marques et des agences.</p>",
        intitule="Ma mission",
        items=[
            "Comprendre votre projet, vos objectifs et vos limites",
            "Identifier et rechercher les opportunités de collaboration",
            "Négocier et rédiger vos contrats",
            "Suivre l'exécution des contrats, les paiements et les redditions de comptes",
            "Accompagner la structuration de votre activité : statut, société, protection de votre nom et de votre image",
            "Rester présente aux moments clés : première signature, renégociation, changement de partenaire, sortie de contrat",
        ],
        pour_qui="Auteurs, scénaristes, réalisateurs, auteurs-compositeurs, artistes-interprètes, illustrateurs, influenceurs",
    ),
]

DOMAINES = [
    dict(
        title="Droit de la presse et droit à l'image",
        slug="presse-image",
        illustration="presse",
        disposition="cote",
        accroche="Protéger votre réputation, votre image et votre vie privée.",
        contenu=[
            bloc(
                [
                    "Droit à l'image : obtention d'autorisations préalables, demande de retrait de contenus",
                    "Respect de la vie privée",
                    "Atteintes réputationnelles : diffamation, injures, dénigrement",
                    "Droit de réponse et droit à l'oubli",
                ],
                pour_qui=L("Victimes d'atteintes à leur image et à leur réputation, personnalités publiques, journalistes et médias"),
            )
        ],
    ),
    dict(
        title="Droit pénal",
        slug="droit-penal",
        illustration="penal",
        disposition="aucun",
        accroche="",
        phrase_carte="Être défendu avec rigueur et humanité, à chaque étape de la procédure dans toute la France.",
        contenu=[
            bloc(
                [
                    "Assistance en garde à vue et en audition libre",
                    "Défense devant les juridictions de jugement",
                    "Assistance pendant l'instruction et l'enquête",
                    "Comparution immédiate, composition pénale, comparution sur reconnaissance préalable de culpabilité (CRPC)",
                    "Application des peines et aménagements de peine",
                    "Etc.",
                ],
                titre="Auteur d'une infraction",
                ancre="auteur",
                accroche="Être défendu avec rigueur et humanité, à chaque étape de la procédure dans toute la France.",
            ),
            bloc(
                [
                    "Dépôt de plainte, constitution de partie civile",
                    "Accompagnement dans le cadre des auditions et confrontations",
                    "Chiffrage du préjudice",
                    "Représentation des victimes à l'audience",
                    "Etc.",
                ],
                titre="Victime d'une infraction",
                ancre="victime",
                accroche="Faire entendre la voix des victimes à chaque étape de la procédure.",
            ),
        ],
    ),
    dict(
        title="Contrats commerciaux",
        slug="contrats-commerciaux",
        illustration="contrats",
        disposition="milieu",
        accroche="Des contrats protecteurs pour sécuriser votre activité.",
        contenu=[
            bloc(
                [
                    "Contrats de prestation de services et de sous-traitance",
                    "Contrats de distribution, de licence et de partenariat",
                    "Conditions générales de vente, de service et d'utilisation",
                    "Rupture de relations commerciales et litiges contractuels",
                    "Recouvrement de créances et gestion des impayés",
                    "Etc.",
                ],
                pour_qui=["Entrepreneurs de tout type de structure"],
            )
        ],
    ),
    dict(
        title="Droit du travail",
        slug="droit-travail",
        illustration="travail",
        disposition="cote",
        accroche="Conseiller et accompagner les salariés et employeurs.",
        contenu=[
            bloc(
                [
                    "Rédaction de contrats de travail : CDI, CDD, CDDU",
                    "Rupture du contrat : licenciement, rupture conventionnelle, démission, prise d'acte",
                    "Obligations de l'employeur en matière de santé et sécurité au travail",
                    "Prévention du risque de requalification des prestataires indépendants",
                    "Harcèlement et discrimination",
                ],
            )
        ],
    ),
]


PHOTOS_EXPERTISES = [
    ("propriete-intellectuelle", "photo_0274", "Loren Fadika, avocate, bras croisés"),
    ("influence-publicite", "influence", "Anneau lumineux (Unsplash)"),
    ("audiovisuel-cinema", "audiovisuel", "Clap de tournage (Unsplash)"),
    ("musique", "musique", "Micro de studio d'enregistrement (Unsplash)"),
    ("edition-litteraire", "edition", "Pile de livres (Unsplash)"),
    ("marques", "marques", "Boîtes d'emballage (Unsplash)"),
    ("spectacle-vivant", "spectacle", "Silhouette sur scène (Unsplash)"),
    ("arts-graphiques-plastiques", "arts", "Palette et pinceaux (Unsplash)"),
    ("mode-luxe", "mode", "Vêtements sur un portant (Unsplash)"),
    ("representation", "representation", "Artiste au casque, en coulisses (Unsplash)"),
    ("presse-image", "presse", "Homme derrière un journal (Unsplash)"),
    ("droit-penal", "penal", "Salle d'audience vide (Unsplash)"),
    ("contrats-commerciaux", "contrats", "Signature d'un document (Unsplash)"),
    ("droit-travail", "travail", "Réunion autour de documents (Unsplash)"),
]


def importer_photo(nom, titre, focal=None, dossier=None):
    existant = Image.objects.filter(title=titre).first()
    if existant:
        return existant
    with open((dossier or PHOTOS) / nom, "rb") as f:
        img = Image(title=titre, file=ImageFile(f, name=nom))
        if focal:
            img.focal_point_x, img.focal_point_y, img.focal_point_width, img.focal_point_height = focal
        img.save()
    return img


class Command(BaseCommand):
    help = "Crée toutes les pages du site avec les textes de Maître Fadika."

    def add_arguments(self, parser):
        parser.add_argument("--reset", action="store_true")

    def handle(self, *args, reset=False, **opts):
        root = Page.get_first_root_node()
        if HomePage.objects.exists():
            if not reset:
                self.stdout.write(self.style.WARNING("Le site existe déjà. Utilisez --reset pour tout recréer."))
                return
            for p in HomePage.objects.all():
                p.delete()
        for p in root.get_children():
            if p.specific_class is Page:
                p.delete()
        root.refresh_from_db()

        photo_accueil = importer_photo(
            "photo_0333.jpg", "Loren Fadika, avocate au Barreau de Paris, debout et souriante", (750, 950, 600, 800)
        )
        photo_apropos = importer_photo(
            "photo_0286_cadre.jpg", "Loren Fadika assise dans son bureau"
        )
        photo_citation = importer_photo(
            "photo_0274_cadre.jpg", "Loren Fadika, avocate, bras croisés"
        )
        photo_formation = importer_photo(
            "photo_0275_cadre.jpg", "Loren Fadika, avocate, debout dans son bureau"
        )
        photo_parcours = importer_photo(
            "photo_0284.jpg", "Loren Fadika assise près de la fenêtre de son bureau", (1100, 600, 500, 600)
        )

        home = root.add_child(
            instance=HomePage(
                title="Accueil",
                slug="accueil",
                seo_title="Loren Fadika, avocate au Barreau de Paris",
                search_description="Loren Fadika, avocate au Barreau de Paris : propriété intellectuelle, droit de la presse et droit à l'image, droit pénal, contrats commerciaux, droit du travail.",
                accroche="Vous défendre, vous conseiller, vous accompagner.",
                photo=photo_accueil,
                seo_image=photo_accueil,
                apropos_intro="La création artistique est une passion pour moi avant de devenir un sujet de droit.",
                apropos_photo=photo_apropos,
                photo_citation=photo_citation,
                photo_parcours=photo_parcours,
                faits=[
                    ("fait", {"libelle": "Barreau", "valeur": "Paris"}),
                    ("fait", {"libelle": "Domaine", "valeur": "Propriété intellectuelle"}),
                    ("fait", {"libelle": "Intervention", "valeur": "France et Afrique de l'Ouest"}),
                    ("fait", {"libelle": "Premier échange", "valeur": "Sans facturation"}),
                ],
                methode=[
                    ("etape", {"titre": "Premier échange", "texte": "Ayant à cœur de rendre le droit accessible, le premier échange entre vous et moi ne donne lieu à aucune facturation."}),
                    ("etape", {"titre": "Proposition tarifée", "texte": "L'objectif de ce premier échange est de comprendre votre demande et de pouvoir vous adresser une proposition tarifée d'intervention."}),
                    ("etape", {"titre": "Accompagnement", "texte": "Cette complémentarité me permet de proposer un accompagnement concret, pragmatique au plus près des besoins et des contraintes de mes clients."}),
                    ("etape", {"titre": "Défense", "texte": "Lorsque le contentieux est inévitable, une défense rigoureuse et engagée."}),
                ],
                apropos_texte=(
                    "<p>Ma double formation en droit et en management, économie et production audiovisuelle me permet "
                    "d'appréhender les projets de mes clients dans toutes leurs dimensions.</p>"
                    "<p>J'accompagne mes clients dans toute la France et en Afrique de l'Ouest, tout particulièrement en Côte d'Ivoire.</p>"
                ),
                contact_texte="Ayant à cœur de rendre le droit accessible, le premier échange entre vous et moi ne donne lieu à aucune facturation.",
            )
        )
        site = Site.objects.filter(is_default_site=True).first()
        if site:
            site.root_page = home
            site.site_name = "Loren Fadika"
            site.save()
        else:
            site = Site.objects.create(hostname="localhost", port=80, root_page=home, is_default_site=True, site_name="Loren Fadika")
        reglages = CabinetSettings.for_site(site)
        reglages.whatsapp_actif = True  # son document : « Écrivez-moi sur WhatsApp -> 01 84 16 27 62 »
        reglages.save()

        # ---- À propos
        about = AboutPage(
            title="À propos",
            slug="a-propos",
            show_in_menus=True,
            accroche="Et si nous faisions connaissance ?",
            photo=photo_apropos,
            photo_parcours=photo_formation,
            seo_image=photo_apropos,
            search_description="Loren Fadika, avocate au Barreau de Paris : un trait d'union entre le droit et les arts, une double formation en droit et en management, économie et production audiovisuelle.",
            introduction=(
                "<p>La création artistique est une passion pour moi avant de devenir un sujet de droit.</p>"
                "<p>J'accompagne mes clients dans toute la France et en Afrique de l'Ouest, tout particulièrement en Côte d'Ivoire.</p>"
            ),
            titre_creation="Un trait d'union entre le droit et les arts",
            texte_creation=(
                "<p>J'ai eu la chance d'apprendre la flûte traversière et l'art dramatique au conservatoire pendant plus de 10 ans. "
                "Lorsque j'ai découvert le droit, j'ai tout de suite eu envie de l'allier à mes passions et il m'a semblé naturel "
                "de tracer un trait d'union entre le droit et les arts.</p>"
            ),
            titre_formation="Ma double formation",
            texte_formation=(
                "<p>Ma double formation en droit et en management, économie et production audiovisuelle me permet d'appréhender "
                "les projets de mes clients dans toutes leurs dimensions. Au-delà de leur environnement juridique, j'en comprends "
                "les enjeux économiques, stratégiques et opérationnels.</p>"
                "<p>Cette complémentarité me permet de proposer un accompagnement concret, pragmatique, au plus près des besoins "
                "et des contraintes de mes clients.</p>"
            ),
        )
        about.valeurs = [
            AboutValue(titre="Proximité", texte="Une avocate accessible et disponible."),
            AboutValue(titre="Clarté", texte="Des explications simples, sans jargon juridique inutile, et des honoraires annoncés à l'avance."),
            AboutValue(titre="Pragmatisme", texte="Des contrats et actes équilibrés et opérationnels."),
            AboutValue(titre="Détermination", texte="Lorsque le contentieux est inévitable, une défense rigoureuse et engagée."),
        ]
        home.add_child(instance=about)

        # ---- Expertises
        expertises = home.add_child(
            instance=ExpertisesIndexPage(title="Expertises", slug="expertises", show_in_menus=True)
        )
        pi = expertises.add_child(
            instance=DomainPage(
                title="Propriété intellectuelle",
                slug="propriete-intellectuelle",
                seo_title="Droit de la propriété intellectuelle",
                illustration="pi",
                disposition="cote",
                accroche="Vos créations ont de la valeur.",
                search_description="Droit de la propriété intellectuelle : audiovisuel et cinéma, influence et publicité, musique, édition littéraire, marques, spectacle vivant, arts graphiques et plastiques, mode et luxe, représentation d'artistes.",
            )
        )
        for sct in PI_SECTEURS:
            contenu = []
            if sct.get("intro"):
                contenu.append(("texte", sct["intro"]))
            contenu.append(
                bloc(sct["items"], pour_qui=L(sct["pour_qui"]), intitule=sct.get("intitule", "Mes domaines d'intervention"))
            )
            pi.add_child(
                instance=DomainPage(
                    title=sct["title"],
                    slug=sct["slug"],
                    illustration=sct["illustration"],
                    disposition=sct["disposition"],
                    accroche=sct["accroche"],
                    search_description=sct["accroche"],
                    contenu=contenu,
                )
            )

        familles = [pi]
        for d in DOMAINES:
            familles.append(
                expertises.add_child(
                    instance=DomainPage(
                        title=d["title"],
                        slug=d["slug"],
                        illustration=d["illustration"],
                        disposition=d["disposition"],
                        accroche=d["accroche"],
                        phrase_carte=d.get("phrase_carte", ""),
                        search_description=d.get("phrase_carte") or d["accroche"],
                        contenu=d["contenu"],
                    )
                )
            )
        home.domaines = [("domaine", p) for p in familles]
        # Photos libres de droits (Unsplash), dans seed/unsplash
        for slug, nom, titre in PHOTOS_EXPERTISES:
            pg = DomainPage.objects.get(slug=slug)
            if nom.startswith("photo_"):
                pg.photo = importer_photo(nom + ".jpg", titre)
            else:
                pg.photo = importer_photo(nom + ".jpg", titre, None, UNSPLASH)
            pg.save_revision().publish()
        home.univers_page = pi
        def P(*slugs):
            return [DomainPage.objects.get(slug=x) for x in slugs]
        home.profils = [
            ("profil", {"libelle": "Je suis artiste ou auteur", "texte": "", "pages": P("musique", "edition-litteraire", "arts-graphiques-plastiques", "spectacle-vivant", "representation")}),
            ("profil", {"libelle": "Je suis créateur de contenu", "texte": "", "pages": P("influence-publicite", "representation", "presse-image")}),
            ("profil", {"libelle": "Je représente une marque ou une agence", "texte": "", "pages": P("marques", "influence-publicite", "mode-luxe", "contrats-commerciaux")}),
            ("profil", {"libelle": "Je travaille dans l'audiovisuel", "texte": "", "pages": P("audiovisuel-cinema", "musique", "spectacle-vivant", "droit-travail")}),
            ("profil", {"libelle": "Je suis entrepreneur", "texte": "", "pages": P("contrats-commerciaux", "marques", "droit-travail")}),
        ]
        home.univers_illustration = "influence"
        home.save_revision().publish()

        # ---- Honoraires
        fees = FeesPage(
            title="Honoraires",
            slug="honoraires",
            show_in_menus=True,
            search_description="Honoraires : premier échange non facturé, forfait, abonnement mensuel, temps passé, commission.",
            intro=(
                "<p>Ayant à cœur de rendre le droit accessible, le premier échange entre vous et moi ne donne lieu à aucune facturation.</p>"
                "<p>L'objectif de ce premier échange est de comprendre votre demande et de pouvoir vous adresser une proposition tarifée d'intervention.</p>"
            ),
        )
        fees.modalites = [
            FeeMode(titre="Forfait", texte="Pour des honoraires fixes permettant une prévisibilité de vos dépenses."),
            FeeMode(titre="Abonnement mensuel", texte="Pour un accès régulier au quotidien à mon accompagnement."),
            FeeMode(titre="Honoraires au temps passé", texte="Pour les dossiers dont l'ampleur est difficile à évaluer."),
            FeeMode(titre="Commission", texte="Pour la représentation d'artistes, d'auteurs et de créateurs de contenus, dans les conditions fixées par le contrat de représentation."),
        ]
        home.add_child(instance=fees)

        # ---- Actualités
        home.add_child(
            instance=NewsIndexPage(title="Actualités", slug="actualites", show_in_menus=True)
        )

        # ---- Contact
        contact = ContactPage(
            title="Contact",
            slug="contact",
            show_in_menus=True,
            seo_title="Contact et prise de rendez-vous",
            accroche="Parlons de votre besoin ou de votre situation",
            intro="Pour toute demande d'intervention :",
            to_address="loren@fdkconseil.fr",
            from_address=settings.DEFAULT_FROM_EMAIL,
            subject="Nouvelle demande depuis le site",
            search_description="Contacter Loren Fadika, avocate au Barreau de Paris : rendez-vous en ligne, e-mail, formulaire. 222 rue du Faubourg Saint-Honoré, 75008 Paris.",
        )
        contact.form_fields = [
            ContactField(sort_order=0, label="Nom", field_type="singleline", required=True),
            ContactField(sort_order=1, label="Prénom", field_type="singleline", required=True),
            ContactField(sort_order=2, label="E-mail", field_type="email", required=True),
            ContactField(sort_order=3, label="Téléphone", field_type="singleline", required=False),
            ContactField(sort_order=4, label="Objet de la demande", field_type="multiline", required=True, help_text="Quelques mots suffisent."),
        ]
        home.add_child(instance=contact)

        # ---- Pages légales : uniquement des informations fournies par la cliente.
        home.add_child(
            instance=LegalPage(
                title="Mentions légales",
                slug="mentions-legales",
                corps=(
                    "<h2>Éditrice du site</h2>"
                    "<p>Loren Fadika, avocate au Barreau de Paris.<br>222 rue du Faubourg Saint-Honoré, 75008 Paris.<br>"
                    "E-mail : loren@fdkconseil.fr. Téléphone : 01 84 16 27 62.</p>"
                ),
            )
        )
        home.add_child(
            instance=LegalPage(
                title="Confidentialité",
                slug="confidentialite",
                corps=(
                    "<p>Les informations transmises par le formulaire de contact servent uniquement à répondre à votre demande.</p>"
                    "<p>Pour toute question sur vos données : loren@fdkconseil.fr.</p>"
                ),
            )
        )
        self.stdout.write(self.style.SUCCESS("Site créé : %d pages." % home.get_descendants().count()))
