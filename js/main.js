(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  root.classList.add("js");

  // Al recargar, la página siempre arranca desde arriba (sin recordar el scroll ni saltar a un #ancla)
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  const toTop = () => {
    window.scrollTo(0, 0);
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true });
  };
  toTop();
  window.addEventListener("beforeunload", () => window.scrollTo(0, 0));
  window.addEventListener("load", () => requestAnimationFrame(toTop));
  window.addEventListener("pageshow", (e) => e.persisted && toTop());

  const OBRAS = window.OBRAS || [];
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const motion = hasGSAP && !reduce;
  if (motion) root.classList.add("motion");
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger, ...(window.Flip ? [Flip] : []));

  const THEMES = {
    paper: { bg: "#f3ece0", fg: "#17130f" },
    ink: { bg: "#17130f", fg: "#f3ece0" },
    sky: { bg: "#74acdf", fg: "#0f2236" },
    night: { bg: "#0e1a28", fg: "#f3ece0" },
    fire: { bg: "#c9481c", fg: "#fbefe2" },
  };

  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const byCat = (c) => OBRAS.filter((o) => o.categoria === c);
  const dims = (o) => (o.w && o.h ? `width="${o.w}" height="${o.h}"` : "");
  const meta = (o) => [o.lugar, o.tecnica, o.medidas, o.anio].filter((x) => x && x !== "—").join(" · ");

  /* ------------------------------------------------------------------
     Render desde js/obras.js
     ------------------------------------------------------------------ */
  function render() {
    // Rostros
    const track = $(".hscroll__track");
    byCat("retratos").forEach((o, i) => {
      track.insertAdjacentHTML(
        "beforeend",
        `<figure class="rcard" data-id="${o.id}" data-cursor="Ver" style="--ar:${o.w && o.h ? `${o.w}/${o.h}` : "3/4"};--arn:${o.w && o.h ? (o.w / o.h).toFixed(3) : 0.75}">
          <span class="rcard__n">${pad(i + 1)}</span>
          <div class="rcard__img"><img src="${o.img}" alt="${esc(o.titulo)}" ${dims(o)} loading="lazy" decoding="async" /></div>
          <figcaption><b>${esc(o.titulo)}</b><span>${esc(o.tecnica)} · ${o.anio}</span></figcaption>
        </figure>`
      );
    });

    // Argentina
    const stack = $(".stack");
    const arg = byCat("argentina");
    arg.forEach((o, i) => {
      stack.insertAdjacentHTML(
        "beforeend",
        `<article class="acard" data-id="${o.id}" data-cursor="Ver">
          <div class="acard__img"><img src="${o.img}" alt="${esc(o.titulo)}" ${dims(o)} loading="lazy" decoding="async" /></div>
          <div class="acard__body">
            <span class="acard__idx">${pad(i + 1)} / ${pad(arg.length)}</span>
            <div>
              <h3>${esc(o.titulo)}</h3>
            </div>
            <p>${esc(o.texto || "")}</p>
            <div class="acard__meta">${[o.tecnica, o.lugar, o.anio].filter(Boolean).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          </div>
        </article>`
      );
    });

    // Murales
    const list = $(".murales__list");
    byCat("murales").forEach((o, i) => {
      list.insertAdjacentHTML(
        "beforeend",
        `<figure class="mural" data-id="${o.id}" data-cursor="Ver">
          <div class="mural__media"><img src="${o.img}" alt="${esc(o.titulo)}" ${dims(o)} loading="lazy" decoding="async" /></div>
          <figcaption>
            <span class="mural__n">${pad(i + 1)}</span>
            <span class="mural__title">${esc(o.titulo)}</span>
            <span class="mural__meta">${esc(o.lugar || "")}<br />${esc([o.tecnica, o.medidas, o.anio].filter((x) => x && x !== "—").join(" · "))}</span>
          </figcaption>
        </figure>`
      );
    });

    // Obra de autor: pared de cuadros
    const wall = $(".autor__wall");
    byCat("autor").forEach((o, i) => {
      wall.insertAdjacentHTML(
        "beforeend",
        `<figure class="apiece apiece--${i % 4}" data-id="${o.id}" data-cursor="Ver" data-speed="${[0.6, 1.2, 0.9, 1.4][i % 4]}">
          <div class="apiece__img"><img src="${o.img}" alt="${esc(o.titulo)}" ${dims(o)} loading="lazy" decoding="async" /></div>
          <figcaption><b>${esc(o.titulo)}</b><span>${esc(o.tecnica || "")} · ${o.anio}</span></figcaption>
        </figure>`
      );
    });

    // Grilla completa
    const grid = $(".grid");
    const unicas = OBRAS.filter((o) => !o.repite);
    unicas.forEach((o) => {
      grid.insertAdjacentHTML(
        "beforeend",
        `<figure class="tile" data-id="${o.id}" data-cat="${o.categoria}" data-cursor="Ver">
          <div class="tile__img"><img src="${o.img}" alt="${esc(o.titulo)}" ${dims(o)} loading="lazy" decoding="async" /></div>
          <figcaption><b>${esc(o.titulo)}</b><span>${o.anio}</span></figcaption>
        </figure>`
      );
    });
    $$(".filter").forEach((b) => {
      const f = b.dataset.filter;
      $("sup", b).textContent = f === "all" ? unicas.length : unicas.filter((o) => o.categoria === f).length;
    });

    $("#year").textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------
     Grilla tipo masonry (CSS grid + filas de 12px)
     ------------------------------------------------------------------ */
  // Las alturas se escriben en una hoja de estilos propia (no inline) para que Flip no las borre.
  const ROW = 12;
  const gridStyle = document.head.appendChild(document.createElement("style"));
  function layoutGrid() {
    const rules = [];
    $$(".tile").forEach((t) => {
      if (t.hidden) return;
      const img = $("img", t);
      const w = t.offsetWidth;
      const ratio = img.naturalWidth ? img.naturalHeight / img.naturalWidth : +img.getAttribute("height") / +img.getAttribute("width") || 1.25;
      const cap = $("figcaption", t).offsetHeight;
      rules.push(`.tile[data-id="${t.dataset.id}"]{grid-row-end:span ${Math.ceil((w * ratio + cap) / ROW)}}`);
    });
    gridStyle.textContent = rules.join("\n");
  }

  /* ------------------------------------------------------------------
     Filtros
     ------------------------------------------------------------------ */
  function setupFilters() {
    const tiles = $$(".tile");
    $$(".filter").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (btn.classList.contains("is-active")) return;
        $$(".filter").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", b === btn);
        });
        const f = btn.dataset.filter;
        const state = motion && window.Flip ? Flip.getState(tiles) : null;
        tiles.forEach((t) => (t.hidden = !(f === "all" || t.dataset.cat === f)));
        layoutGrid();
        if (state) {
          Flip.from(state, {
            duration: 0.8,
            ease: "power3.inOut",
            absolute: true,
            stagger: 0.02,
            onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.25 }),
            onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.4 }),
            onComplete: () => ScrollTrigger.refresh(),
          });
        } else if (hasGSAP) {
          ScrollTrigger.refresh();
        }
      })
    );
  }

  /* ------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------ */
  let lenis = null;
  function setupLightbox() {
    const lb = $(".lightbox");
    const img = $("img", lb);
    let list = [];
    let idx = 0;
    let lastFocus = null;

    const show = (i) => {
      idx = (i + list.length) % list.length;
      const o = list[idx];
      img.src = o.img;
      img.alt = o.titulo;
      $(".lb-title", lb).textContent = o.titulo;
      $(".lb-meta", lb).textContent = meta(o);
      if (hasGSAP) gsap.fromTo(img, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" });
    };
    const open = (id, ctx) => {
      list = ctx;
      lastFocus = document.activeElement;
      lb.hidden = false;
      lenis && lenis.stop();
      document.body.style.overflow = "hidden";
      show(list.findIndex((o) => o.id === id));
      $(".lightbox__close", lb).focus();
    };
    const close = () => {
      lb.hidden = true;
      lenis && lenis.start();
      document.body.style.overflow = "";
      lastFocus && lastFocus.focus();
    };

    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-id]");
      if (!el) return;
      const id = el.dataset.id;
      let ctx;
      if (el.classList.contains("tile")) {
        const visible = $$(".tile").filter((t) => !t.hidden).map((t) => t.dataset.id);
        ctx = OBRAS.filter((o) => visible.includes(o.id));
      } else {
        const cat = OBRAS.find((o) => o.id === id)?.categoria;
        ctx = byCat(cat);
      }
      open(id, ctx);
    });
    $(".lightbox__close", lb).addEventListener("click", close);
    $(".lightbox__nav--prev", lb).addEventListener("click", () => show(idx - 1));
    $(".lightbox__nav--next", lb).addEventListener("click", () => show(idx + 1));
    lb.addEventListener("click", (e) => e.target === lb && close());
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  /* ------------------------------------------------------------------
     Formulario → email o WhatsApp
     ------------------------------------------------------------------ */
  function setupForm() {
    const form = $("#contact-form");
    const msg = $(".form__msg", form);
    // Los botones de "Servicios" dejan elegido el tipo de trabajo en el formulario
    $$("[data-tipo]").forEach((a) =>
      a.addEventListener("click", () => {
        const radio = $(`input[name="tipo"][value="${a.dataset.tipo}"]`, form);
        if (radio) radio.checked = true;
      })
    );
    let via = "email";
    $$("button[type=submit]", form).forEach((b) => b.addEventListener("click", () => (via = b.dataset.via)));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      $$("input[required], textarea[required]", form).forEach((f) => {
        const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
        f.closest(".field").classList.toggle("is-invalid", bad);
        if (bad) ok = false;
      });
      if (!ok) {
        msg.textContent = "Completá los campos marcados, por favor.";
        return;
      }
      const d = Object.fromEntries(new FormData(form));
      const text = `Hola! Soy ${d.nombre} (${d.email}).\nMe interesa: ${d.tipo}.\n\n${d.mensaje}`;
      const url =
        via === "whatsapp"
          ? `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(text)}`
          : `mailto:${form.dataset.email}?subject=${encodeURIComponent(`Consulta: ${d.tipo}`)}&body=${encodeURIComponent(text)}`;
      window.open(url, via === "whatsapp" ? "_blank" : "_self");
      msg.textContent = via === "whatsapp" ? "Abriendo WhatsApp…" : "Abriendo tu correo…";
    });
  }

  /* ------------------------------------------------------------------
     Cursor
     ------------------------------------------------------------------ */
  function setupCursor() {
    if (!hasGSAP || matchMedia("(pointer: coarse)").matches) return;
    const c = $(".cursor");
    const label = $(".cursor__label", c);
    const xTo = gsap.quickTo(c, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(c, "y", { duration: 0.35, ease: "power3" });
    window.addEventListener("pointermove", (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    });
    document.addEventListener("pointerover", (e) => {
      const t = e.target.closest("[data-cursor]");
      c.classList.toggle("is-big", !!t);
      if (t) label.textContent = t.dataset.cursor;
    });
  }

  /* ------------------------------------------------------------------
     Utilidades de texto
     ------------------------------------------------------------------ */
  function splitChars(el) {
    const text = el.textContent;
    el.setAttribute("aria-label", text);
    el.innerHTML = [...text].map((ch) => `<span class="char" aria-hidden="true">${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("");
    return $$(".char", el);
  }
  function splitWords(el) {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="word">${esc(w)}</span>`).join(" ");
    return $$(".word", el);
  }

  /* ------------------------------------------------------------------
     Loader
     ------------------------------------------------------------------ */
  function runLoader(onDone) {
    const loader = $(".loader");
    const count = $(".loader__count span");
    const imgs = $$(".hero img, .zoom img");
    let loaded = 0;
    const total = imgs.length + 1; // + fuentes
    const progress = { v: 0 };
    let finished = false;

    const tick = () => {
      const target = Math.round((loaded / total) * 100);
      gsap.to(progress, { v: target, duration: 0.4, onUpdate: () => (count.textContent = Math.round(progress.v)) });
      if (loaded >= total) finish();
    };
    const finish = () => {
      if (finished) return;
      finished = true;
      gsap.to(progress, {
        v: 100,
        duration: 0.3,
        onUpdate: () => (count.textContent = Math.round(progress.v)),
        onComplete: () => {
          gsap.to(loader, { yPercent: -100, duration: 1, ease: "expo.inOut", onComplete: () => loader.remove() });
          onDone();
        },
      });
    };
    imgs.forEach((img) => {
      if (img.complete) loaded++;
      else img.addEventListener("load", () => (loaded++, tick()), { once: true }), img.addEventListener("error", () => (loaded++, tick()), { once: true });
    });
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => (loaded++, tick()));
    tick();
    setTimeout(finish, 3500); // nunca esperar más de 3.5s
  }

  /* ------------------------------------------------------------------
     Animaciones
     ------------------------------------------------------------------ */
  function setupMotion() {
    if (ScrollTrigger.clearScrollMemory) ScrollTrigger.clearScrollMemory("manual");
    window.scrollTo(0, 0);

    gsap.set(root, { "--bg": THEMES.paper.bg, "--fg": THEMES.paper.fg });

    // Scroll suave
    if (window.Lenis) {
      lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      lenis.stop();
      window.__lenis = lenis;
    }
    $$('a[href^="#"]').forEach((a) =>
      a.addEventListener("click", (e) => {
        const target = $(a.getAttribute("href"));
        if (!target) return;
        e.preventDefault();
        lenis ? lenis.scrollTo(target, { duration: 1.6 }) : target.scrollIntoView({ behavior: "smooth" });
      })
    );

    // ── Hero: intro ─────────────────────────────────────
    const chars = $$(".hero__title .split").flatMap(splitChars);
    const floats = $$(".float");
    gsap.set(chars, { yPercent: 115 });
    gsap.set(floats, { scale: 0, opacity: 0 });
    gsap.set([".hero__kicker", ".hero__sub", ".hero__ctas", ".badge", ".scroll-hint", ".nav"], { opacity: 0, y: 20 });

    const intro = () => {
      const tl = gsap.timeline({ delay: 0.35, onComplete: () => lenis && lenis.start() });
      tl.to(chars, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.045 })
        .to(floats, { scale: 1, opacity: 1, duration: 1.1, ease: "back.out(1.4)", stagger: { each: 0.08, from: "random" } }, "-=0.9")
        .to([".hero__kicker", ".hero__sub", ".hero__ctas", ".badge", ".scroll-hint", ".nav"], { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" }, "-=0.8");
      if (!lenis) tl.eventCallback("onComplete", null);
    };

    // Hero: parallax con el mouse
    if (!matchMedia("(pointer: coarse)").matches) {
      const movers = floats.map((f) => ({
        d: +f.dataset.depth,
        x: gsap.quickTo(f, "x", { duration: 1.2, ease: "power3" }),
        y: gsap.quickTo(f, "y", { duration: 1.2, ease: "power3" }),
      }));
      $(".hero").addEventListener("pointermove", (e) => {
        const nx = e.clientX / innerWidth - 0.5;
        const ny = e.clientY / innerHeight - 0.5;
        movers.forEach((m) => (m.x(nx * 60 * m.d), m.y(ny * 60 * m.d)));
      });
    }

    // Hero: salida al scrollear
    floats.forEach((f) => {
      const d = +f.dataset.depth;
      gsap.to(f, {
        yPercent: -90 * d - 40,
        rotate: (Math.random() - 0.5) * 30,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
    });
    gsap.to(".hero__content", {
      yPercent: 35,
      scale: 0.92,
      opacity: 0.15,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });

    // ── Manifiesto: palabras que se encienden ───────────
    const words = splitWords($("[data-words]"));
    gsap.fromTo(
      words,
      { opacity: 0.12 },
      { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ".manifesto", start: "top 70%", end: "bottom 60%", scrub: true } }
    );

    // ── Servicios: tarjetas que entran y fotos que se abren ──
    $$(".service").forEach((s, i) => {
      gsap
        .timeline({ scrollTrigger: { trigger: s, start: "top 88%", end: "top 35%", scrub: 1 } })
        .from(s, { y: 120, opacity: 0, rotate: i % 2 ? 2 : -2, ease: "power2.out" }, 0)
        .fromTo($(".service__img", s), { clipPath: "inset(30% 0% 30% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0)
        .fromTo($(".service__img img", s), { scale: 1.3 }, { scale: 1, ease: "none" }, 0);
    });

    // ── Rostros: scroll horizontal ──────────────────────
    const track = $(".hscroll__track");
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    const hTween = gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: {
        trigger: ".rostros",
        start: "top top",
        end: () => "+=" + dist(),
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });
    $$(".rcard").forEach((card, i) => {
      const img = $("img", card);
      gsap.fromTo(img, { xPercent: -7 }, {
        xPercent: 7,
        ease: "none",
        scrollTrigger: { trigger: card, containerAnimation: hTween, start: "left right", end: "right left", scrub: true },
      });
      gsap.from(card, {
        y: i % 2 ? 120 : -120,
        rotate: i % 2 ? 6 : -6,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: card, containerAnimation: hTween, start: "left 95%", toggleActions: "play none none reverse" },
      });
    });

    // ── Zoom: del retrato al ídolo ──────────────────────
    gsap
      .timeline({
        scrollTrigger: { trigger: ".zoom", start: "top top", end: "+=150%", pin: true, scrub: 1, anticipatePin: 1 },
      })
      .fromTo(".zoom__frame img", { scale: 1.4 }, { scale: 1, ease: "none" }, 0)
      .to(".zoom__frame", { width: "100vw", height: "100vh", maxHeight: "100vh", borderRadius: 0, ease: "power2.inOut" }, 0)
      .to(".zoom__word--l", { xPercent: -80, opacity: 0, ease: "power1.in" }, 0)
      .to(".zoom__word--r", { xPercent: 80, opacity: 0, ease: "power1.in" }, 0);

    // ── Argentina: marquee con velocidad del scroll ─────
    const marquee = gsap.to(".marquee__row", { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
    if (lenis) {
      lenis.on("scroll", ({ velocity }) => {
        const v = gsap.utils.clamp(-6, 6, velocity / 6);
        gsap.to(marquee, { timeScale: v < 0 ? -1 + v : 1 + v, duration: 0.3, overwrite: true });
      });
    }

    // ── Argentina: cartas apiladas ───────────────────────
    const cards = $$(".acard");
    if (cards.length > 1) {
      gsap.set(cards.slice(1), { y: () => innerHeight });
      cards.forEach((c, i) => gsap.set(c, { zIndex: i + 1, filter: "brightness(1)" }));
      const stl = gsap.timeline({
        scrollTrigger: {
          trigger: ".stack",
          start: "top top",
          end: () => "+=" + innerHeight * (cards.length - 1) * 0.9,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      cards.forEach((c, i) => {
        if (!i) return;
        stl.to(c, { y: 0, ease: "power2.out", duration: 1 }, i - 1);
        stl.to(cards[i - 1], { scale: 0.9, y: -24, rotate: i % 2 ? -2.5 : 2.5, filter: "brightness(.75)", ease: "none", duration: 1 }, i - 1);
        stl.fromTo($("img", c), { scale: 1.3 }, { scale: 1, ease: "none", duration: 1 }, i - 1);
      });
    }

    // ── Obra de autor: cuadros a distintas velocidades ──
    $$(".apiece").forEach((p) => {
      const sp = +p.dataset.speed;
      gsap.fromTo(p, { y: 140 * sp }, { y: -140 * sp, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from($("img", p), { scale: 1.25, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "center center", scrub: true } });
    });

    // ── Murales: revelado con clip-path ─────────────────
    $$(".mural").forEach((m) => {
      const media = $(".mural__media", m);
      gsap
        .timeline({ scrollTrigger: { trigger: m, start: "top 90%", end: "center 55%", scrub: true } })
        .fromTo(media, { clipPath: "inset(22% 18% 22% 18% round 6px)" }, { clipPath: "inset(0% 0% 0% 0% round 6px)", ease: "none" }, 0)
        .fromTo($("img", media), { scale: 1.35 }, { scale: 1, ease: "none" }, 0)
        .from($(".mural__n", m), { yPercent: 100, opacity: 0, ease: "none" }, 0.4)
        .from([$(".mural__title", m), $(".mural__meta", m)], { y: 30, opacity: 0, ease: "none", stagger: 0.1 }, 0.5);
    });

    // ── Trayectoria: cita + línea de tiempo que se dibuja ──
    gsap.from(".trayectoria blockquote p", {
      yPercent: 40,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: { trigger: ".trayectoria", start: "top 70%" },
    });
    gsap.fromTo(
      ".timeline",
      { "--line": 0 },
      { "--line": 1, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 75%", end: "bottom 60%", scrub: true } }
    );
    $$(".milestone").forEach((m) =>
      gsap.from(m, { x: -60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: m, start: "top 82%" } })
    );

    // ── Grilla: entrada por tandas ──────────────────────
    gsap.set(".tile", { opacity: 0, y: 60 });
    ScrollTrigger.batch(".tile", {
      start: "top 92%",
      once: true,
      onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 }),
    });

    // ── Encargos ────────────────────────────────────────
    $$(".step").forEach((s) =>
      gsap.from(s, { y: 80, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: s, start: "top 85%" } })
    );

    // ── Contacto: palabra gigante que se desliza ────────
    gsap.fromTo(
      ".contacto__big span",
      { xPercent: 25 },
      { xPercent: -10, ease: "none", scrollTrigger: { trigger: ".contacto", start: "top bottom", end: "top 20%", scrub: true } }
    );

    // ── Progreso ────────────────────────────────────────
    gsap.to(".progress span", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

    // ── Cambio de colores por sección (al final: ya existen los pins) ──
    const setTheme = (name) => {
      const t = THEMES[name];
      if (t) gsap.to(root, { "--bg": t.bg, "--fg": t.fg, duration: 0.8, ease: "power2.out", overwrite: true });
    };
    $$("[data-theme]").forEach((sec) =>
      ScrollTrigger.create({
        // si la sección está fijada (pin), usamos su contenedor para que el rango incluya todo el recorrido
        trigger: sec.parentElement.classList.contains("pin-spacer") ? sec.parentElement : sec,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => self.isActive && setTheme(sec.dataset.theme),
      })
    );

    runLoader(intro);
  }

  /* ------------------------------------------------------------------
     Arranque
     ------------------------------------------------------------------ */
  render();
  layoutGrid();
  setupFilters();
  setupLightbox();
  setupForm();
  setupCursor();

  if (motion) {
    setupMotion();
  } else {
    $(".loader")?.remove();
    $$("[data-count]").forEach((el) => (el.textContent = el.dataset.count));
  }

  // Recalcular cuando cargan imágenes / cambia el tamaño
  let rt;
  const refresh = () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      layoutGrid();
      hasGSAP && ScrollTrigger.refresh();
    }, 150);
  };
  $$(".grid img").forEach((img) => img.complete || img.addEventListener("load", refresh, { once: true }));
  window.addEventListener("resize", refresh);
  window.addEventListener("load", refresh);
})();
