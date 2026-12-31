export const metadata = {
  title: {
    absolute: "Contact et prise de rendez-vous | Loren Fadika, avocate à Paris"
  },
  description: "Contacter Loren Fadika, avocate au Barreau de Paris : rendez-vous en ligne, e-mail, formulaire. 222 rue du Faubourg Saint-Honoré, 75008 Paris.",
  alternates: {
    canonical: "/contact/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "Contact et prise de rendez-vous",
    description: "Contacter Loren Fadika, avocate au Barreau de Paris : rendez-vous en ligne, e-mail, formulaire. 222 rue du Faubourg Saint-Honoré, 75008 Paris."
  }
};

export default function PageContact() {
  return (
    <>
      <section className="entete conteneur">
        <nav aria-label="Fil d'Ariane" className="text-[12.5px] text-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            <li><a className="hover:text-accent" href="/">Accueil</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li aria-current="page" className="text-ink">Contact</li>
          </ol>
        </nav>
        <div className="entete-grille entete-grille-long">
          <h1 className="entete-titre entete-titre-long" data-titre-ligne="">Parlons de votre besoin ou de votre situation</h1>
          <div className="entete-texte"><p className="entete-accroche">Pour toute demande d'intervention :</p></div>
        </div>
      </section>
      <section className="conteneur">
        <div className="grid gap-12 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
          <div className="lg:col-span-5">
            <dl>
              <div className="border-t border-border py-5">
                <dt className="kicker">Rendez-vous</dt>
                <dd className="mt-3">
                  <a className="btn btn-vin" href="https://calendly.com/loren-fdkconseil" target="_blank" rel="noopener">Prendre rendez-vous en ligne</a>
                </dd>
              </div>
              <div className="border-t border-border py-5">
                <dt className="kicker">E-mail</dt>
                <dd className="mt-2"><a className="lien text-[17px]" href="mailto:loren@fdkconseil.fr">loren@fdkconseil.fr</a></dd>
              </div>
              <div className="border-t border-border py-5">
                <dt className="kicker">Téléphone et WhatsApp</dt>
                <dd className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a className="lien text-[17px]" href="tel:+33184162762">01 84 16 27 62</a>
                  <a className="btn btn-contour" href="https://wa.me/33184162762" target="_blank" rel="noopener">Écrire sur WhatsApp</a>
                </dd>
              </div>
              <div className="border-y border-border py-5">
                <dt className="kicker">Bureaux</dt>
                <dd className="mt-2 whitespace-pre-line">{"222 rue du Faubourg Saint-Honoré\n75008 Paris"}</dd>
                <dd className="mt-1 text-muted">Déplacement dans toute la France. Présence régulière en Côte d'Ivoire.</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <form action="mailto:loren@fdkconseil.fr" method="get" data-mailto="loren@fdkconseil.fr" className=" bg-section p-6 sm:p-10" data-envoi="">
              <p className="etiquette !text-[22px]">Écrivez-moi</p>
              <div aria-live="polite" />
              <div className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                <div className="">
                  <label htmlFor="id_nom" className="block text-[13.5px] font-medium">Nom{" "}<span className="text-accent" aria-hidden="true">*</span></label>
                  <div className="mt-2"><input type="text" name="nom" maxLength="255" required id="id_nom" /></div>
                </div>
                <div className="">
                  <label htmlFor="id_prenom" className="block text-[13.5px] font-medium">
                    Prénom
                    {" "}
                    <span className="text-accent" aria-hidden="true">*</span>
                  </label>
                  <div className="mt-2"><input type="text" name="prenom" maxLength="255" required id="id_prenom" /></div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="id_e_mail" className="block text-[13.5px] font-medium">
                    E-mail
                    {" "}
                    <span className="text-accent" aria-hidden="true">*</span>
                  </label>
                  <div className="mt-2"><input type="email" name="e_mail" maxLength="320" required id="id_e_mail" /></div>
                </div>
                <div className="">
                  <label htmlFor="id_telephone" className="block text-[13.5px] font-medium">
                    Téléphone
                    {" "}
                    <span className="text-muted">(facultatif)</span>
                  </label>
                  <div className="mt-2"><input type="text" name="telephone" maxLength="255" id="id_telephone" /></div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="id_objet_de_la_demande" className="block text-[13.5px] font-medium">
                    Objet de la demande
                    {" "}
                    <span className="text-accent" aria-hidden="true">*</span>
                  </label>
                  <p id="id_objet_de_la_demande-aide" className="mt-1 text-[14px] text-muted">Quelques mots suffisent.</p>
                  <div className="mt-2">
                    <textarea name="objet_de_la_demande" cols="40" rows="10" required aria-describedby="id_objet_de_la_demande_helptext" id="id_objet_de_la_demande" defaultValue={"\n"} />
                  </div>
                </div>
              </div>
              <p className="mt-2 text-[14px] text-muted"><span className="text-accent" aria-hidden="true">*</span>{" "}Champ obligatoire</p>
              <button type="submit" className="btn btn-sombre mt-8 w-full sm:w-auto">Envoyer par e-mail</button>
              <p className="mt-3 text-[14px] text-muted">Votre messagerie s’ouvre avec le message déjà rempli. Il ne reste qu’à l’envoyer.</p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
