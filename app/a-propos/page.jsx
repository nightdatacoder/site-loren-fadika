import Echanger from "@/components/Echanger";

export const metadata = {
  title: {
    absolute: "À propos | Loren Fadika, avocate à Paris"
  },
  description: "Loren Fadika, avocate au Barreau de Paris : un trait d'union entre le droit et les arts, une double formation en droit et en management, économie et production audiovisuelle.",
  alternates: {
    canonical: "/a-propos/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "À propos",
    description: "Loren Fadika, avocate au Barreau de Paris : un trait d'union entre le droit et les arts, une double formation en droit et en management, économie et production audiovisuelle.",
    images: [
      "/media/images/photo_0286_cadre.2e16d0ba.fill-1200x630-c50.format-jpeg.jpg"
    ]
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default function PageAPropos() {
  return (
    <>
      <section className="entete conteneur">
        <nav aria-label="Fil d'Ariane" className="text-[12.5px] text-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            <li><a className="hover:text-accent" href="/">Accueil</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li aria-current="page" className="text-ink">À propos</li>
          </ol>
        </nav>
        <div className="entete-grille entete-grille-long">
          <h1 className="entete-titre entete-titre-long" data-titre-ligne="">Et si nous faisions connaissance ?</h1>
        </div>
      </section>
      <section className="conteneur pb-20 lg:pb-32">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="image-revele " data-reveal="">
              <img src="/media/images/photo_0286_cadr.2e16d0ba.fill-1100x1375-c50.format-webp.webp" srcSet="/media/images/photo_0286_cadre.2e16d0ba.fill-600x750-c50.format-webp.webp 600w, /media/images/photo_0286_cadr.2e16d0ba.fill-1100x1375-c50.format-webp.webp 1100w" sizes="(min-width: 1024px) 40vw, 92vw" width="1100" height="1375" fetchPriority="high" alt="Loren Fadika assise dans son bureau" data-parallax="" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="manifeste-court">
              <p>La création artistique est une passion pour moi avant de devenir un sujet de droit.</p>
              <p>J'accompagne mes clients dans toute la France et en Afrique de l'Ouest, tout particulièrement en Côte d'Ivoire.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="fond-nuit py-20 lg:py-32">
        <div className="conteneur grid gap-10 lg:grid-cols-12 lg:gap-8">
          <h2 className="titre-xl text-white lg:col-span-6">Un trait d'union entre le droit et les arts</h2>
          <div className="riche sur-fonce text-[17px] lg:col-span-5 lg:col-start-8 lg:pt-3">
            <p>
              J'ai eu la chance d'apprendre la flûte traversière et l'art dramatique au conservatoire pendant plus de 10 ans. Lorsque j'ai découvert le droit, j'ai tout de suite eu envie de l'allier à mes passions et il m'a semblé naturel de tracer un trait d'union entre le droit et les arts.
            </p>
          </div>
        </div>
      </section>
      <section className="py-20 lg:py-32">
        <div className="conteneur grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 lg:order-2 lg:col-start-8">
            <div className="image-revele " data-reveal="">
              <img src="/media/images/photo_0275_cadr.2e16d0ba.fill-1100x1375-c50.format-webp.webp" srcSet="/media/images/photo_0275_cadre.2e16d0ba.fill-600x750-c50.format-webp.webp 600w, /media/images/photo_0275_cadr.2e16d0ba.fill-1100x1375-c50.format-webp.webp 1100w" sizes="(min-width: 1024px) 40vw, 90vw" width="1100" height="1375" loading="lazy" alt="Loren Fadika, avocate, debout dans son bureau" data-parallax="" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:order-1">
            <h2 className="titre-xl">Ma double formation</h2>
            <div className="riche texte-doux mt-8 text-[17px]">
              <p>
                Ma double formation en droit et en management, économie et production audiovisuelle me permet d'appréhender les projets de mes clients dans toutes leurs dimensions. Au-delà de leur environnement juridique, j'en comprends les enjeux économiques, stratégiques et opérationnels.
              </p>
              <p>
                Cette complémentarité me permet de proposer un accompagnement concret, pragmatique, au plus près des besoins et des contraintes de mes clients.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="fond-vin-profond py-20 lg:py-32">
        <div className="conteneur">
          <p className="kicker mb-10 !text-rose">Mes maîtres-mots</p>
          <ul className="maitres-mots">
            <li className="maitre-mot" data-mot="">
              <span className="maitre-mot-num">01</span>
              <span className="maitre-mot-titre">Proximité</span>
              <span className="maitre-mot-texte">Une avocate accessible et disponible.</span>
            </li>
            <li className="maitre-mot" data-mot="">
              <span className="maitre-mot-num">02</span>
              <span className="maitre-mot-titre">Clarté</span>
              <span className="maitre-mot-texte">Des explications simples, sans jargon juridique inutile, et des honoraires annoncés à l'avance.</span>
            </li>
            <li className="maitre-mot" data-mot="">
              <span className="maitre-mot-num">03</span>
              <span className="maitre-mot-titre">Pragmatisme</span>
              <span className="maitre-mot-texte">Des contrats et actes équilibrés et opérationnels.</span>
            </li>
            <li className="maitre-mot" data-mot="">
              <span className="maitre-mot-num">04</span>
              <span className="maitre-mot-titre">Détermination</span>
              <span className="maitre-mot-texte">Lorsque le contentieux est inévitable, une défense rigoureuse et engagée.</span>
            </li>
          </ul>
        </div>
      </section>
      <Echanger />
    </>
  );
}
