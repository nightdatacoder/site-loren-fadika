export default function MenuMobile() {
  return (
    <div id="menu-mobile" hidden className="fixed inset-0 z-50 overflow-y-auto bg-white" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="conteneur flex h-[72px] items-center justify-between">
        <span className="font-[family-name:var(--font-display)] text-[17px]">Loren Fadika</span>
        {" "}
        <button type="button" id="fermer-menu" className="nav-lien min-h-11">Fermer</button>
      </div>
      <nav className="conteneur pt-8 pb-12" aria-label="Menu">
        <ul className="space-y-2">
          <li><a className="block py-1 font-[family-name:var(--font-display)] text-[38px] leading-tight hover:text-accent" href="/">Accueil</a></li>
          <li><a className="block py-1 font-[family-name:var(--font-display)] text-[38px] leading-tight hover:text-accent" href="/a-propos/">À propos</a></li>
          <li>
            <a className="block py-1 font-[family-name:var(--font-display)] text-[38px] leading-tight hover:text-accent" href="/expertises/">
              Secteurs d'intervention
            </a>
          </li>
          <li>
            <a className="block py-1 font-[family-name:var(--font-display)] text-[38px] leading-tight hover:text-accent" href="/honoraires/">Honoraires</a>
          </li>
          <li>
            <a className="block py-1 font-[family-name:var(--font-display)] text-[38px] leading-tight hover:text-accent" href="/actualites/">Actualités</a>
          </li>
          <li><a className="block py-1 font-[family-name:var(--font-display)] text-[38px] leading-tight hover:text-accent" href="/contact/">Contact</a></li>
        </ul>
        {" "}
        <a href="https://calendly.com/loren-fdkconseil" className="btn btn-primaire mt-10" target="_blank" rel="noopener">Prendre rendez-vous</a>
        {" "}
        <ul className="mt-10 space-y-1 text-[15px]">
          <li><a className="hover:text-accent" href="mailto:loren@fdkconseil.fr">loren@fdkconseil.fr</a></li>
          <li><a className="hover:text-accent" href="tel:+33184162762">01 84 16 27 62</a></li>
        </ul>
      </nav>
    </div>
  );
}
