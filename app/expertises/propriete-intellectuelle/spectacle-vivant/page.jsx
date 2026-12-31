import Echanger from "@/components/Echanger";

export const metadata = {
  title: {
    absolute: "Spectacle vivant | Loren Fadika, avocate à Paris"
  },
  description: "Du texte à la scène, sécuriser vos créations et représentations.",
  alternates: {
    canonical: "/expertises/propriete-intellectuelle/spectacle-vivant/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "Spectacle vivant",
    description: "Du texte à la scène, sécuriser vos créations et représentations."
  }
};

export default function PageSpectacleVivant() {
  return (
    <>
      <section className="entete conteneur">
        <nav aria-label="Fil d'Ariane" className="text-[12.5px] text-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            <li><a className="hover:text-accent" href="/">Accueil</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li><a className="hover:text-accent" href="/expertises/">Secteurs d'intervention</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li>
              <a className="hover:text-accent" href="/expertises/propriete-intellectuelle/">Propriété intellectuelle</a>
              <span className="ml-2" aria-hidden="true">/</span>
            </li>
            <li aria-current="page" className="text-ink">Spectacle vivant</li>
          </ol>
        </nav>
        <div className="entete-grille">
          <h1 className="entete-titre" data-titre-ligne="">Spectacle vivant</h1>
          <div className="entete-texte"><p className="entete-accroche">Du texte à la scène, sécuriser vos créations et représentations.</p></div>
        </div>
      </section>
      <div className="conteneur">
        <figure className="plan-large" data-plan="">
          <img src="/media/images/spectacle.2e16d0ba.fill-2100x900-c50.format-webp.webp" srcSet="/media/images/spectacle.2e16d0ba.fill-900x620-c50.format-webp.webp 900w, /media/images/spectacle.2e16d0ba.fill-2100x900-c50.format-webp.webp 2100w" sizes="(min-width: 1320px) 1190px, 92vw" width="2100" height="900" fetchPriority="high" alt="Silhouette sur scène (Unsplash)" data-plan-img="" />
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
                Compagnies de théâtre et de danse, Metteurs en scène, Chorégraphes, Comédiens, Humoristes, Producteurs et tourneurs, Festivals, Lieux de représentation
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h3 className="sr-only">Mes domaines d'intervention</h3>
              <ul className="liste-domaines ">
                <li className="text-[16px] leading-snug">
                  Droits d'auteur sur les textes, mises en scène, chorégraphies, compositions et créations visuelles ou sonores du spectacle
                </li>
                <li className="text-[16px] leading-snug">Contrats de commande, de cession et d'adaptation d'une œuvre pour la scène</li>
                <li className="text-[16px] leading-snug">Contrats d'artistes-interprètes et d'engagement des équipes artistiques et techniques</li>
                <li className="text-[16px] leading-snug">Contrats de production, de coproduction, de coréalisation et de tournée</li>
                <li className="text-[16px] leading-snug">
                  Contrats de cession du droit d'exploitation d'un spectacle et contrats avec les salles, théâtres et festivals
                </li>
                <li className="text-[16px] leading-snug">Captation, enregistrement et diffusion d'un spectacle/concert</li>
                <li className="text-[16px] leading-snug">
                  Structuration de la compagnie ou de la société de production : association, société, statut d'entrepreneur de spectacles
                </li>
                <li className="text-[16px] leading-snug">
                  Litiges : plagiat, atteinte au droit moral, rupture de collaboration, annulation de représentations, impayés
                </li>
                <li className="text-[16px] leading-snug">Etc.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
      <section className="fond-nuit py-20 lg:py-28" data-galerie="">
        <div className="conteneur">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-white/25 pb-5">
            <h2 className="titre-l text-white">Univers voisins</h2>
            {" "}
            <a className="lien sur-nuit" href="/expertises/propriete-intellectuelle/">Tous les univers</a>
          </div>
          <ul className="grille-vignettes">
            <li>
              <a href="/expertises/propriete-intellectuelle/arts-graphiques-plastiques/" className="vignette" data-vignette="">
                <span className="vignette-cadre" data-reveal="">
                  <img className="vignette-img" src="/media/images/arts.2e16d0ba.fill-900x1100-c50.format-webp.webp" srcSet="/media/images/arts.2e16d0ba.fill-500x611-c50.format-webp.webp 500w, /media/images/arts.2e16d0ba.fill-900x1100-c50.format-webp.webp 900w" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw" width="900" height="1100" loading="lazy" alt="" data-parallax="" />
                  {" "}
                  <span className="vignette-voile" aria-hidden="true" />
                  {" "}
                  <span className="vignette-titre vignette-titre-long">
                    <span className="vignette-ligne">Arts graphiques et plastiques</span>
                    <span className="vignette-ligne vignette-ligne-2" aria-hidden="true">Arts graphiques et plastiques</span>
                  </span>
                  {" "}
                  <span className="vignette-phrase">De l'art à la galerie, protéger les œuvres et leur exposition.</span>
                </span>
              </a>
            </li>
            <li>
              <a href="/expertises/propriete-intellectuelle/mode-luxe/" className="vignette" data-vignette="">
                <span className="vignette-cadre" data-reveal="">
                  <img className="vignette-img" src="/media/images/mode.2e16d0ba.fill-900x1100-c50.format-webp.webp" srcSet="/media/images/mode.2e16d0ba.fill-500x611-c50.format-webp.webp 500w, /media/images/mode.2e16d0ba.fill-900x1100-c50.format-webp.webp 900w" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw" width="900" height="1100" loading="lazy" alt="" data-parallax="" />
                  {" "}
                  <span className="vignette-voile" aria-hidden="true" />
                  {" "}
                  <span className="vignette-titre">
                    <span className="vignette-ligne">Mode et luxe</span>
                    <span className="vignette-ligne vignette-ligne-2" aria-hidden="true">Mode et luxe</span>
                  </span>
                  {" "}
                  <span className="vignette-phrase">
                    De la création à la commercialisation, protéger les savoir-faire et stratégies commerciales des acteurs de la mode et du luxe.
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a href="/expertises/propriete-intellectuelle/representation/" className="vignette" data-vignette="">
                <span className="vignette-cadre" data-reveal="">
                  <img className="vignette-img" src="/media/images/representation.2e16d0ba.fill-900x1100-c50.format-webp.webp" srcSet="/media/images/representation.2e16d0ba.fill-500x611-c50.format-webp.webp 500w, /media/images/representation.2e16d0ba.fill-900x1100-c50.format-webp.webp 900w" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw" width="900" height="1100" loading="lazy" alt="" data-parallax="" />
                  {" "}
                  <span className="vignette-voile" aria-hidden="true" />
                  {" "}
                  <span className="vignette-titre vignette-titre-long">
                    <span className="vignette-ligne">Représentation d'artistes, d'auteurs et d'influenceurs</span>
                    <span className="vignette-ligne vignette-ligne-2" aria-hidden="true">Représentation d'artistes, d'auteurs et d'influenceurs</span>
                  </span>
                  {" "}
                  <span className="vignette-phrase">
                    Un agent qui est un professionnel du droit, à vos côtés, au quotidien, pour accompagner votre développement.
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </div>
        <div className="curseur-galerie" aria-hidden="true" data-curseur="">Découvrir</div>
      </section>
      <Echanger />
    </>
  );
}
