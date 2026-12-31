import Echanger from "@/components/Echanger";

export const metadata = {
  title: {
    absolute: "Honoraires | Loren Fadika, avocate à Paris"
  },
  description: "Honoraires : premier échange non facturé, forfait, abonnement mensuel, temps passé, commission.",
  alternates: {
    canonical: "/honoraires/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "Honoraires",
    description: "Honoraires : premier échange non facturé, forfait, abonnement mensuel, temps passé, commission."
  }
};

export default function PageHonoraires() {
  return (
    <>
      <section className="entete conteneur">
        <nav aria-label="Fil d'Ariane" className="text-[12.5px] text-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            <li><a className="hover:text-accent" href="/">Accueil</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li aria-current="page" className="text-ink">Honoraires</li>
          </ol>
        </nav>
        <div className="entete-grille">
          <h1 className="entete-titre" data-titre-ligne="">Honoraires</h1>
          <div className="entete-texte">
            <div className="riche texte-doux mt-5 text-[16px]">
              <p>Ayant à cœur de rendre le droit accessible, le premier échange entre vous et moi ne donne lieu à aucune facturation.</p>
              <p>L'objectif de ce premier échange est de comprendre votre demande et de pouvoir vous adresser une proposition tarifée d'intervention.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="fond-vin-profond py-20 lg:py-28">
        <div className="conteneur">
          <p className="kicker mb-10 !text-rose">Les modalités d'honoraires</p>
          <ul className="maitres-mots">
            <li className="maitre-mot" data-mot="">
              <span className="maitre-mot-num">01</span>
              {" "}
              <span className="maitre-mot-titre">Forfait</span>
              {" "}
              <span className="maitre-mot-texte">Pour des honoraires fixes permettant une prévisibilité de vos dépenses.</span>
            </li>
            <li className="maitre-mot" data-mot="">
              <span className="maitre-mot-num">02</span>
              {" "}
              <span className="maitre-mot-titre">Abonnement mensuel</span>
              {" "}
              <span className="maitre-mot-texte">Pour un accès régulier au quotidien à mon accompagnement.</span>
            </li>
            <li className="maitre-mot" data-mot="">
              <span className="maitre-mot-num">03</span>
              {" "}
              <span className="maitre-mot-titre">Honoraires au temps passé</span>
              {" "}
              <span className="maitre-mot-texte">Pour les dossiers dont l'ampleur est difficile à évaluer.</span>
            </li>
            <li className="maitre-mot" data-mot="">
              <span className="maitre-mot-num">04</span>
              {" "}
              <span className="maitre-mot-titre">Commission</span>
              {" "}
              <span className="maitre-mot-texte">
                Pour la représentation d'artistes, d'auteurs et de créateurs de contenus, dans les conditions fixées par le contrat de représentation.
              </span>
            </li>
          </ul>
          {" "}
          <a className="btn mt-14 bg-white text-accent-dark hover:bg-rose" href="https://calendly.com/loren-fdkconseil" target="_blank" rel="noopener">
            Prendre rendez-vous
          </a>
        </div>
      </section>
      <Echanger />
    </>
  );
}
