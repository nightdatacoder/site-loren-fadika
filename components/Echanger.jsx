export default function Echanger() {
  return (
    <section id="echanger" className="section scroll-mt-24 border-t border-border">
      <div className="conteneur grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <p className="titre-pale !text-[clamp(36px,5.4vw,76px)] !text-accent">Contact</p>
          <h2 className="titre-m mt-6 max-w-[22ch]">Parlons de votre besoin ou de votre situation</h2>
          <p className="lecture texte-doux mt-5">
            Ayant à cœur de rendre le droit accessible, le premier échange entre vous et moi ne donne lieu à aucune facturation.
          </p>
          <ul className="mt-8 space-y-1.5">
            <li><a className="lien break-all" href="mailto:loren@fdkconseil.fr">loren@fdkconseil.fr</a></li>
            <li><a className="lien" href="tel:+33184162762">01 84 16 27 62</a></li>
          </ul>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <div className="contact-appel">
            <p className="contact-appel-titre">Prendre{" "}<span className="whitespace-nowrap">rendez-vous</span></p>
            <p className="contact-appel-texte">Choisissez directement un créneau parmi les disponibilités de Maître Fadika.</p>
            {" "}
            <a className="btn contact-appel-btn" href="https://calendly.com/loren-fdkconseil" target="_blank" rel="noopener">Choisir un créneau</a>
            {" "}
            <a className="contact-appel-lien" href="/contact/">Ou écrire un message</a>
          </div>
        </div>
      </div>
    </section>
  );
}
