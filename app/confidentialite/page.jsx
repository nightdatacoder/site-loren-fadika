export const metadata = {
  title: {
    absolute: "Politique de confidentialité | Loren Fadika, avocate à Paris"
  },
  description: "Loren Fadika, Avocate au Barreau de Paris.",
  alternates: {
    canonical: "/confidentialite/"
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Loren Fadika",
    title: "Politique de confidentialité"
  }
};

export default function PageConfidentialite() {
  return (
    <>
      <section className="entete conteneur">
        <nav aria-label="Fil d'Ariane" className="text-[12.5px] text-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            <li><a className="hover:text-accent" href="/">Accueil</a><span className="ml-2" aria-hidden="true">/</span></li>
            <li aria-current="page" className="text-ink">Politique de confidentialité</li>
          </ol>
        </nav>
        <div className="entete-grille entete-grille-long">
          <h1 className="entete-titre entete-titre-long" data-titre-ligne="">Politique de confidentialité</h1>
        </div>
      </section>
      <section className="conteneur py-14 lg:py-20">
        <div className="riche lecture mx-auto text-[16px]">
          <p><i>Dernière mise à jour : 29 décembre 2026</i></p>
          <p>
            Ce site internet veille au respect du Règlement général sur la protection des données (RGPD) et de la loi Informatique et Libertés du 6 janvier 1978.
          </p>
          <h2>Qui est responsable de vos données ?</h2>
          <p>
            Maître Loren Fadika, avocate au Barreau de Paris, 222 rue du Faubourg Saint-Honoré, 75008 Paris. Pour toute question sur cette politique de confidentialité :
            {" "}
            <a href="mailto:loren@fdkconseil.fr">loren@fdkconseil.fr</a>
            .
          </p>
          <h2>Quelles données sont collectées, et pour quelles finalités ?</h2>
          <p>
            Le site internet recueille les données que vous lui transmettez par le formulaire de contact : vos prénom, nom, e-mail et téléphone, ainsi que l’objet et le contenu de votre demande.
          </p>
          <p>
            Vos coordonnées, l’objet et le contenu de votre demande sont nécessaires pour vous répondre : sans ces informations, le cabinet ne pourra pas donner suite à votre message.
          </p>
          <p>Ces données servent à :</p>
          <ul><li>répondre à votre demande ;</li><li>assurer le suivi de votre dossier si vous devenez client du cabinet.</li></ul>
          <p>
            Dans le formulaire de contact, décrivez votre situation en quelques lignes. N’envoyez pas de pièces ni de données sensibles avant que le cabinet ne vous y invite.
          </p>
          <h2>Combien de temps sont-elles conservées ?</h2>
          <p>Les données sont conservées pendant la durée strictement nécessaire au traitement de la demande de contact.</p>
          <p>
            En cas d’ouverture de dossier, ces données sont conservées pendant 5 ans après le dernier acte juridique effectué dans votre intérêt, sauf obligation légale contraire de l’avocat.
          </p>
          <h2>Qui y a accès ?</h2>
          <p>
            Vos données sont destinées au cabinet Loren Fadika, tenu au secret professionnel. Elles ne sont ni vendues, ni louées, ni utilisées à des fins publicitaires.
          </p>
          <p>
            Elles peuvent être traitées par les prestataires techniques nécessaires au bon fonctionnement du site dans la limite de leur mission. Elles peuvent aussi être communiquées aux autorités lorsque la loi l’exige.
          </p>
          <p>Certaines données peuvent être transférées en dehors de l’Union européenne.</p>
          <h2>Quels sont vos droits ?</h2>
          <p>
            Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, la limitation de leur traitement ou, lorsque la loi le prévoit, leur portabilité. Vous pouvez également vous opposer aux traitements fondés sur l’intérêt légitime du cabinet.
          </p>
          <p>
            Vous pouvez exercer ces droits en écrivant à l’adresse e-mail suivante :
            {" "}
            <a href="mailto:loren@fdkconseil.fr">loren@fdkconseil.fr</a>
            . Le cabinet peut vous demander de confirmer votre identité.
          </p>
          <p>Vous pouvez adresser une réclamation à la CNIL.</p>
          <h2>Et les cookies ?</h2>
          <p>
            Ce site n’utilise que des cookies strictement nécessaires à son fonctionnement. Il n’utilise ni cookie publicitaire ni outil de mesure d’audience soumis à consentement.
          </p>
          <h2>Modifications</h2>
          <p>Cette politique peut évoluer. La date en haut de page indique la dernière version en vigueur.</p>
        </div>
      </section>
    </>
  );
}
