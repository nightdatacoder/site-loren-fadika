"use client";

import { usePathname } from "next/navigation";
import { MENU, SITE } from "@/lib/site";

export default function EnTete() {
  const chemin = usePathname() || "/";
  const actif = (href) => chemin === href || chemin.startsWith(href) || chemin + "/" === href;
  return (
    <header id="entete" className="sticky top-0 z-40 border-b border-transparent bg-white transition-colors">
      <div className="conteneur flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
        <a href="/" className="font-[family-name:var(--font-display)] text-[17px] text-ink transition-colors hover:text-accent lg:text-[19px]" aria-label={`${SITE.nom}, accueil`}>{SITE.nom}</a>
        <nav className="nav-cadre hidden lg:flex" aria-label="Navigation principale">
          {MENU.map((p) => (
            <a key={p.href} className="nav-lien" href={p.href} aria-current={actif(p.href) ? "page" : undefined}>{p.titre}</a>
          ))}
          <a className="nav-lien underline decoration-ink" href={SITE.calendly} target="_blank" rel="noopener">Rendez-vous</a>
        </nav>
        <button type="button" id="ouvrir-menu" className="nav-lien min-h-11 lg:hidden" aria-controls="menu-mobile" aria-expanded="false">Menu</button>
      </div>
    </header>
  );
}
