from django.db import models
from django.utils.functional import cached_property
from modelcluster.fields import ParentalKey
from wagtail import blocks
from wagtail.admin.panels import (
    FieldPanel,
    FieldRowPanel,
    InlinePanel,
    MultiFieldPanel,
)
from wagtail.contrib.forms.models import AbstractEmailForm, AbstractFormField
from wagtail.contrib.forms.panels import FormSubmissionsPanel
from wagtail.contrib.settings.models import BaseSiteSetting, register_setting
from wagtail.fields import RichTextField, StreamField
from wagtail.models import Orderable, Page
from wagtail.search import index

ILLUSTRATIONS = [
    ("pi", "Propriété intellectuelle : objets de création"),
    ("audiovisuel", "Audiovisuel : clap et pellicule"),
    ("influence", "Influence : tournage et publication"),
    ("musique", "Musique : vinyle et onde"),
    ("edition", "Édition : livre et plume"),
    ("marques", "Marques : lettre, étiquette, sceau"),
    ("spectacle", "Spectacle vivant : scène et lumière"),
    ("arts", "Arts graphiques : cadre et sculpture"),
    ("mode", "Mode et luxe : patron et ruban"),
    ("representation", "Représentation : lignes qui se rencontrent"),
    ("presse", "Presse et image : article et œil"),
    ("penal", "Pénal : portes et lignes convergentes"),
    ("contrats", "Contrats : feuilles et signature"),
    ("travail", "Travail : espaces et dialogue"),
    ("art-droit", "Art et droit : portée et plume"),
    ("u-influence", "Univers influence (composition)"),
    ("u-audiovisuel", "Univers audiovisuel (composition panoramique)"),
    ("u-musique", "Univers musique (composition)"),
    ("u-edition", "Univers édition (composition)"),
    ("u-marques", "Univers marques (composition)"),
    ("u-spectacle", "Univers spectacle vivant (composition panoramique)"),
    ("u-arts", "Univers arts graphiques (composition)"),
    ("u-mode", "Univers mode et luxe (composition)"),
    ("u-representation", "Univers représentation (composition)"),
    ("parcours", "Parcours : du droit aux arts (sur fond lie-de-vin)"),
]

DISPOSITIONS = [
    ("cote", "Dessin à côté du titre"),
    ("bandeau", "Dessin en bandeau horizontal sous le titre"),
    ("milieu", "Dessin à mi-page, à côté des domaines"),
    ("aucun", "Pas de dessin"),
]

CATEGORIES = [
    ("Propriété intellectuelle", "Propriété intellectuelle"),
    ("Influence & médias", "Influence & médias"),
    ("Presse et image", "Presse et image"),
    ("Pénal", "Pénal"),
    ("Contrats", "Contrats"),
    ("Travail", "Travail"),
    ("Événements", "Événements"),
]

SIMPLE_RICH = ["bold", "italic", "link", "ul", "ol"]




# ---------------------------------------------------------------- réglages
@register_setting(icon="user")
class CabinetSettings(BaseSiteSetting):
    nom = models.CharField("Nom affiché", max_length=80, default="Loren Fadika")
    titre_pro = models.CharField(
        "Titre professionnel", max_length=120, default="Avocate au Barreau de Paris"
    )
    email = models.EmailField(default="loren@fdkconseil.fr")
    telephone = models.CharField("Téléphone", max_length=30, default="01 84 16 27 62")
    whatsapp = models.CharField(
        "Numéro WhatsApp international (chiffres seulement)",
        max_length=20,
        default="33184162762",
        help_text="Format 33XXXXXXXXX, sans + ni espaces. Sert au lien wa.me.",
    )
    whatsapp_actif = models.BooleanField(
        "Afficher le bouton WhatsApp",
        default=False,
        help_text="À cocher seulement après avoir vérifié que le numéro répond bien sur WhatsApp.",
    )
    calendly = models.URLField(
        "Lien de prise de rendez-vous", default="https://calendly.com/loren-fdkconseil"
    )
    adresse = models.TextField(default="222 rue du Faubourg Saint-Honoré\n75008 Paris")
    zone = models.CharField(
        "Zone d'intervention",
        max_length=200,
        blank=True,
        default="Déplacement dans toute la France. Présence régulière en Côte d'Ivoire.",
    )
    instagram = models.URLField(
        blank=True, default="https://www.instagram.com/lorenfadikaavocate/"
    )
    linkedin = models.URLField(blank=True)

    panels = [
        MultiFieldPanel([FieldPanel("nom"), FieldPanel("titre_pro")], "Identité"),
        MultiFieldPanel(
            [
                FieldPanel("email"),
                FieldRowPanel([FieldPanel("telephone"), FieldPanel("whatsapp")]),
                FieldPanel("whatsapp_actif"),
                FieldPanel("calendly"),
                FieldPanel("adresse"),
                FieldPanel("zone"),
            ],
            "Coordonnées",
        ),
        MultiFieldPanel([FieldPanel("instagram"), FieldPanel("linkedin")], "Réseaux sociaux"),
    ]

    class Meta:
        verbose_name = "Coordonnées du cabinet"


# ---------------------------------------------------------------- blocs
class InterventionsBlock(blocks.StructBlock):
    titre = blocks.CharBlock(label="Titre de la partie", required=False)
    ancre = blocks.CharBlock(
        label="Ancre (lien direct)", required=False, help_text="Ex. : victime. Laisser vide si inutile."
    )
    accroche = blocks.TextBlock(label="Accroche", required=False)
    intitule = blocks.CharBlock(label="Intitulé de la liste", default="Mes domaines d'intervention")
    items = blocks.ListBlock(blocks.TextBlock(label="Point"), label="Points")
    pour_qui = blocks.ListBlock(
        blocks.CharBlock(label="Public"),
        label="Pour qui ?",
        required=False,
        default=[],
        help_text="Laisser vide si le texte ne prévoit pas de publics.",
    )

    class Meta:
        icon = "list-ul"
        label = "Domaines d'intervention"
        template = "cabinet/blocks/interventions.html"


class TexteBlock(blocks.RichTextBlock):
    class Meta:
        icon = "pilcrow"
        label = "Texte"
        template = "cabinet/blocks/texte.html"


# ---------------------------------------------------------------- pages
class BasePage(Page):
    seo_image = models.ForeignKey(
        "wagtailimages.Image",
        verbose_name="Image de partage (réseaux sociaux)",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="+",
    )
    promote_panels = Page.promote_panels + [FieldPanel("seo_image")]

    class Meta:
        abstract = True


def image_field(label):
    return models.ForeignKey(
        "wagtailimages.Image",
        verbose_name=label,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="+",
    )


class FaitBlock(blocks.StructBlock):
    libelle = blocks.CharBlock(label="Libellé", max_length=40)
    valeur = blocks.CharBlock(label="Valeur", max_length=80)

    class Meta:
        icon = "tag"
        label = "Repère"


class EtapeBlock(blocks.StructBlock):
    titre = blocks.CharBlock(label="Titre", max_length=60)
    texte = blocks.TextBlock(label="Texte")

    class Meta:
        icon = "order"
        label = "Étape"


class ProfilBlock(blocks.StructBlock):
    libelle = blocks.CharBlock(label="Profil", max_length=60, help_text="Ex. : Je suis artiste ou auteur")
    texte = blocks.CharBlock(label="Phrase d'accompagnement", max_length=200, required=False)
    pages = blocks.ListBlock(
        blocks.PageChooserBlock(page_type="cabinet.DomainPage"), label="Expertises proposées"
    )

    class Meta:
        icon = "user"
        label = "Profil"


class HomePage(BasePage):
    mention_hero = models.CharField(
        "Seconde mention du premier écran", max_length=80, default="France et Afrique de l'Ouest"
    )
    bandeau = models.CharField(
        "Mots du bandeau défilant",
        max_length=400,
        default="Propriété intellectuelle, Influence, Cinéma, Musique, Édition, Marques, Spectacle vivant, Arts, Mode et luxe, Droit de l'image, Contrats",
        help_text="Séparés par des virgules.",
    )
    accroche = models.CharField(
        "Grand titre",
        max_length=200,
        default="Vous défendre, vous conseiller, vous accompagner.",
        help_text="Chaque partie séparée par une virgule passe à la ligne ; la dernière est en couleur.",
    )
    photo = image_field("Portrait (debout)")

    titre_expertises = models.CharField(max_length=120, default="Mes expertises")
    domaines = StreamField(
        [("domaine", blocks.PageChooserBlock(page_type="cabinet.DomainPage"))],
        verbose_name="Expertises (la première est mise en avant)",
        blank=True,
        use_json_field=True,
    )

    apropos_titre = models.CharField(max_length=120, default="Et si nous faisions connaissance ?")
    apropos_intro = models.TextField("Phrase d'introduction (en grand)", blank=True)
    apropos_texte = RichTextField(
        "Texte court À propos (2 à 3 phrases)", features=SIMPLE_RICH, blank=True
    )
    apropos_photo = image_field("Portrait secondaire (facultatif)")

    profils_titre = models.CharField("Titre de l'entrée par profil", max_length=120, default="Vous êtes")
    profils = StreamField(
        [("profil", ProfilBlock())], verbose_name="Entrée par profil", blank=True, use_json_field=True
    )
    photo_citation = image_field("Portrait de la section lie-de-vin")
    photo_parcours = image_field("Photo horizontale (parcours)")

    faits = StreamField(
        [("fait", FaitBlock())], verbose_name="Repères (Barreau, domaine…)", blank=True, use_json_field=True
    )

    methode_titre = models.CharField("Titre de la méthode", max_length=80, default="Méthode")
    methode = StreamField(
        [("etape", EtapeBlock())], verbose_name="Étapes", blank=True, use_json_field=True
    )

    univers_titre = models.CharField("Titre univers créatifs", max_length=160, blank=True)
    univers_texte = models.TextField("Texte univers créatifs", blank=True)
    univers_page = models.ForeignKey(
        "cabinet.DomainPage",
        verbose_name="Page mise en avant",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="+",
    )
    univers_illustration = models.CharField(
        max_length=20, choices=ILLUSTRATIONS, default="influence"
    )

    contact_titre = models.CharField(
        max_length=160, default="Parlons de votre besoin ou de votre situation"
    )
    contact_texte = models.TextField(blank=True)

    content_panels = Page.content_panels + [
        FieldPanel("mention_hero"),
        FieldPanel("bandeau"),
        MultiFieldPanel([FieldPanel("accroche"), FieldPanel("photo")], "Premier écran"),
        MultiFieldPanel([FieldPanel("titre_expertises"), FieldPanel("domaines")], "Expertises"),
        MultiFieldPanel(
            [
                FieldPanel("apropos_titre"),
                FieldPanel("apropos_intro"),
                FieldPanel("apropos_texte"),
                FieldPanel("faits"),
                FieldPanel("apropos_photo"),
            ],
            "À propos",
        ),
        MultiFieldPanel([FieldPanel("profils_titre"), FieldPanel("profils")], "Entrée par profil"),
        MultiFieldPanel([FieldPanel("photo_citation"), FieldPanel("photo_parcours")], "Photos complémentaires"),
        MultiFieldPanel([FieldPanel("methode_titre"), FieldPanel("methode")], "Méthode"),
        MultiFieldPanel(
            [
                FieldPanel("univers_titre"),
                FieldPanel("univers_texte"),
                FieldPanel("univers_page"),
                FieldPanel("univers_illustration"),
            ],
            "Univers créatifs",
        ),
        MultiFieldPanel([FieldPanel("contact_titre"), FieldPanel("contact_texte")], "Contact"),
    ]
    max_count = 1
    parent_page_types = ["wagtailcore.Page"]

    class Meta:
        verbose_name = "Page d'accueil"

    @cached_property
    def articles(self):
        return list(ArticlePage.objects.live().order_by("-date")[:4])

    @cached_property
    def page_apropos(self):
        return AboutPage.objects.live().first()

    @cached_property
    def mots_defile(self):
        return [m.strip() for m in self.bandeau.split(",") if m.strip()]

    @property
    def lignes_titre(self):
        """Le grand titre découpé aux virgules : une partie par ligne."""
        morceaux = [m.strip() for m in self.accroche.split(",") if m.strip()]
        return [m + ("," if i < len(morceaux) - 1 else "") for i, m in enumerate(morceaux)]


class AboutValue(Orderable):
    page = ParentalKey("cabinet.AboutPage", related_name="valeurs")
    titre = models.CharField(max_length=60)
    texte = models.CharField(max_length=255)
    panels = [FieldPanel("titre"), FieldPanel("texte")]


class AboutPage(BasePage):
    accroche = models.CharField(max_length=200, default="Et si nous faisions connaissance ?")
    photo = image_field("Portrait (assise)")
    photo_parcours = image_field("Photo horizontale (formation)")
    introduction = RichTextField(features=SIMPLE_RICH, blank=True)
    titre_creation = models.CharField(max_length=160, default="Le droit et les arts")
    texte_creation = RichTextField(features=SIMPLE_RICH, blank=True)
    titre_formation = models.CharField(max_length=160, default="Une double formation")
    texte_formation = RichTextField(features=SIMPLE_RICH, blank=True)
    titre_valeurs = models.CharField(max_length=80, default="Mes maîtres-mots")

    content_panels = Page.content_panels + [
        FieldPanel("accroche"),
        FieldPanel("photo"),
        FieldPanel("introduction"),
        FieldPanel("photo_parcours"),
        MultiFieldPanel([FieldPanel("titre_creation"), FieldPanel("texte_creation")], "Création artistique"),
        MultiFieldPanel([FieldPanel("titre_formation"), FieldPanel("texte_formation")], "Formation"),
        FieldPanel("titre_valeurs"),
        InlinePanel("valeurs", label="Maître-mot"),
    ]
    search_fields = Page.search_fields + [index.SearchField("introduction")]

    class Meta:
        verbose_name = "Page « À propos »"


class ExpertisesIndexPage(BasePage):
    accroche = models.CharField(max_length=200, blank=True)
    content_panels = Page.content_panels + [FieldPanel("accroche")]
    subpage_types = ["cabinet.DomainPage"]
    max_count = 1

    class Meta:
        verbose_name = "Liste des expertises"

    @cached_property
    def familles(self):
        return list(self.get_children().live().specific())


class DomainPage(BasePage):
    accroche = models.TextField(blank=True)
    phrase_carte = models.CharField(
        "Phrase courte (listes)",
        max_length=220,
        blank=True,
        help_text="Affichée dans les listes d'expertises. Vide : l'accroche est utilisée.",
    )
    illustration = models.CharField(max_length=20, choices=ILLUSTRATIONS, default="pi")
    disposition = models.CharField(
        "Place du dessin", max_length=10, choices=DISPOSITIONS, default="cote"
    )
    contenu = StreamField(
        [
            ("interventions", InterventionsBlock()),
            ("texte", TexteBlock(features=SIMPLE_RICH + ["h2", "h3"])),
        ],
        blank=True,
        use_json_field=True,
    )
    photo = image_field("Photo (cartes et en-tête)")
    titre_sous_pages = models.CharField(
        "Titre de la liste des secteurs", max_length=120, blank=True, default=""
    )

    content_panels = Page.content_panels + [
        FieldPanel("accroche"),
        FieldPanel("phrase_carte"),
        FieldPanel("photo"),
        FieldRowPanel([FieldPanel("illustration"), FieldPanel("disposition")]),
        FieldPanel("contenu"),
        FieldPanel("titre_sous_pages"),
    ]
    search_fields = Page.search_fields + [
        index.SearchField("accroche"),
        index.SearchField("contenu"),
    ]
    parent_page_types = ["cabinet.ExpertisesIndexPage", "cabinet.DomainPage"]
    subpage_types = ["cabinet.DomainPage"]

    class Meta:
        verbose_name = "Page expertise"

    @property
    def phrase(self):
        return self.phrase_carte or self.accroche

    @cached_property
    def sous_pages(self):
        return list(self.get_children().live().specific())

    @cached_property
    def parent_domaine(self):
        p = self.get_parent().specific
        return p if isinstance(p, DomainPage) else None

    @cached_property
    def ancres(self):
        return [
            (b.value["ancre"], b.value["titre"])
            for b in self.contenu
            if b.block_type == "interventions" and b.value.get("ancre")
        ]

    @cached_property
    def lies(self):
        """2 ou 3 secteurs voisins (les suivants dans l'ordre, en boucle)."""
        if not self.parent_domaine:
            return []
        freres = list(self.parent_domaine.get_children().live().specific())
        if len(freres) < 2:
            return []
        i = next((k for k, p in enumerate(freres) if p.pk == self.pk), 0)
        return [freres[(i + k) % len(freres)] for k in (1, 2, 3)][: min(3, len(freres) - 1)]


class FeeMode(Orderable):
    page = ParentalKey("cabinet.FeesPage", related_name="modalites")
    titre = models.CharField(max_length=60)
    texte = models.CharField(max_length=255)
    panels = [FieldPanel("titre"), FieldPanel("texte")]


class FeesPage(BasePage):
    intro = RichTextField(features=SIMPLE_RICH, blank=True)
    titre_modalites = models.CharField(max_length=80, default="Les modalités d'honoraires")

    content_panels = Page.content_panels + [
        FieldPanel("intro"),
        FieldPanel("titre_modalites"),
        InlinePanel("modalites", label="Modalité"),
    ]

    class Meta:
        verbose_name = "Page honoraires"


class ContactField(AbstractFormField):
    page = ParentalKey("cabinet.ContactPage", related_name="form_fields")


class ContactPage(AbstractEmailForm):
    accroche = models.CharField(max_length=200, default="Parlons de votre besoin ou de votre situation")
    intro = models.CharField(max_length=200, blank=True, default="Pour toute demande d'intervention :")
    merci = RichTextField(
        "Message après envoi",
        features=SIMPLE_RICH,
        default="<p>Merci, votre message a bien été envoyé. Je reviens vers vous rapidement.</p>",
    )
    mention_formulaire = models.TextField(
        "Mention sous le formulaire",
        blank=True,
        default="Merci de ne pas joindre de document ni de détail sensible à ce premier message : nous en parlerons lors de notre échange.",
    )

    content_panels = AbstractEmailForm.content_panels + [
        FormSubmissionsPanel(),
        FieldPanel("accroche"),
        FieldPanel("intro"),
        InlinePanel("form_fields", label="Champ du formulaire"),
        FieldPanel("mention_formulaire"),
        FieldPanel("merci"),
        MultiFieldPanel(
            [FieldRowPanel([FieldPanel("from_address"), FieldPanel("to_address")]), FieldPanel("subject")],
            "Envoi des messages par email",
        ),
    ]
    max_count = 1

    class Meta:
        verbose_name = "Page contact"

    def serve(self, request, *args, **kwargs):
        # Anti-spam : champ caché « site_web » que seuls les robots remplissent.
        if request.method == "POST" and request.POST.get("site_web"):
            from django.template.response import TemplateResponse

            return TemplateResponse(request, self.get_landing_page_template(request), self.get_context(request))
        return super().serve(request, *args, **kwargs)


class NewsIndexPage(BasePage):
    accroche = models.CharField(max_length=200, blank=True)
    content_panels = Page.content_panels + [FieldPanel("accroche")]
    subpage_types = ["cabinet.ArticlePage"]
    max_count = 1

    class Meta:
        verbose_name = "Liste des actualités"

    def get_context(self, request, *args, **kwargs):
        ctx = super().get_context(request, *args, **kwargs)
        arts = list(ArticlePage.objects.child_of(self).live().order_by("-date"))
        cat = request.GET.get("categorie")
        if cat:
            arts = [a for a in arts if a.categorie == cat]
        ctx["une"] = arts[0] if arts else None
        ctx["articles"] = arts[1:]
        ctx["categories"] = [c for c, _ in CATEGORIES]
        ctx["categorie"] = cat
        return ctx


class ArticlePage(BasePage):
    date = models.DateField("Date de publication")
    mise_a_jour = models.DateField("Date de mise à jour", null=True, blank=True)
    auteur = models.CharField(max_length=80, default="Loren Fadika")
    categorie = models.CharField("Rubrique", max_length=60, choices=CATEGORIES, blank=True)
    chapo = models.TextField("Introduction", blank=True)
    image = image_field("Image ou dessin")
    corps = StreamField(
        [("texte", TexteBlock(features=SIMPLE_RICH + ["h2", "h3", "blockquote"]))],
        blank=True,
        use_json_field=True,
    )
    sources = RichTextField("Sources et références", features=["link", "ul", "italic"], blank=True)
    expertise = models.ForeignKey(
        "cabinet.DomainPage",
        verbose_name="Expertise liée",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="+",
    )

    content_panels = Page.content_panels + [
        FieldRowPanel([FieldPanel("date"), FieldPanel("mise_a_jour")]),
        FieldRowPanel([FieldPanel("categorie"), FieldPanel("auteur")]),
        FieldPanel("chapo"),
        FieldPanel("image"),
        FieldPanel("corps"),
        FieldPanel("sources"),
        FieldPanel("expertise"),
    ]
    search_fields = Page.search_fields + [index.SearchField("chapo"), index.SearchField("corps")]
    parent_page_types = ["cabinet.NewsIndexPage"]
    subpage_types = []

    class Meta:
        verbose_name = "Article"

    @cached_property
    def associes(self):
        return list(
            ArticlePage.objects.live().sibling_of(self, inclusive=False).order_by("-date")[:3]
        )


class LegalPage(BasePage):
    corps = RichTextField(features=SIMPLE_RICH + ["h2", "h3"], blank=True)
    content_panels = Page.content_panels + [FieldPanel("corps")]
    subpage_types = []

    class Meta:
        verbose_name = "Page simple (mentions légales, confidentialité…)"
