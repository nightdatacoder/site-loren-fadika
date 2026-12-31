import Echanger from "@/components/Echanger";

export const metadata = {
  title: {
    absolute: "Représentation d'artistes, d'auteurs et d'influenceurs | Loren Fadika, avocate à Paris"
  },
  description: "Un agent qui est un professionnel du droit, à vos côtés, au quotidien, pour accompagner votre développement.",
  alternates: {
    canonical: "/expertises/propriete-intellectuelle/representation/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "Représentation d'artistes, d'auteurs et d'influenceurs",
    description: "Un agent qui est un professionnel du droit, à vos côtés, au quotidien, pour accompagner votre développement."
  }
};

export default function PageRepresentation() {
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
            <li aria-current="page" className="text-ink">Représentation d'artistes, d'auteurs et d'influenceurs</li>
          </ol>
        </nav>
        <div className="entete-grille entete-grille-long">
          <h1 className="entete-titre entete-titre-long" data-titre-ligne="">Représentation d'artistes, d'auteurs et d'influenceurs</h1>
          <div className="entete-texte">
            <p className="entete-accroche">Un agent qui est un professionnel du droit, à vos côtés, au quotidien, pour accompagner votre développement.</p>
          </div>
        </div>
      </section>
      <div className="conteneur">
        <figure className="plan-large" data-plan="">
          <img src="/media/images/representation.2e16d0ba.fill-2100x900-c50.format-webp.webp" srcSet="/media/images/representation.2e16d0ba.fill-900x620-c50.format-webp.webp 900w, /media/images/representation.2e16d0ba.fill-2100x900-c50.format-webp.webp 2100w" sizes="(min-width: 1320px) 1190px, 92vw" width="2100" height="900" fetchPriority="high" alt="Personne de dos au casque (Unsplash)" data-plan-img="" />
        </figure>
      </div>
      <section className="conteneur pt-10 lg:pt-14">
        <div className="flex flex-wrap items-center gap-3">
          <a className="btn btn-vin sm:ml-auto" href="https://calendly.com/loren-fdkconseil" target="_blank" rel="noopener">Prendre rendez-vous</a>
        </div>
      </section>
      <div className="conteneur pb-10">
        <div className="riche lecture texte-doux border-t border-border py-12 text-[16px]">
          <div className="riche lecture py-10 text-[16px]">
            <p>
              J'accompagne les artistes, les auteurs et les influenceurs en qualité d'agent dans tous les secteurs artistiques en portant votre voix et vos intérêts auprès des producteurs, des éditeurs, des labels, des marques et des agences.
            </p>
          </div>
        </div>
        <section className="scroll-mt-28 border-t border-border py-14 lg:py-20">
          <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="titre-m">Ma mission</h2>
              <p className="mt-6 text-[14.5px] leading-relaxed">
                <strong className="font-bold">Pour qui :</strong>
                {" "}
                Auteurs, Scénaristes, Réalisateurs, Auteurs-compositeurs, Artistes-interprètes, Illustrateurs, Influenceurs
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h3 className="sr-only">Ma mission</h3>
              <ul className="liste-domaines ">
                <li className="text-[16px] leading-snug">Comprendre votre projet, vos objectifs et vos limites</li>
                <li className="text-[16px] leading-snug">Identifier et rechercher les opportunités de collaboration</li>
                <li className="text-[16px] leading-snug">Négocier et rédiger vos contrats</li>
                <li className="text-[16px] leading-snug">Suivre l'exécution des contrats, les paiements et les redditions de comptes</li>
                <li className="text-[16px] leading-snug">
                  Accompagner la structuration de votre activité : statut, société, protection de votre nom et de votre image
                </li>
                <li className="text-[16px] leading-snug">
                  Rester présente aux moments clés : première signature, renégociation, changement de partenaire, sortie de contrat
                </li>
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
              <a href="/expertises/propriete-intellectuelle/influence-publicite/" className="vignette" data-vignette="">
                <span className="vignette-cadre" data-reveal="">
                  <img className="vignette-img" src="/media/images/influence.2e16d0ba.fill-900x1100-c50.format-webp.webp" srcSet="/media/images/influence.2e16d0ba.fill-500x611-c50.format-webp.webp 500w, /media/images/influence.2e16d0ba.fill-900x1100-c50.format-webp.webp 900w" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw" width="900" height="1100" loading="lazy" alt="" data-parallax="" />
                  {" "}
                  <span className="vignette-voile" aria-hidden="true" />
                  {" "}
                  <span className="vignette-titre">
                    <span className="vignette-ligne">{"Influence & publicité"}</span>
                    <span className="vignette-ligne vignette-ligne-2" aria-hidden="true">{"Influence & publicité"}</span>
                  </span>
                  {" "}
                  <span className="vignette-phrase">
                    De la stratégie et du brief de campagne à la diffusion des contenus, sécuriser vos projets d'influence et de publicité.
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a href="/expertises/propriete-intellectuelle/audiovisuel-cinema/" className="vignette" data-vignette="">
                <span className="vignette-cadre" data-reveal="">
                  <img className="vignette-img" src="/media/images/audiovisuel.2e16d0ba.fill-900x1100-c50.format-webp.webp" srcSet="/media/images/audiovisuel.2e16d0ba.fill-500x611-c50.format-webp.webp 500w, /media/images/audiovisuel.2e16d0ba.fill-900x1100-c50.format-webp.webp 900w" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw" width="900" height="1100" loading="lazy" alt="" data-parallax="" />
                  {" "}
                  <span className="vignette-voile" aria-hidden="true" />
                  {" "}
                  <span className="vignette-titre">
                    <span className="vignette-ligne">{"Audiovisuel & cinéma"}</span>
                    <span className="vignette-ligne vignette-ligne-2" aria-hidden="true">{"Audiovisuel & cinéma"}</span>
                  </span>
                  {" "}
                  <span className="vignette-phrase">
                    De l'écriture à l'exploitation, sécuriser chaque étape de la vie d'une œuvre audiovisuelle et cinématographique.
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a href="/expertises/propriete-intellectuelle/musique/" className="vignette" data-vignette="">
                <span className="vignette-cadre" data-reveal="">
                  <img className="vignette-img" src="/media/images/musique.2e16d0ba.fill-900x1100-c50.format-webp.webp" srcSet="/media/images/musique.2e16d0ba.fill-500x611-c50.format-webp.webp 500w, /media/images/musique.2e16d0ba.fill-900x1100-c50.format-webp.webp 900w" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw" width="900" height="1100" loading="lazy" alt="" data-parallax="" />
                  {" "}
                  <span className="vignette-voile" aria-hidden="true" />
                  {" "}
                  <span className="vignette-titre">
                    <span className="vignette-ligne">Musique</span>
                    <span className="vignette-ligne vignette-ligne-2" aria-hidden="true">Musique</span>
                  </span>
                  {" "}
                  <span className="vignette-phrase">De la composition à l'exploitation, accompagner les acteurs de l'industrie musicale.</span>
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
