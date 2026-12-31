import Echanger from "@/components/Echanger";

export const metadata = {
  title: {
    absolute: "Contrats commerciaux | Loren Fadika, avocate à Paris"
  },
  description: "Des contrats protecteurs pour sécuriser votre activité.",
  alternates: {
    canonical: "/expertises/contrats-commerciaux/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "Contrats commerciaux",
    description: "Des contrats protecteurs pour sécuriser votre activité."
  }
};

export default function PageContratsCommerciaux() {
  return (
    <>
      <section className="entete conteneur">
        <nav aria-label="Fil d'Ariane" className="text-[12.5px] text-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            <li><a className="hover:text-accent" href="/">Accueil</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li><a className="hover:text-accent" href="/expertises/">Secteurs d'intervention</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li aria-current="page" className="text-ink">Contrats commerciaux</li>
          </ol>
        </nav>
        <div className="entete-grille">
          <h1 className="entete-titre" data-titre-ligne="">Contrats commerciaux</h1>
          <div className="entete-texte"><p className="entete-accroche">Des contrats protecteurs pour sécuriser votre activité.</p></div>
        </div>
      </section>
      <div className="conteneur">
        <figure className="plan-large" data-plan="">
          <img src="/media/images/contrats.2e16d0ba.fill-2100x900-c50.format-webp.webp" srcSet="/media/images/contrats.2e16d0ba.fill-900x620-c50.format-webp.webp 900w, /media/images/contrats.2e16d0ba.fill-2100x900-c50.format-webp.webp 2100w" sizes="(min-width: 1320px) 1190px, 92vw" width="2100" height="900" fetchPriority="high" alt="Signature d'un document (Unsplash)" data-plan-img="" />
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
            <div className="lg:col-span-4">
              <h2 className="titre-m">Mes domaines d'intervention</h2>
              <p className="mt-6 text-[14.5px] leading-relaxed">
                <strong className="font-bold">Pour qui :</strong>
                {" "}
                Entrepreneurs de tout type de structure
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h3 className="sr-only">Mes domaines d'intervention</h3>
              <ul className="liste-domaines ">
                <li className="text-[16px] leading-snug">Contrats de prestation de services et de sous-traitance</li>
                <li className="text-[16px] leading-snug">Contrats de distribution, de licence et de partenariat</li>
                <li className="text-[16px] leading-snug">Conditions générales de vente, de service et d'utilisation</li>
                <li className="text-[16px] leading-snug">Rupture de relations commerciales et litiges contractuels</li>
                <li className="text-[16px] leading-snug">Recouvrement de créances et gestion des impayés</li>
                <li className="text-[16px] leading-snug">Etc.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
      <Echanger />
    </>
  );
}
