// Ruban : un méandre régulier (courbes de Bézier à tangentes verticales) avec des boucles parfaitement rondes
function tracerRuban(zone, traits) {
  const W = zone.offsetWidth, H = zone.offsetHeight, vh = innerHeight, m = W < 768;
  if (!W || !H) return;
  const gen = document.querySelector(".generique");
  let y0 = vh * 0.45;
  if (gen) {
    const bloc = gen.parentElement && gen.parentElement.classList.contains("pin-spacer") ? gen.parentElement : gen;
    y0 = bloc.offsetTop + bloc.offsetHeight - vh * (m ? 0.3 : 0.5);
  }
  const pas = vh * (m ? 0.75 : 0.95), xg = W * (m ? 0.1 : 0.08), xd = W * (m ? 0.9 : 0.92);
  const R = m ? W * 0.14 : Math.min(W * 0.075, 120), k = 0.5523;
  if (zone._rubanCle === W + "x" + H + "x" + vh) return;
  zone._rubanCle = W + "x" + H + "x" + vh;
  const f = (n) => n.toFixed(1);
  const cs = []; let cur = null;
  const C3 = (b, c, e) => { cs.push([cur, b, c, e]); cur = e; return ` C${f(b[0])},${f(b[1])} ${f(c[0])},${f(c[1])} ${f(e[0])},${f(e[1])}`; };
  let x = W + 40, y = y0, d = `M${f(x)},${f(y - pas * 0.2)}`, i = 0;
  // première courbe : le ruban entre doucement par la droite
  const seg = [];
  let px = x, py = y - pas * 0.2;
  cur = [px, py];
  while (py < H + pas) {
    const nx = i % 2 === 0 ? xg : xd, ny = py + pas;
    seg.push([[px, py], [px, py + pas * 0.55], [nx, ny - pas * 0.55], [nx, ny], i]);
    px = nx; py = ny; i++;
  }
  for (const [a, b, c, e, n] of seg) {
    if (n % 3 === 1) {
      // couper au milieu (de Casteljau) et insérer une boucle tangente
      const l = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
      const ab = l(a, b, .5), bc = l(b, c, .5), ce = l(c, e, .5), abc = l(ab, bc, .5), bce = l(bc, ce, .5), P = l(abc, bce, .5);
      d += C3(ab, abc, P);
      let tx = bce[0] - abc[0], ty = bce[1] - abc[1]; const tl = Math.hypot(tx, ty); tx /= tl; ty /= tl;
      const nx = -ty, ny = tx; // la boucle part vers le haut
      const s = ny > 0 ? -1 : 1, Nx = nx * s, Ny = ny * s, C = [P[0] + R * Nx, P[1] + R * Ny];
      const pt = (th) => [C[0] + R * (-Nx * Math.cos(th) + tx * Math.sin(th)), C[1] + R * (-Ny * Math.cos(th) + ty * Math.sin(th))];
      const dv = (th) => [R * (Nx * Math.sin(th) + tx * Math.cos(th)), R * (Ny * Math.sin(th) + ty * Math.cos(th))];
      for (let q = 0; q < 4; q++) {
        const t0 = q * Math.PI / 2, t1 = t0 + Math.PI / 2, p0 = pt(t0), p1 = pt(t1), d0 = dv(t0), d1 = dv(t1);
        d += C3([p0[0] + k * d0[0], p0[1] + k * d0[1]], [p1[0] - k * d1[0], p1[1] - k * d1[1]], p1);
      }
      d += C3(bce, ce, e);
    } else {
      d += C3(b, c, e);
    }
  }
  for (const t of traits) t.setAttribute("d", d);
  // table longueur → profondeur atteinte, calculée sans interroger le navigateur (rapide)
  const tab = [[0, -1e9]]; let acc = 0, maxY = -1e9;
  for (const [p0, p1, p2, p3] of cs) {
    let qx = p0[0], qy = p0[1];
    for (let j = 1; j <= 12; j++) {
      const t = j / 12, u = 1 - t, a0 = u * u * u, a1 = 3 * u * u * t, a2 = 3 * u * t * t, a3 = t * t * t;
      const X = a0 * p0[0] + a1 * p1[0] + a2 * p2[0] + a3 * p3[0], Y = a0 * p0[1] + a1 * p1[1] + a2 * p2[1] + a3 * p3[1];
      acc += Math.hypot(X - qx, Y - qy); qx = X; qy = Y; if (Y > maxY) maxY = Y; tab.push([acc, maxY]);
    }
  }
  const L = traits[traits.length - 1].getTotalLength() || acc, r = L / acc;
  for (const e of tab) e[0] *= r;
  zone._ruban = { L, tab };
}
function longueurPourY(zone, y) {
  const r = zone._ruban; if (!r) return 0;
  const t = r.tab; let lo = 0, hi = t.length - 1;
  if (y <= t[0][1]) return 0;
  if (y >= t[hi][1]) return r.L;
  while (hi - lo > 1) { const mi = (lo + hi) >> 1; if (t[mi][1] < y) lo = mi; else hi = mi; }
  return t[hi][0];
}
(function () {
  const z = document.querySelector("[data-ruban]");
  if (z) { const p = z.querySelectorAll("path"); tracerRuban(z, p); addEventListener("load", () => tracerRuban(z, p)); }
})();

// Menu mobile, formulaire et entrée par profil. Tout reste utilisable sans JavaScript.
(() => {
  // --- Menu mobile
  const menu = document.getElementById("menu-mobile");
  const ouvrir = document.getElementById("ouvrir-menu");
  const fermer = document.getElementById("fermer-menu");
  let scrollAvant = 0;
  const basculer = (ouvert) => {
    if (ouvert) {
      scrollAvant = window.scrollY;
      menu.hidden = false;
      document.documentElement.style.overflow = "hidden";
      window.lfLenis?.stop();
      fermer.focus();
    } else {
      menu.hidden = true;
      document.documentElement.style.overflow = "";
      window.lfLenis?.start();
      window.scrollTo({ top: scrollAvant, behavior: "instant" });
      ouvrir.focus();
    }
    ouvrir.setAttribute("aria-expanded", String(ouvert));
  };
  ouvrir?.addEventListener("click", () => basculer(true));
  fermer?.addEventListener("click", () => basculer(false));
  menu?.addEventListener("keydown", (e) => {
    if (e.key === "Escape") basculer(false);
    if (e.key === "Tab") {
      const f = menu.querySelectorAll("a, button");
      const premier = f[0], dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    }
  });

  // --- En-tête : fin filet après le haut de page
  const entete = document.getElementById("entete");
  const majEntete = () => entete?.classList.toggle("border-border", window.scrollY > 40);
  majEntete();
  window.addEventListener("scroll", majEntete, { passive: true });

  // --- Formulaires : style des champs, erreurs reliées, état « envoi en cours »
  for (const form of document.querySelectorAll("form[data-envoi]")) {
    for (const el of form.querySelectorAll("input:not([type=checkbox]):not([type=hidden]):not([name=site_web]), textarea, select")) {
      el.classList.add("champ");
      const err = document.getElementById(el.id + "-erreur"), aide = document.getElementById(el.id + "-aide");
      if (err) el.setAttribute("aria-invalid", "true");
      const d = [aide, err].filter(Boolean).map((x) => x.id).join(" ");
      if (d) el.setAttribute("aria-describedby", d);
    }
    form.addEventListener("submit", () => {
      const b = form.querySelector("button[type=submit]");
      if (!b) return;
      b.setAttribute("aria-disabled", "true");
      b.disabled = true;
      b.textContent = "Envoi en cours…";
      form.setAttribute("aria-busy", "true");
    });
  }

  // --- Entrée par profil : la liste devient des onglets
  for (const bloc of document.querySelectorAll("[data-profils]")) {
    const onglets = [...bloc.querySelectorAll("[data-onglet]")];
    const panneaux = [...bloc.querySelectorAll("[data-panneau]")];
    if (!onglets.length) continue;
    bloc.querySelector("[data-liste-onglets]")?.setAttribute("role", "tablist");
    const choisir = (i, focus) => {
      onglets.forEach((o, k) => {
        o.setAttribute("aria-selected", String(k === i));
        o.tabIndex = k === i ? 0 : -1;
      });
      panneaux.forEach((p, k) => { p.hidden = k !== i; });
      if (focus) onglets[i].focus();
    };
    onglets.forEach((o, i) => {
      o.setAttribute("role", "tab");
      o.id = o.id || `profil-onglet-${i}`;
      panneaux[i].setAttribute("role", "tabpanel");
      panneaux[i].setAttribute("aria-labelledby", o.id);
      o.setAttribute("aria-controls", panneaux[i].id);
      o.addEventListener("click", () => choisir(i, false));
      o.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); choisir((i + 1) % onglets.length, true); }
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); choisir((i - 1 + onglets.length) % onglets.length, true); }
      });
    });
    bloc.querySelectorAll("[data-titre-panneau]").forEach((t) => t.classList.add("sr-only"));
    choisir(0, false);
  }

  // --- Barre de rendez-vous du mobile : apparaît après le premier écran, se cache près du contact
  const barre = document.querySelector("[data-barre-mobile]");
  if (barre) {
    const contact = document.getElementById("echanger") || document.querySelector("footer");
    const majBarre = () => {
      const bas = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.9 : false;
      barre.classList.toggle("visible", window.scrollY > window.innerHeight * 0.7 && !bas);
    };
    majBarre();
    window.addEventListener("scroll", majBarre, { passive: true });
  }
})();

// --- Transitions entre les pages : un rideau lie-de-vin couvre l'écran, puis s'efface sur la page suivante
(() => {
  const rideau = document.querySelector("[data-rideau]");
  const doux = matchMedia("(prefers-reduced-motion: no-preference)").matches;
  if (!rideau || !doux || !rideau.animate) return;
  const html = document.documentElement;
  const nom = rideau.querySelector(".rideau-nom");
  const ease = "cubic-bezier(0.76, 0, 0.24, 1)";
  if (html.classList.contains("rideau-entree")) {
    // le nom n'apparaît qu'une fois sa police chargée : plus de changement de police à l'écran
    const montrer = () => html.classList.add("rideau-police");
    if (document.fonts && document.fonts.load) document.fonts.load('400 32px "Unbounded"').then(montrer, montrer); else montrer();
    const sortir = () => {
      nom.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
      rideau.animate([{ transform: "translateY(0)" }, { transform: "translateY(-101%)" }], { duration: 900, delay: 150, easing: ease, fill: "forwards" })
        .finished.then(() => { html.classList.remove("rideau-entree"); rideau.getAnimations().forEach((a) => a.cancel()); nom.getAnimations().forEach((a) => a.cancel()); });
    };
    if (document.readyState === "complete") sortir(); else window.addEventListener("load", sortir, { once: true });
    setTimeout(() => { if (html.classList.contains("rideau-entree")) sortir(); }, 2500);
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== "_self") return;
    if (a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/^https?:|^file:/.test(url.protocol)) return;
    if (url.pathname === location.pathname && url.hash) return;
    if (/^(mailto|tel):/.test(a.getAttribute("href"))) return;
    e.preventDefault();
    try { sessionStorage.setItem("lf-rideau", "1"); } catch (_) {}
    nom.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 350, fill: "forwards" });
    rideau.animate([{ transform: "translateY(101%)" }, { transform: "translateY(0)" }], { duration: 750, easing: ease, fill: "forwards" })
      .finished.then(() => { location.href = a.href; });
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) { rideau.getAnimations().forEach((x) => x.cancel()); nom.getAnimations().forEach((x) => x.cancel()); html.classList.remove("rideau-entree"); }
  });
})();

// --- Curseur (ordinateur, souris uniquement) : un carré lie-de-vin qui grossit sur les liens et les boutons
(() => {
  const c = document.querySelector("[data-curseur-global]");
  if (!c || !matchMedia("(hover: hover) and (pointer: fine)").matches || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
  let x = -100, y = -100, cx = -100, cy = -100;
  window.addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY; c.classList.add("visible");
    const cible = e.target.closest("a, button, [data-mot], label, summary");
    c.classList.toggle("sur-lien", !!cible);
    c.classList.toggle("cache", !!e.target.closest("[data-vignette]"));
    c.style.borderColor = e.target.closest(".fond-nuit, .fond-vin-profond, .pied, .generique-scene") ? "#fff" : "";
  }, { passive: true });
  document.addEventListener("pointerleave", () => c.classList.remove("visible"));
  const boucle = () => { cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; c.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; requestAnimationFrame(boucle); };
  boucle();
})();

// --- Mouvements : défilement doux (Lenis) et animations liées au défilement (GSAP ScrollTrigger).
// Uniquement transform, opacité et clip-path, pour rester fluide. Tout est coupé si le visiteur réduit les animations.
(() => {
  // Manifeste : découpe en mots et glisse de petites images dans la phrase (décoratives)
  for (const el of document.querySelectorAll("[data-incruster]")) {
    const imgs = [...document.querySelectorAll("[data-incrustes] img")];
    const texte = el.textContent.trim();
    const mots = texte.split(/\s+/);
    el.setAttribute("aria-label", texte);
    el.textContent = "";
    // les images se placent entre deux groupes de mots, jamais au milieu d'une expression
    const nu = (m) => m.toLowerCase().replace(/[.,;:!?]/g, "");
    const iMoi = mots.findIndex((m) => nu(m) === "moi");
    const places = [Math.min(2, mots.length - 1), iMoi > 2 ? iMoi : Math.round(mots.length * 0.5), mots.length - 1];
    mots.forEach((m, i) => {
      const s = document.createElement("span");
      s.className = "mot";
      s.setAttribute("aria-hidden", "true");
      s.textContent = m;
      el.appendChild(s);
      const k = places.indexOf(i);
      if (k > -1 && imgs[k]) { el.appendChild(document.createTextNode(" ")); imgs[k].setAttribute("aria-hidden", "true"); el.appendChild(imgs[k]); }
      el.appendChild(document.createTextNode(" "));
    });
  }

  const doux = matchMedia("(prefers-reduced-motion: no-preference)").matches;
  if (!doux || !window.gsap || !window.ScrollTrigger) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("js-anim");

  if (window.Lenis) {
    const lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: { offset: -80 } });
    window.lfLenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Premier écran : le générique
  const gen = document.querySelector("[data-generique]");
  if (gen) {
    const bandes = gen.querySelectorAll("[data-bande]");
    const credits = gen.querySelectorAll("[data-credit]");
    const gimg = gen.querySelector("[data-gimg]");
    const gphoto = gen.querySelector("[data-gphoto]");
    const final = gen.querySelector("[data-final]");
    const texte = gen.querySelector("[data-hero-texte]");
    const cadre = gen.querySelector("[data-cadre]");
    const cadreImg = gen.querySelector("[data-cadre-img]");
    const bulles = gen.querySelectorAll("[data-bulle]");
    // Position du cadre dans le premier écran (offsets : insensibles aux transformations)
    const boite = () => ({ t: cadre.offsetTop, l: cadre.offsetLeft, w: cadre.offsetWidth, h: cadre.offsetHeight, W: final.clientWidth, H: final.clientHeight });
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const intro = gsap.timeline({ delay: 0.1 });
      intro.fromTo(bandes, { scaleY: 5.6 }, { scaleY: 1, duration: 1.6, ease: "expo.inOut" }, 0);
      if (gimg) intro.fromTo(gimg, { scale: 1.28 }, { scale: 1.1, duration: 3.2, ease: "power2.out" }, 0);
      intro.fromTo(credits, { opacity: 0, y: 24, filter: "blur(14px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.4, ease: "power3.out", stagger: 0.22 }, 0.9);
      const tl = gsap.timeline({ scrollTrigger: { trigger: gen.querySelector("[data-pin]"), start: "top top+=84", end: "+=115%", scrub: 0.6, pin: true, anticipatePin: 1, invalidateOnRefresh: true } });
      tl.to(gen.querySelector("[data-credits]"), { opacity: 0, y: -70, duration: 0.35, ease: "none" }, 0)
        .to(gen.querySelector(".generique-defiler"), { opacity: 0, duration: 0.15 }, 0)
        .to(bandes, { yPercent: (i) => (i ? 101 : -101), duration: 0.4, ease: "none" }, 0.05)
        .to(gen.querySelector("[data-voile]"), { opacity: 0, duration: 0.5, ease: "none" }, 0.1)
        .fromTo(gphoto, { clipPath: "inset(0px 0px 0px 0px)" }, { clipPath: () => { const b = boite(); return `inset(${b.t}px ${b.W - b.l - b.w}px ${b.H - b.t - b.h}px ${b.l}px)`; }, duration: 1, ease: "power2.inOut" }, 0.1)
        .to(gimg, { x: () => { const b = boite(); return b.l + b.w / 2 - b.W / 2; }, scale: 1, duration: 1, ease: "power2.inOut" }, 0.1)
        .to(gen.querySelector("[data-scene]"), { backgroundColor: "rgba(255,255,255,0)", duration: 0.3, ease: "none" }, 0.12)
        .to(final, { opacity: 1, pointerEvents: "auto", duration: 0.45, ease: "none" }, 0.65)
        .from(texte.children, { y: 50, duration: 0.5, stagger: 0.06, ease: "power2.out" }, 0.6)
        .from(gen.querySelector(".hero-fond"), { scale: 0.85, opacity: 0, transformOrigin: "100% 0%", duration: 0.35, ease: "power2.out" }, 0.72);
      // Le plein cadre laisse place au portrait entier, puis les bulles se posent
      if (cadreImg) tl.to(cadreImg, { opacity: 1, duration: 0.25, ease: "none" }, 0.78);
      tl.to(gphoto, { opacity: 0, duration: 0.2, ease: "none" }, 0.86)
        .from(bulles, { y: 26, opacity: 0, scale: 0.94, duration: 0.3, stagger: 0.07, ease: "back.out(1.6)" }, 0.84);
      // Flottement très léger des bulles
    });
    // Sur mobile : pas d'intro défilante, la composition finale apparaît simplement
    mm.add("(max-width: 1023px)", () => {
      gsap.from(texte.children, { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.1, delay: 0.1 });
    });
  }

  // Ruban : il se déroule au fil du défilement, avec un léger retard pour la fluidité
  const zone = document.querySelector("[data-ruban]");
  if (zone) {
    const chemins = zone.querySelectorAll("path"), etat = { l: 0 };
    const appliquer = () => { const L = zone._ruban ? zone._ruban.L : 0; for (const c of chemins) { c.style.strokeDasharray = L; c.style.strokeDashoffset = Math.max(0, L - etat.l); } };
    const vers = gsap.quickTo(etat, "l", { duration: 0.9, ease: "power3.out", onUpdate: appliquer });
    const cible = () => longueurPourY(zone, scrollY + innerHeight * 0.78 - (zone.getBoundingClientRect().top + scrollY));
    ScrollTrigger.addEventListener("refresh", () => { tracerRuban(zone, chemins); appliquer(); vers(cible()); });
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: () => vers(cible()) });
    appliquer();
  }

  // Titres des pages intérieures : chaque ligne monte depuis un masque
  for (const t of document.querySelectorAll("[data-titre-ligne]")) {
    t.innerHTML = `<span class="titre-ligne-masque"><span>${t.innerHTML}</span></span>`;
    gsap.from(t.querySelector(".titre-ligne-masque > span"), { yPercent: 105, duration: 1.2, ease: "expo.out", delay: 0.15 });
  }

  // Plans larges : l'image se dévoile une seule fois, sans effet au défilement
  for (const p of document.querySelectorAll("[data-plan]")) {
    const im = p.querySelector("[data-plan-img]");
    gsap.fromTo(p, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", delay: 0.25 });
    if (im) gsap.fromTo(im, { scale: 1.18 }, { scale: 1, duration: 2.2, ease: "expo.out", delay: 0.25 });
  }

  // Maîtres-mots : chaque ligne glisse à son arrivée
  gsap.utils.toArray("[data-mot]").forEach((m) => {
    gsap.from(m, { y: 30, opacity: 0, duration: 1, ease: "expo.out", clearProps: "transform,opacity", scrollTrigger: { trigger: m, start: "top 92%", once: true } });
  });

  // Bandeau : défile en continu et accélère avec la vitesse du défilement
  const piste = document.querySelector("[data-bandeau]");
  if (piste) {
    const boucle = gsap.to(piste, { xPercent: -50, ease: "none", duration: 40, repeat: -1 });
    let vitesse = 1;
    ScrollTrigger.create({
      onUpdate: (st) => {
        const v = st.getVelocity() / 260;
        vitesse = gsap.utils.clamp(-6, 6, 1 + Math.abs(v)) * (st.direction < 0 ? -1 : 1);
        gsap.to(boucle, { timeScale: vitesse, duration: 0.2, overwrite: true });
        gsap.to(boucle, { timeScale: st.direction < 0 ? -1 : 1, duration: 1.2, delay: 0.25, ease: "power2.out" });
      },
    });
  }

  // Phrases : les mots se remplissent au fil du défilement
  for (const el of document.querySelectorAll("[data-remplir]")) {
    if (!el.querySelector(".mot")) {
    const mots = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = mots.map((m) => `<span class="mot" aria-hidden="true">${m.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c])}</span>`).join(" ");
    }
    gsap.from(el.querySelectorAll(".incruste"), { scale: 0, duration: 0.9, ease: "back.out(1.6)", stagger: 0.15, scrollTrigger: { trigger: el, start: "top 70%", once: true } });
    gsap.to(el.querySelectorAll(".mot"), { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } });
  }

  // Images : dévoilement du bas vers le haut, puis léger effet de profondeur
  for (const el of document.querySelectorAll("[data-reveal]")) {
    gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    const im = el.querySelector("[data-parallax]");
    if (im) gsap.fromTo(im, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  }

  // Galerie : chaque photo flotte à sa propre vitesse ; un curseur « Découvrir » suit la souris
  const galerie = document.querySelector("[data-galerie]");
  if (galerie) {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      galerie.querySelectorAll(".galerie > li").forEach((li, i) => {
        const d = [70, -50, 30, -70, 50, -30][i % 6];
        gsap.fromTo(li, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: li, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    const curseur = galerie.querySelector("[data-curseur]");
    if (curseur && matchMedia("(hover: hover)").matches) {
      const qx = gsap.quickTo(curseur, "x", { duration: 0.45, ease: "power3" });
      const qy = gsap.quickTo(curseur, "y", { duration: 0.45, ease: "power3" });
      galerie.addEventListener("pointermove", (e) => {
        const r = galerie.getBoundingClientRect();
        qx(e.clientX - r.left + 18); qy(e.clientY - r.top + 18);
      });
      galerie.querySelectorAll("[data-vignette]").forEach((v) => {
        v.addEventListener("pointerenter", () => curseur.classList.add("actif"));
        v.addEventListener("pointerleave", () => curseur.classList.remove("actif"));
      });
    }
  }

  // Méthode : chaque carte recule légèrement quand la suivante la recouvre
  const cartes = gsap.utils.toArray("[data-pile] > li");
  cartes.forEach((c, i) => {
    const d = c.querySelector("[data-dessin]");
    if (d) gsap.from(d, { y: 36, rotate: -3, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 78%", once: true } });
    const suivante = cartes[i + 1];
    if (!suivante) return;
    gsap.to(c, { scale: 0.94 - (cartes.length - i) * 0.005, ease: "none", scrollTrigger: { trigger: suivante, start: "top 85%", end: "top 20%", scrub: true } });
  });

  // Titres de section : montée douce
  gsap.utils.toArray(".titre-xl, .etiquette").forEach((t) => {
    gsap.from(t, { y: 40, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: t, start: "top 90%", once: true } });
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();

// --- Formulaire de contact sans serveur : ouvre la messagerie avec le message rempli
for (const form of document.querySelectorAll("form[data-mailto]")) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!form.reportValidity()) return;
    const v = (n) => (form.elements[n]?.value || "").trim();
    const nom = `${v("prenom")} ${v("nom")}`.trim();
    const corps = [
      v("objet_de_la_demande"), "",
      `${nom}`, `E-mail : ${v("e_mail")}`, v("telephone") ? `Téléphone : ${v("telephone")}` : "",
    ].filter((l, i) => l !== "" || i === 1).join("\n");
    const sujet = `Demande de contact – ${nom}`;
    window.location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
  }, true);
}
