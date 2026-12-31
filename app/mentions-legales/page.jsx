export const metadata = {
  title: {
    absolute: "Mentions légales | Loren Fadika, avocate à Paris"
  },
  description: "Loren Fadika, Avocate au Barreau de Paris.",
  alternates: {
    canonical: "/mentions-legales/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "Mentions légales"
  }
};

export default function PageMentionsLegales() {
  return (
    <>
      <section className="entete conteneur">
        <nav aria-label="Fil d'Ariane" className="text-[12.5px] text-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            <li><a className="hover:text-accent" href="/">Accueil</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li aria-current="page" className="text-ink">Mentions légales</li>
          </ol>
        </nav>
        <div className="entete-grille"><h1 className="entete-titre" data-titre-ligne="">Mentions légales</h1></div>
      </section>
      <section className="conteneur py-14 lg:py-20">
        <div className="riche lecture mx-auto text-[16px]">
          <p><i>Dernière mise à jour : 29 décembre 2026</i></p>
          <h2>Éditeur du site</h2>
          <p>Loren Fadika, entrepreneur individuel (EI), avocate au Barreau de Paris</p>
          <ul>
            <li>Adresse du cabinet : 222 rue du Faubourg Saint-Honoré, 75008 Paris</li>
            <li>Téléphone : +33 1 84 16 27 62</li>
            <li>E-mail :{" "}<a href="mailto:loren@fdkconseil.fr">loren@fdkconseil.fr</a></li>
            <li>SIRET : 910 973 189 00046</li>
          </ul>
          <h2>Directrice de la publication</h2>
          <p>Loren Fadika</p>
          <h2>Hébergeur</h2>
          <p>
            Hostinger International Ltd, 61 Lordou Vironos Street, 6023 Larnaca, Chypre. Site :
            {" "}
            <a href="https://www.hostinger.fr" target="_blank" rel="noopener">www.hostinger.fr</a>
          </p>
          <h2>Profession réglementée</h2>
          <p>Maître Loren Fadika exerce sous le titre professionnel d’avocate. Elle est inscrite au Barreau de Paris (Ordre des avocats de Paris).</p>
          <p>
            La profession est notamment régie par la loi n° 71-1130 du 31 décembre 1971, le décret n° 2023-552 du 30 juin 2023 portant code de déontologie des avocats et le Règlement intérieur national (RIN) de la profession d’avocat.
          </p>
          <h2>Propriété intellectuelle</h2>
          <p>
            Les contenus de ce site (textes, images) sont protégés par le droit de la propriété intellectuelle. Toute reproduction, adaptation ou représentation sans autorisation préalable est interdite.
          </p>
          <p>Crédits photographiques : Unsplash</p>
          <h2>Données personnelles et cookies</h2>
          <p>Le traitement de vos données personnelles est décrit dans la politique de confidentialité du site internet.</p>
          <h2>Médiateur de la consommation</h2>
          <p>
            En cas de différend avec le cabinet n’ayant pu être résolu directement, le client peut recourir au service de médiation de la consommation, conformément aux articles L. 611-1 et suivants du Code de la consommation, auprès du Médiateur national de la consommation de la profession d’avocat, 180 boulevard Haussmann, 75008 Paris.
          </p>
        </div>
      </section>
    </>
  );
}
