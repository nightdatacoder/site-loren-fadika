import Echanger from "@/components/Echanger";

export const metadata = {
  title: {
    absolute: "Droit de la presse et droit à l'image | Loren Fadika, avocate à Paris"
  },
  description: "Protéger votre réputation, votre image et votre vie privée.",
  alternates: {
    canonical: "/expertises/presse-image/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "Droit de la presse et droit à l'image",
    description: "Protéger votre réputation, votre image et votre vie privée."
  }
};

export default function PagePresseImage() {
  return (
    <>
      <section className="entete conteneur">
        <nav aria-label="Fil d'Ariane" className="text-[12.5px] text-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            <li><a className="hover:text-accent" href="/">Accueil</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li><a className="hover:text-accent" href="/expertises/">Secteurs d'intervention</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li aria-current="page" className="text-ink">Droit de la presse et droit à l'image</li>
          </ol>
        </nav>
        <div className="entete-grille entete-grille-long">
          <h1 className="entete-titre entete-titre-long" data-titre-ligne="">Droit de la presse et droit à l'image</h1>
          <div className="entete-texte"><p className="entete-accroche">Protéger votre réputation, votre image et votre vie privée.</p></div>
        </div>
      </section>
      <div className="conteneur">
        <figure className="plan-large" data-plan="">
          <img src="/media/images/presse.2e16d0ba.fill-2100x900-c50.format-webp.webp" srcSet="/media/images/presse.2e16d0ba.fill-900x620-c50.format-webp.webp 900w, /media/images/presse.2e16d0ba.fill-2100x900-c50.format-webp.webp 2100w" sizes="(min-width: 1320px) 1190px, 92vw" width="2100" height="900" fetchPriority="high" alt="Homme derrière un journal (Unsplash)" data-plan-img="" />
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
                Victimes d'atteintes à leur image et à leur réputation, Personnalités publiques, Journalistes et médias
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h3 className="sr-only">Mes domaines d'intervention</h3>
              <ul className="liste-domaines ">
                <li className="text-[16px] leading-snug">Droit à l'image : obtention d'autorisations préalables, demande de retrait de contenus</li>
                <li className="text-[16px] leading-snug">Respect de la vie privée</li>
                <li className="text-[16px] leading-snug">Atteintes réputationnelles : diffamation, injures, dénigrement</li>
                <li className="text-[16px] leading-snug">Droit de réponse et droit à l'oubli</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
      <Echanger />
    </>
  );
}
