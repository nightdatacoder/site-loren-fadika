"use client";

import { useEffect } from "react";

// Animations du site (GSAP, ScrollTrigger, Lenis) et comportements (menu, formulaire, ruban…).
// Chargés dans l'ordre, une fois la page affichée, comme dans la version d'origine.
const FICHIERS = [
  "/static/js/vendor/gsap.min.js",
  "/static/js/vendor/ScrollTrigger.min.js",
  "/static/js/vendor/lenis.min.js",
  "/static/js/site.js",
];

export default function Scripts() {
  useEffect(() => {
    if (window.__siteCharge) return;
    window.__siteCharge = true;
    for (const src of FICHIERS) {
      const s = document.createElement("script");
      s.src = src;
      s.async = false;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
