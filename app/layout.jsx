import EnTete from "@/components/EnTete";
import MenuMobile from "@/components/MenuMobile";
import PiedDePage from "@/components/PiedDePage";
import BarreMobile from "@/components/BarreMobile";
import Scripts from "@/components/Scripts";
import { SITE } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE.domaine),
  icons: { icon: { url: "/static/img/favicon.svg", type: "image/svg+xml" }, apple: "/static/img/apple-touch-icon.png" },
};

// Ajoute la classe « js » et gère le rideau d'entrée avant l'affichage (évite un flash)
const SCRIPT_TETE = `document.documentElement.classList.add("js");try{if(sessionStorage.getItem("lf-rideau")==="1"&&matchMedia("(prefers-reduced-motion: no-preference)").matches){document.documentElement.classList.add("rideau-entree")}sessionStorage.removeItem("lf-rideau")}catch(e){}`;

const DONNEES_STRUCTUREES = {
  "@context": "https://schema.org",
  "@type": "Attorney",
  name: SITE.nom,
  description: SITE.titrePro,
  email: SITE.email,
  telephone: SITE.telephone,
  address: { "@type": "PostalAddress", streetAddress: "222 rue du Faubourg Saint-Honoré", postalCode: "75008", addressLocality: "Paris", addressCountry: "FR" },
  url: SITE.domaine + "/",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TETE }} />
        <link rel="preload" href="/static/fonts/unbounded-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/static/fonts/archivo-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="stylesheet" href="/static/css/site.css" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DONNEES_STRUCTUREES) }} />
      </head>
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus: focus:bg-white focus:px-4 focus:py-2">Aller au contenu</a>
        <EnTete />
        <MenuMobile />
        <main id="contenu" className="flex-1 ruban-page">
          {children}
        </main>
        <PiedDePage />
        <BarreMobile />
        {/* Rideau des transitions entre les pages et curseur */}
        <div className="rideau" aria-hidden="true" data-rideau=""><span className="rideau-nom">{SITE.nom}</span></div>
        <div className="curseur" aria-hidden="true" data-curseur-global=""></div>
        <Scripts />
      </body>
    </html>
  );
}
