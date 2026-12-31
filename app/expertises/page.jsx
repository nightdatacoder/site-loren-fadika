import Echanger from "@/components/Echanger";

export const metadata = {
  title: {
    absolute: "Secteurs d'intervention | Loren Fadika, avocate à Paris"
  },
  description: "Loren Fadika, Avocate au Barreau de Paris.",
  alternates: {
    canonical: "/expertises/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "Secteurs d'intervention"
  }
};

export default function PageExpertises() {
  return (
    <>
      <section className="entete conteneur">
        <nav aria-label="Fil d'Ariane" className="text-[12.5px] text-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            <li><a className="hover:text-accent" href="/">Accueil</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li aria-current="page" className="text-ink">Secteurs d'intervention</li>
          </ol>
        </nav>
        <div className="entete-grille"><h1 className="entete-titre" data-titre-ligne="">Secteurs d'intervention</h1></div>
      </section>
      <section className="fond-nuit py-20 lg:py-28" data-galerie="">
        <div className="conteneur">
          <div className="border-t border-white/25">
            <details className="secteur" data-secteur="">
              <summary className="secteur-ligne">
                <span>
                  <span className="secteur-titre block">Propriété intellectuelle</span>
                  <span className="secteur-accroche block">Vos créations ont de la valeur.</span>
                </span>
                {" "}
                <span className="secteur-signe" aria-hidden="true" />
              </summary>
              <div className="secteur-corps">
                <ul className="grille-vignettes">
                  <li>
                    <a href="/expertises/propriete-intellectuelle/influence-publicite/" className="vignette" data-vignette="">
                      <span className="vignette-cadre" data-reveal="">
                        <img className="vignette-img" src="/media/images/influence.2e16d0ba.fill-900x1100-c50.format-webp.webp" srcSet="/media/images/influence.2e16d0ba.fill-500x611-c50.format-webp.webp 500w, /media/images/influence.2e16d0ba.fill-900x1100-c50.format-webp.webp 900w" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw" width="900" height="1100" loading="lazy" alt="" data-parallax="" />
                        {" "}
                        <span className="vignette-voile" aria-hidden="true" />
                        {" "}
                        <span className="vignette-num">01</span>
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
                        <span className="vignette-num">02</span>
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
                        <span className="vignette-num">03</span>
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
                  <li>
                    <a href="/expertises/propriete-intellectuelle/edition-litteraire/" className="vignette" data-vignette="">
                      <span className="vignette-cadre" data-reveal="">
                        <img className="vignette-img" src="/media/images/edition.2e16d0ba.fill-900x1100-c50.format-webp.webp" srcSet="/media/images/edition.2e16d0ba.fill-500x611-c50.format-webp.webp 500w, /media/images/edition.2e16d0ba.fill-900x1100-c50.format-webp.webp 900w" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw" width="900" height="1100" loading="lazy" alt="" data-parallax="" />
                        {" "}
                        <span className="vignette-voile" aria-hidden="true" />
                        {" "}
                        <span className="vignette-num">04</span>
                        {" "}
                        <span className="vignette-titre">
                          <span className="vignette-ligne">Édition littéraire</span>
                          <span className="vignette-ligne vignette-ligne-2" aria-hidden="true">Édition littéraire</span>
                        </span>
                        {" "}
                        <span className="vignette-phrase">
                          De la commande du manuscrit à sa commercialisation, accompagner et protéger les ouvrages littéraires.
                        </span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="/expertises/propriete-intellectuelle/marques/" className="vignette" data-vignette="">
                      <span className="vignette-cadre" data-reveal="">
                        <img className="vignette-img" src="/media/images/marques.2e16d0ba.fill-900x1100-c50.format-webp.webp" srcSet="/media/images/marques.2e16d0ba.fill-500x611-c50.format-webp.webp 500w, /media/images/marques.2e16d0ba.fill-900x1100-c50.format-webp.webp 900w" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw" width="900" height="1100" loading="lazy" alt="" data-parallax="" />
                        {" "}
                        <span className="vignette-voile" aria-hidden="true" />
                        {" "}
                        <span className="vignette-num">05</span>
                        {" "}
                        <span className="vignette-titre">
                          <span className="vignette-ligne">Marques</span>
                          <span className="vignette-ligne vignette-ligne-2" aria-hidden="true">Marques</span>
                        </span>
                        {" "}
                        <span className="vignette-phrase">Constituer et protéger un actif immatériel de votre activité.</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="/expertises/propriete-intellectuelle/spectacle-vivant/" className="vignette" data-vignette="">
                      <span className="vignette-cadre" data-reveal="">
                        <img className="vignette-img" src="/media/images/spectacle.2e16d0ba.fill-900x1100-c50.format-webp.webp" srcSet="/media/images/spectacle.2e16d0ba.fill-500x611-c50.format-webp.webp 500w, /media/images/spectacle.2e16d0ba.fill-900x1100-c50.format-webp.webp 900w" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw" width="900" height="1100" loading="lazy" alt="" data-parallax="" />
                        {" "}
                        <span className="vignette-voile" aria-hidden="true" />
                        {" "}
                        <span className="vignette-num">06</span>
                        {" "}
                        <span className="vignette-titre">
                          <span className="vignette-ligne">Spectacle vivant</span>
                          <span className="vignette-ligne vignette-ligne-2" aria-hidden="true">Spectacle vivant</span>
                        </span>
                        {" "}
                        <span className="vignette-phrase">Du texte à la scène, sécuriser vos créations et représentations.</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="/expertises/propriete-intellectuelle/arts-graphiques-plastiques/" className="vignette" data-vignette="">
                      <span className="vignette-cadre" data-reveal="">
                        <img className="vignette-img" src="/media/images/arts.2e16d0ba.fill-900x1100-c50.format-webp.webp" srcSet="/media/images/arts.2e16d0ba.fill-500x611-c50.format-webp.webp 500w, /media/images/arts.2e16d0ba.fill-900x1100-c50.format-webp.webp 900w" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw" width="900" height="1100" loading="lazy" alt="" data-parallax="" />
                        {" "}
                        <span className="vignette-voile" aria-hidden="true" />
                        {" "}
                        <span className="vignette-num">07</span>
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
                        <span className="vignette-num">08</span>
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
                        <span className="vignette-num">09</span>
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
                <p className="mt-10"><a className="btn btn-clair" href="/expertises/propriete-intellectuelle/">Voir la page propriété intellectuelle</a></p>
              </div>
            </details>
            <div className="secteur">
              <a className="secteur-ligne" href="/expertises/presse-image/">
                <span>
                  <span className="secteur-titre block">Droit de la presse et droit à l'image</span>
                  <span className="secteur-accroche block">Protéger votre réputation, votre image et votre vie privée.</span>
                </span>
                {" "}
                <span className="secteur-fleche" aria-hidden="true" />
              </a>
            </div>
            <div className="secteur">
              <a className="secteur-ligne" href="/expertises/droit-penal/">
                <span>
                  <span className="secteur-titre block">Droit pénal</span>
                  <span className="secteur-accroche block">Être défendu avec rigueur et humanité, à chaque étape de la procédure dans toute la France.</span>
                </span>
                {" "}
                <span className="secteur-fleche" aria-hidden="true" />
              </a>
            </div>
            <div className="secteur">
              <a className="secteur-ligne" href="/expertises/contrats-commerciaux/">
                <span>
                  <span className="secteur-titre block">Contrats commerciaux</span>
                  <span className="secteur-accroche block">Des contrats protecteurs pour sécuriser votre activité.</span>
                </span>
                {" "}
                <span className="secteur-fleche" aria-hidden="true" />
              </a>
            </div>
            <div className="secteur">
              <a className="secteur-ligne" href="/expertises/droit-travail/">
                <span>
                  <span className="secteur-titre block">Droit du travail</span>
                  <span className="secteur-accroche block">Conseiller et accompagner les salariés et employeurs.</span>
                </span>
                {" "}
                <span className="secteur-fleche" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="curseur-galerie" aria-hidden="true" data-curseur="">Découvrir</div>
      </section>
      <Echanger />
    </>
  );
}
