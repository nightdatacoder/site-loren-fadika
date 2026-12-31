import Echanger from "@/components/Echanger";

export const metadata = {
  title: {
    absolute: "Droit du travail | Loren Fadika, avocate à Paris"
  },
  description: "Conseiller et accompagner les salariés et employeurs.",
  alternates: {
    canonical: "/expertises/droit-travail/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "Droit du travail",
    description: "Conseiller et accompagner les salariés et employeurs."
  }
};

export default function PageDroitTravail() {
  return (
    <>
      <section className="entete conteneur">
        <nav aria-label="Fil d'Ariane" className="text-[12.5px] text-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            <li><a className="hover:text-accent" href="/">Accueil</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li><a className="hover:text-accent" href="/expertises/">Secteurs d'intervention</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li aria-current="page" className="text-ink">Droit du travail</li>
          </ol>
        </nav>
        <div className="entete-grille">
          <h1 className="entete-titre" data-titre-ligne="">Droit du travail</h1>
          <div className="entete-texte"><p className="entete-accroche">Conseiller et accompagner les salariés et employeurs.</p></div>
        </div>
      </section>
      <div className="conteneur">
        <figure className="plan-large" data-plan="">
          <img src="/media/images/travail.2e16d0ba.fill-2100x900-c50.format-webp.webp" srcSet="/media/images/travail.2e16d0ba.fill-900x620-c50.format-webp.webp 900w, /media/images/travail.2e16d0ba.fill-2100x900-c50.format-webp.webp 2100w" sizes="(min-width: 1320px) 1190px, 92vw" width="2100" height="900" fetchPriority="high" alt="Réunion autour de documents (Unsplash)" data-plan-img="" />
        </figure>
      </div>
      <section className="conteneur pt-10 lg:pt-14">
        <div className="flex flex-wrap items-center gap-3">
          <a className="btn btn-vin sm:ml-auto" href="https://calendly.com/loren-fdkconseil" target="_blank" rel="noopener">Prendre rendez-vous</a>
        </div>
      </section>
      <div className="conteneur pb-10">
        <section className="scroll-mt-28 border-t border-border py-14 lg:py-20">
          <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4"><h2 className="titre-m">Mes domaines d'intervention</h2></div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h3 className="sr-only">Mes domaines d'intervention</h3>
              <ul className="liste-domaines ">
                <li className="text-[16px] leading-snug">Rédaction de contrats de travail : CDI, CDD, CDDU</li>
                <li className="text-[16px] leading-snug">Rupture du contrat : licenciement, rupture conventionnelle, démission, prise d'acte</li>
                <li className="text-[16px] leading-snug">Obligations de l'employeur en matière de santé et sécurité au travail</li>
                <li className="text-[16px] leading-snug">Prévention du risque de requalification des prestataires indépendants</li>
                <li className="text-[16px] leading-snug">Harcèlement et discrimination</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
      <Echanger />
    </>
  );
}
