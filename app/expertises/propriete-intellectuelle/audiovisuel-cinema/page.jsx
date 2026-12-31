import Echanger from "@/components/Echanger";

export const metadata = {
  title: {
    absolute: "Audiovisuel & cinéma | Loren Fadika, avocate à Paris"
  },
  description: "De l'écriture à l'exploitation, sécuriser chaque étape de la vie d'une œuvre audiovisuelle et cinématographique.",
  alternates: {
    canonical: "/expertises/propriete-intellectuelle/audiovisuel-cinema/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "Audiovisuel & cinéma",
    description: "De l'écriture à l'exploitation, sécuriser chaque étape de la vie d'une œuvre audiovisuelle et cinématographique."
  }
};

export default function PageAudiovisuelCinema() {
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
            <li aria-current="page" className="text-ink">{"Audiovisuel & cinéma"}</li>
          </ol>
        </nav>
        <div className="entete-grille">
          <h1 className="entete-titre" data-titre-ligne="">{"Audiovisuel & cinéma"}</h1>
          <div className="entete-texte">
            <p className="entete-accroche">De l'écriture à l'exploitation, sécuriser chaque étape de la vie d'une œuvre audiovisuelle et cinématographique.</p>
          </div>
        </div>
      </section>
      <div className="conteneur">
        <figure className="plan-large" data-plan="">
          <img src="/media/images/audiovisuel.2e16d0ba.fill-2100x900-c50.format-webp.webp" srcSet="/media/images/audiovisuel.2e16d0ba.fill-900x620-c50.format-webp.webp 900w, /media/images/audiovisuel.2e16d0ba.fill-2100x900-c50.format-webp.webp 2100w" sizes="(min-width: 1320px) 1190px, 92vw" width="2100" height="900" fetchPriority="high" alt="Clap de tournage (Unsplash)" data-plan-img="" />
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
                Producteurs, Auteurs, Musiciens, Réalisateurs, Chaînes de télévision, Plateformes
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h3 className="sr-only">Mes domaines d'intervention</h3>
              <ul className="liste-domaines ">
                <li className="text-[16px] leading-snug">
                  Contrats d'auteurs : contrats de commande et de cession de droits, de réalisateur, d'adaptation, d'option
                </li>
                <li className="text-[16px] leading-snug">Contrats de coproduction/conventions de co-développement</li>
                <li className="text-[16px] leading-snug">Contrats d'artistes-interprètes</li>
                <li className="text-[16px] leading-snug">Contrats de compositeurs</li>
                <li className="text-[16px] leading-snug">Contrats d'animation</li>
                <li className="text-[16px] leading-snug">Autorisations de tournage : lieux, cessions de droits à l'image</li>
                <li className="text-[16px] leading-snug">Mandat de distribution</li>
                <li className="text-[16px] leading-snug">Formats audiovisuels : acquisition</li>
                <li className="text-[16px] leading-snug">Vérification de la chaîne de droits et sécurisation des projets</li>
                <li className="text-[16px] leading-snug">Contrats de travail</li>
                <li className="text-[16px] leading-snug">
                  Litiges : contrefaçon, rupture de collaboration, non-paiement de rémunérations, précontentieux et contentieux entre coproducteurs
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
            <li>
              <a href="/expertises/propriete-intellectuelle/edition-litteraire/" className="vignette" data-vignette="">
                <span className="vignette-cadre" data-reveal="">
                  <img className="vignette-img" src="/media/images/edition.2e16d0ba.fill-900x1100-c50.format-webp.webp" srcSet="/media/images/edition.2e16d0ba.fill-500x611-c50.format-webp.webp 500w, /media/images/edition.2e16d0ba.fill-900x1100-c50.format-webp.webp 900w" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 92vw" width="900" height="1100" loading="lazy" alt="" data-parallax="" />
                  {" "}
                  <span className="vignette-voile" aria-hidden="true" />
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
                  <span className="vignette-titre">
                    <span className="vignette-ligne">Marques</span>
                    <span className="vignette-ligne vignette-ligne-2" aria-hidden="true">Marques</span>
                  </span>
                  {" "}
                  <span className="vignette-phrase">Constituer et protéger un actif immatériel de votre activité.</span>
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
