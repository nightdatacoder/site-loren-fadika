import Echanger from "@/components/Echanger";

export const metadata = {
  title: {
    absolute: "Droit pénal | Loren Fadika, avocate à Paris"
  },
  description: "Être défendu avec rigueur et humanité, à chaque étape de la procédure dans toute la France.",
  alternates: {
    canonical: "/expertises/droit-penal/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "Droit pénal",
    description: "Être défendu avec rigueur et humanité, à chaque étape de la procédure dans toute la France."
  }
};

export default function PageDroitPenal() {
  return (
    <>
      <section className="entete conteneur">
        <nav aria-label="Fil d'Ariane" className="text-[12.5px] text-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            <li><a className="hover:text-accent" href="/">Accueil</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li><a className="hover:text-accent" href="/expertises/">Secteurs d'intervention</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li aria-current="page" className="text-ink">Droit pénal</li>
          </ol>
        </nav>
        <div className="entete-grille"><h1 className="entete-titre" data-titre-ligne="">Droit pénal</h1></div>
      </section>
      <div className="conteneur">
        <figure className="plan-large" data-plan="">
          <img src="/media/images/penal.2e16d0ba.fill-2100x900-c50.format-webp.webp" srcSet="/media/images/penal.2e16d0ba.fill-900x620-c50.format-webp.webp 900w, /media/images/penal.2e16d0ba.fill-2100x900-c50.format-webp.webp 2100w" sizes="(min-width: 1320px) 1190px, 92vw" width="2100" height="900" fetchPriority="high" alt="Salle d'audience vide (Unsplash)" data-plan-img="" />
        </figure>
      </div>
      <section className="conteneur pt-10 lg:pt-14">
        <div className="flex flex-wrap items-center gap-3">
          <nav className="flex flex-wrap gap-2" aria-label="Sur cette page">
            <a className="pastille" href="/expertises/droit-penal/#auteur">Auteur d'une infraction</a>
            <a className="pastille" href="/expertises/droit-penal/#victime">Victime d'une infraction</a>
          </nav>
          {" "}
          <a className="btn btn-vin sm:ml-auto" href="https://calendly.com/loren-fdkconseil" target="_blank" rel="noopener">Prendre rendez-vous</a>
        </div>
      </section>
      <div className="conteneur pb-10">
        <section id="auteur" className="scroll-mt-28 border-t border-border py-14 lg:py-20">
          <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="titre-m">Auteur d'une infraction</h2>
              <p className="texte-doux mt-4 text-[16px]">Être défendu avec rigueur et humanité, à chaque étape de la procédure dans toute la France.</p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h3 className="titre-s">Mes domaines d'intervention</h3>
              <ul className="liste-domaines mt-5">
                <li className="text-[16px] leading-snug">Assistance en garde à vue et en audition libre</li>
                <li className="text-[16px] leading-snug">Défense devant les juridictions de jugement</li>
                <li className="text-[16px] leading-snug">Assistance pendant l'instruction et l'enquête</li>
                <li className="text-[16px] leading-snug">
                  Comparution immédiate, composition pénale, comparution sur reconnaissance préalable de culpabilité (CRPC)
                </li>
                <li className="text-[16px] leading-snug">Application des peines et aménagements de peine</li>
                <li className="text-[16px] leading-snug">Etc.</li>
              </ul>
            </div>
          </div>
        </section>
        <section id="victime" className="scroll-mt-28 border-t border-border py-14 lg:py-20">
          <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="titre-m">Victime d'une infraction</h2>
              <p className="texte-doux mt-4 text-[16px]">Faire entendre la voix des victimes à chaque étape de la procédure.</p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h3 className="titre-s">Mes domaines d'intervention</h3>
              <ul className="liste-domaines mt-5">
                <li className="text-[16px] leading-snug">Dépôt de plainte, constitution de partie civile</li>
                <li className="text-[16px] leading-snug">Accompagnement dans le cadre des auditions et confrontations</li>
                <li className="text-[16px] leading-snug">Chiffrage du préjudice</li>
                <li className="text-[16px] leading-snug">Représentation des victimes à l'audience</li>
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
