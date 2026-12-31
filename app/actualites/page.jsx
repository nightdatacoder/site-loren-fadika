import Echanger from "@/components/Echanger";

export const metadata = {
  title: {
    absolute: "Actualités | Loren Fadika, avocate à Paris"
  },
  description: "Loren Fadika, Avocate au Barreau de Paris.",
  alternates: {
    canonical: "/actualites/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "Actualités"
  }
};

export default function PageActualites() {
  return (
    <>
      <section className="entete conteneur">
        <nav aria-label="Fil d'Ariane" className="text-[12.5px] text-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            <li><a className="hover:text-accent" href="/">Accueil</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li aria-current="page" className="text-ink">Actualités</li>
          </ol>
        </nav>
        <div className="entete-grille"><h1 className="entete-titre" data-titre-ligne="">Actualités</h1></div>
      </section>
      <section className="conteneur py-14 lg:py-20">
        <p className="titre-m mx-auto max-w-[28ch] text-center text-muted">Les premières publications seront bientôt en ligne.</p>
      </section>
      <Echanger />
    </>
  );
}
