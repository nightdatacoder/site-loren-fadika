export default function PiedDePage() {
  return (
    <footer className="pied mt-auto">
      <div className="conteneur py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="titre-pale !normal-case !text-[clamp(30px,4.4vw,60px)] !text-white">Loren Fadika</p>
            <p className="kicker mt-4">Avocate au Barreau de Paris</p>
            {" "}
            <a href="https://calendly.com/loren-fdkconseil" className="btn mt-8 bg-white text-accent-dark hover:bg-rose" target="_blank" rel="noopener">
              Prendre rendez-vous
            </a>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:col-start-8">
            <div>
              <p className="kicker text-rose">Pages</p>
              <ul className="mt-4 space-y-1.5">
                <li><a className="hover:text-accent" href="/a-propos/">À propos</a></li>
                <li><a className="hover:text-accent" href="/expertises/">Secteurs d'intervention</a></li>
                <li><a className="hover:text-accent" href="/honoraires/">Honoraires</a></li>
                <li><a className="hover:text-accent" href="/actualites/">Actualités</a></li>
                <li><a className="hover:text-accent" href="/contact/">Contact</a></li>
                <li><a className="hover:text-accent" href="https://www.instagram.com/lorenfadikaavocate/" target="_blank" rel="noopener">Instagram</a></li>
              </ul>
            </div>
            <div>
              <p className="kicker text-rose">Contact</p>
              <ul className="mt-4 space-y-1.5">
                <li className="whitespace-pre-line">{"222 rue du Faubourg Saint-Honoré\n75008 Paris"}</li>
                <li className="text-[13.5px] text-muted">Déplacement dans toute la France. Présence régulière en Côte d'Ivoire.</li>
                <li><a className="hover:text-accent" href="tel:+33184162762">01 84 16 27 62</a></li>
                <li><a className="break-all hover:text-accent" href="mailto:loren@fdkconseil.fr">loren@fdkconseil.fr</a></li>
                <li><a className="hover:text-accent" href="https://wa.me/33184162762" target="_blank" rel="noopener">WhatsApp</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-white/15 pt-6 text-[12.5px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Loren Fadika</p>
          <p className="flex gap-6">
            <a className="flex min-h-9 items-center hover:text-accent" href="/mentions-legales/">Mentions légales</a>
            <a className="flex min-h-9 items-center hover:text-accent" href="/confidentialite/">Politique de confidentialité</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
