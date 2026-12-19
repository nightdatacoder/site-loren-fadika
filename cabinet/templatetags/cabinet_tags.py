from django import template
from django.template.loader import render_to_string
from django.utils.safestring import mark_safe
from wagtail.models import Site

register = template.Library()


def _root(context):
    site = Site.find_for_request(context["request"])
    return site.root_page if site else None


@register.simple_tag(takes_context=True)
def menu_principal(context):
    """Pages de premier niveau visibles dans le menu, dans l'ordre de l'arborescence."""
    root = _root(context)
    return list(root.get_children().live().in_menu().specific()) if root else []


@register.simple_tag(takes_context=True)
def familles_expertises(context):
    from cabinet.models import ExpertisesIndexPage

    idx = ExpertisesIndexPage.objects.live().first()
    return idx.familles if idx else []


@register.simple_tag(takes_context=True)
def page_par_type(context, nom):
    root = _root(context)
    if not root:
        return None
    for p in root.get_children().live().specific():
        if type(p).__name__ == nom:
            return p
    return None


@register.simple_tag
def illustration(nom, classes=""):
    try:
        svg = render_to_string(f"illus/{nom}.svg")
    except template.TemplateDoesNotExist:
        return ""
    return mark_safe(
        svg.replace("<svg ", f'<svg class="{classes}" aria-hidden="true" focusable="false" ', 1)
    )


@register.filter
def nom_classe(page):
    cls = getattr(page, "specific_class", None) or type(page)
    return cls.__name__ if cls else ""


@register.simple_tag(takes_context=True)
def formulaire_contact(context):
    """Page contact et formulaire vierge, pour le bloc « Échanger » de chaque page."""
    p = page_par_type(context, "ContactPage")
    if not p:
        return None
    req = context.get("request")
    return {"page": p, "form": p.get_form(page=p, user=getattr(req, "user", None))}


FORMATS = {
    "u-audiovisuel": "aspect-[21/9]",
    "u-spectacle": "aspect-[21/9]",
    "u-influence": "aspect-square",
    "u-marques": "aspect-square",
    "u-musique": "aspect-[4/5]",
    "u-arts": "aspect-[4/5]",
    "u-representation": "aspect-[4/5]",
    "u-edition": "aspect-[3/4]",
    "u-mode": "aspect-[3/4]",
}


@register.simple_tag
def composer_univers(secteurs):
    """Répartit les univers en rangées de compositions différentes :
    paire décalée, panoramique pleine largeur, paire inversée, trio en escalier."""
    secteurs = list(secteurs)
    pano = [s for s in secteurs if FORMATS.get(s.illustration) == "aspect-[21/9]"]
    autres = [s for s in secteurs if s not in pano]

    def item(s, cols, decal=""):
        return {
            "page": s,
            "cols": cols,
            "decal": decal,
            "format": FORMATS.get(s.illustration, "aspect-[4/3]"),
            "affiche": s.illustration.startswith("u-"),
        }

    rangees = []
    if autres[:2]:
        r = [item(autres[0], "lg:col-span-7")]
        if len(autres) > 1:
            r.append(item(autres[1], "lg:col-span-4 lg:col-start-9", "lg:mt-40"))
        rangees.append({"type": "paire", "items": r})
    if pano:
        rangees.append({"type": "pano", "items": [item(pano[0], "lg:col-span-12")]})
    if autres[2:4]:
        r = [item(autres[2], "lg:col-span-5", "lg:mt-32")]
        if len(autres) > 3:
            r.append(item(autres[3], "lg:col-span-6 lg:col-start-7"))
        rangees.append({"type": "paire", "items": r})
    for p in pano[1:]:
        rangees.append({"type": "pano", "items": [item(p, "lg:col-span-12")]})
    reste = autres[4:]
    for i in range(0, len(reste), 3):
        trio = reste[i : i + 3]
        rangees.append(
            {
                "type": "trio",
                "items": [item(s, "lg:col-span-4", "lg:mt-24" if k == 1 else "") for k, s in enumerate(trio)],
            }
        )
    return rangees
