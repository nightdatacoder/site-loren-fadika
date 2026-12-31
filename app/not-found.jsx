export const metadata = {
  title: {
    absolute: "Page introuvable | Loren Fadika, avocate à Paris"
  },
  description: "Loren Fadika, Avocate au Barreau de Paris.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: ""
  }
};

export default function PageIntrouvable() {
  return (
    <>
      <section className="conteneur py-24 text-center lg:py-36">
        <p className="titre-pale">404</p>
        <h1 className="titre-m mt-6">Page introuvable</h1>
        <p className="texte-doux mt-4">Cette page n'existe pas ou a été déplacée.</p>
        <a className="btn btn-primaire mt-10" href="/">Retour à l'accueil</a>
      </section>
    </>
  );
}
