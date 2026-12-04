/* Renders content from js/content.js and runs all page interactions. */
(() => {
  "use strict";
  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#0a66c2"/><path fill="#fff" d="M7.1 9.5H4.6V19h2.5V9.5ZM5.85 5.3a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9ZM19.4 13.6c0-2.6-1.4-4.3-3.6-4.3-1.3 0-2.2.7-2.6 1.4V9.5h-2.4V19h2.5v-4.9c0-1.3.5-2.3 1.8-2.3 1.2 0 1.7 1 1.7 2.3V19h2.6v-5.4Z"/></svg>',
    leetcode: '<svg viewBox="0 0 24 24"><path fill="#ffa116" d="M13.48 1.02a1.37 1.37 0 0 0-.96.43L4.3 10.26a5.1 5.1 0 0 0-1.2 2 5.6 5.6 0 0 0 1.27 5.5l4.34 4.35c2.1 2.1 5.56 2.1 7.66 0l2.43-2.5a1.38 1.38 0 0 0-1.97-1.93l-2.48 2.5c-1.05 1.05-2.79 1.05-3.84 0l-4.33-4.38a2.84 2.84 0 0 1-.05-3.89L14.48 3.4a1.38 1.38 0 0 0-1-2.38Z"/><path fill="#b3b3b3" d="M18.97 12.42H10.2a1.38 1.38 0 0 0 0 2.76h8.77a1.38 1.38 0 0 0 0-2.76Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    gh: '<svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.6 16 2.5a13.4 13.4 0 0 0-7 0C6.3.6 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22"/></svg>',
    doc: '<svg viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z"/><path d="M14 3v6h6M8 13h8M8 17h6"/></svg>',
    ext: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg>',
  };

  /* ───────────── Render ───────────── */
  function render() {
    // Loader
    $(".loader__first").textContent = S.name.first;
    $(".loader__last").textContent = S.name.last;
    $(".loader__sub span").textContent = S.loader.subtitle;
    $(".loader__steps").innerHTML = S.loader.steps.map((s) => `<span>${esc(s)}</span>`).join("");

    // Hero
    $(".hero__intro").textContent = S.hero.intro;
    $(".hero__tagline").textContent = S.hero.tagline;
    $("#connectBtn").href = S.links.linkedin;

    // About
    $(".about__body").innerHTML =
      S.about.map((p) => `<p>${esc(p)}</p>`).join("") +
      `<a class="pill" href="${esc(S.aboutButton.href)}" target="_blank" rel="noopener">${ICONS.gh.replace("<svg", '<svg aria-hidden="true"')} ${esc(S.aboutButton.label)}</a>`;

    // Experience
    $(".timeline__items").innerHTML = S.experience
      .map(
        (e, i) => `
      <article class="tl reveal-tl">
        <span class="tl__dot" aria-hidden="true"></span>
        <div class="tl__card card">
          <span class="tl__num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
          <span class="tl__org">${esc(e.org)}</span>
          <div class="tl__logo" aria-hidden="true">${esc(e.monogram)}</div>
          <h3 class="tl__role">${esc(e.role)}</h3>
          <ul class="tl__points">${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>
        <div class="tl__date">${esc(e.dates)}</div>
      </article>`
      )
      .join("");

    // Projects
    const line = (l) => {
      const [type, a, b] = l;
      if (type === "kv") return `<div class="kv"><b>${esc(a)}</b> = <em>${esc(b)}</em></div>`;
      return `<div class="${type}">${esc(a)}</div>`;
    };
    $(".projects").innerHTML = S.projects
      .map(
        (p) => `
      <article class="proj card reveal">
        <div class="proj__meta"><span class="chip-tag">${esc(p.tag)}</span><span class="proj__date">${esc(p.date)}</span></div>
        <div class="browser">
          <div class="browser__bar"><span class="browser__dots"><i></i><i></i><i></i></span><span class="browser__url">${esc(p.url)}</span></div>
          <div class="term" aria-hidden="true">${p.terminal.map(line).join("")}</div>
          <div class="browser__overlay"><a class="pill" href="${esc(p.repo)}" target="_blank" rel="noopener" tabindex="-1">View on GitHub ${ICONS.ext}</a></div>
        </div>
        <h3 class="proj__name">${esc(p.name)}</h3>
        <p class="proj__desc">${esc(p.description)}</p>
        <div class="proj__tech">${p.tech.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <div class="proj__links">
          <a href="${esc(p.repo)}" target="_blank" rel="noopener" aria-label="${esc(p.name)} on GitHub">${ICONS.gh} GitHub</a>
          <a href="${esc(p.repo)}#readme" target="_blank" rel="noopener" aria-label="${esc(p.name)} documentation">${ICONS.doc} Docs</a>
        </div>
      </article>`
      )
      .join("");

    // Skills
    const cats = Object.entries(S.skillCategories);
    $(".skills__tabs").innerHTML = cats
      .map(([k, v], i) => `<button type="button" role="tab" data-cat="${k}" aria-selected="${i === 0}">${esc(v)}</button>`)
      .join("");
    $(".skills__grid").innerHTML = S.skills
      .map(
        (s) => `
      <div class="skill" data-cat="${s.cat}">
        ${s.icon ? `<img src="assets/icons/${s.icon}.svg" alt="" width="34" height="34" loading="lazy" class="${s.light ? "light" : ""}">` : `<b class="skill__glyph" aria-hidden="true">${esc(s.glyph || "◆")}</b>`}
        <span>${esc(s.name)}</span>
      </div>`
      )
      .join("");

    // Certifications (hidden when empty)
    if (S.certifications && S.certifications.length) {
      $("#certs").hidden = false;
      $(".certs").innerHTML = S.certifications
        .map(
          (c) => `
        <article class="cert card reveal">
          <div class="cert__img"><img src="${esc(c.image)}" alt="${esc(c.title)} certificate" loading="lazy"></div>
          <h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>
          ${c.link ? `<a class="pill" href="${esc(c.link)}" target="_blank" rel="noopener">View Credentials ${ICONS.ext}</a>` : ""}
        </article>`
        )
        .join("");
    }

    // Presence
    const initials = (S.name.first[0] + S.name.last[0]).toUpperCase();
    $(".presence__img").innerHTML = S.photo ? `<img src="${esc(S.photo)}" alt="${esc(S.name.first + " " + S.name.last)}" loading="lazy">` : esc(initials);
    $(".presence__handle").textContent = S.handle;
    $(".presence__cards").innerHTML = S.profiles
      .map(
        (p) => `
      <a class="pcard card" href="${esc(p.href)}" ${p.href.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'}>
        ${ICONS[p.icon] || ""}<strong>${esc(p.name)}</strong><small>${esc(p.action)}</small>
      </a>`
      )
      .join("");

    // Contact purposes
    const sel = $("#contactForm select");
    S.contactPurposes.forEach((p) => sel.insertAdjacentHTML("beforeend", `<option>${esc(p)}</option>`));

    // Resume links
    $("#resumeDownload").href = S.resume;
    $("#resumeOpen").href = S.resume;

    // Nav (built from visible sections)
    const navItems = [
      ["home", "Home"], ["about", "About"], ["experience", "Experience"], ["projects", "Projects"],
      ["skills", "Skills"], ["certs", "Certs"], ["profiles", "Profiles"], ["contact", "Contact"],
    ].filter(([id]) => !$("#" + id).hidden);
    $(".nav__list").innerHTML = navItems.map(([id, label]) => `<li><a href="#${id}" data-id="${id}">${label}</a></li>`).join("");

    $("#year").textContent = new Date().getFullYear();

    // Footer
    $(".footer__nav").innerHTML = navItems.map(([id, label]) => `<li><a href="#${id}">${label}</a></li>`).join("");
    const social = [
      ["LinkedIn", S.links.linkedin, '<svg viewBox="0 0 24 24"><path d="M6.9 9H3.6v11h3.3V9ZM5.25 3.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.7c0-3-1.6-4.9-4.2-4.9-1.5 0-2.5.8-3 1.6V9H10v11h3.3v-5.7c0-1.5.6-2.6 2-2.6s2 1.1 2 2.6V20h3.1v-6.3Z" fill="currentColor"/></svg>'],
      ["GitHub", S.links.github, ICONS.gh],
      ["LeetCode", S.links.leetcode, '<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><path d="M13.48 1.02a1.37 1.37 0 0 0-.96.43L4.3 10.26a5.1 5.1 0 0 0-1.2 2 5.6 5.6 0 0 0 1.27 5.5l4.34 4.35c2.1 2.1 5.56 2.1 7.66 0l2.43-2.5a1.38 1.38 0 0 0-1.97-1.93l-2.48 2.5c-1.05 1.05-2.79 1.05-3.84 0l-4.33-4.38a2.84 2.84 0 0 1-.05-3.89L14.48 3.4a1.38 1.38 0 0 0-1-2.38Z"/><path d="M18.97 12.42H10.2a1.38 1.38 0 0 0 0 2.76h8.77a1.38 1.38 0 0 0 0-2.76Z"/></svg>'],
      ["Email", "mailto:" + S.email, '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'],
    ];
    $(".footer__social").innerHTML = social
      .map(([n, h, i]) => `<a href="${esc(h)}" aria-label="${n}" ${h.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'}>${i}</a>`)
      .join("");
  }

  /* ───────────── Loader + hero typing ───────────── */
  function runLoader(done) {
    const loader = $("#loader");
    const steps = $$(".loader__steps span");
    if (reduced || !hasGsap) {
      loader.remove();
      document.body.classList.remove("is-loading");
      done();
      return;
    }
    const tl = gsap.timeline({
      onComplete: () => {
        loader.remove();
        document.body.classList.remove("is-loading");
        done();
      },
    });
    tl.from(".loader__name", { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" })
      .from(".loader__sub", { opacity: 0, duration: 0.5 }, "-=0.25")
      .to(".loader__bar span", { scaleX: 1, duration: 1.6, ease: "power1.inOut" }, "-=0.1");
    steps.forEach((s, i) => tl.call(() => s.classList.add("on"), null, 0.9 + i * 0.36));
    tl.to(loader, { opacity: 0, duration: 0.5, ease: "power2.in" }, "+=0.15");
  }

  function introHero() {
    if (hasGsap && !reduced) {
      gsap.from([".hero__intro", ".hero__title", ".hero__tagline", ".hero__actions"], { y: 26, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" });
      gsap.from(".hero__float", { scale: 0, opacity: 0, duration: 0.7, stagger: 0.1, delay: 0.3, ease: "back.out(2)" });
    }
    typeLoop();
  }

  function typeLoop() {
    const el = $(".hero__typed");
    const words = S.hero.words;
    if (reduced) { el.textContent = words[0]; return; }
    let w = 0, i = 0, deleting = false;
    const tick = () => {
      const word = words[w];
      i += deleting ? -1 : 1;
      el.textContent = word.slice(0, i);
      let delay = deleting ? 55 : 110;
      if (!deleting && i === word.length) { deleting = true; delay = 1600; }
      else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
      setTimeout(tick, delay);
    };
    tick();
  }

  /* ───────────── Scroll: nav, progress, reveals ───────────── */
  function setupScroll() {
    const nav = $("#nav");
    const bar = $(".progress span");
    const links = $$(".nav__list a");
    const toTop = $(".totop");
    toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));
    const onScroll = () => {
      toTop.classList.toggle("is-visible", scrollY > innerHeight * 1.2);
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      nav.classList.toggle("is-visible", scrollY > innerHeight * 0.55);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Active section highlight
    const sections = links.map((a) => $("#" + a.dataset.id));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((a) => a.classList.toggle("is-active", a.dataset.id === en.target.id));
          const active = links.find((a) => a.dataset.id === en.target.id);
          if (active && nav.classList.contains("is-visible")) {
            const list = $(".nav__list");
            list.scrollTo({ left: active.offsetLeft - list.clientWidth / 2 + active.clientWidth / 2, behavior: "smooth" });
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => s && io.observe(s));

    if (!hasGsap || reduced) {
      $(".timeline__line span").style.transform = "scaleY(1)";
      $(".timeline__head").style.setProperty("--p", 1);
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    // Entrance tween that pauses CSS transitions (they fight GSAP over transform) and cleans up after.
    const enter = (targets, vars) =>
      gsap.from(targets, {
        ...vars,
        onStart() { this.targets().forEach((t) => (t.style.transition = "none")); },
        onComplete() { gsap.set(this.targets(), { clearProps: "transform,opacity,transition" }); },
      });

    $$(".title").forEach((t) =>
      enter(t, { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: t, start: "top 88%" } })
    );
    $$(".reveal").forEach((el) =>
      enter(el, { y: 50, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } })
    );
    $$(".reveal-tl").forEach((el, i) => {
      const fromX = innerWidth > 760 ? (i % 2 === 0 ? -60 : 60) : 30;
      enter($(".tl__card", el), { x: fromX, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 82%" } });
      gsap.from($(".tl__date", el), { opacity: 0, y: 10, duration: 0.6, delay: 0.2, scrollTrigger: { trigger: el, start: "top 82%" } });
      gsap.from($(".tl__dot", el), { scale: 0, duration: 0.5, ease: "back.out(3)", scrollTrigger: { trigger: el, start: "top 82%" } });
    });
    gsap.to(".timeline__line span", {
      scaleY: 1, ease: "none",
      scrollTrigger: {
        trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: 0.6,
        onUpdate: (st) => $(".timeline__head").style.setProperty("--p", st.progress),
      },
    });
    enter(".skill", { y: 24, opacity: 0, duration: 0.5, stagger: 0.025, ease: "power2.out", scrollTrigger: { trigger: ".skills__grid", start: "top 88%" } });
    enter(".pcard", { y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".presence__cards", start: "top 90%" } });
    gsap.from(".presence__avatar", { scale: 0.6, opacity: 0, duration: 0.8, ease: "back.out(1.6)", scrollTrigger: { trigger: ".presence", start: "top 85%" } });
  }

  /* ───────────── Skills filter ───────────── */
  function setupSkills() {
    const tabs = $$(".skills__tabs button");
    const tiles = $$(".skill");
    tabs.forEach((tab) =>
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.setAttribute("aria-selected", t === tab));
        const cat = tab.dataset.cat;
        tiles.forEach((tile) => tile.classList.toggle("is-hidden", cat !== "all" && tile.dataset.cat !== cat));
        if (hasGsap && !reduced) gsap.fromTo(tiles.filter((t) => !t.classList.contains("is-hidden")), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, stagger: 0.03, ease: "power2.out", clearProps: "transform,opacity" });
      })
    );
  }

  /* ───────────── Custom cursor ───────────── */
  function setupCursor() {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || reduced) return;
    document.body.classList.add("has-cursor");
    const ring = $(".cursor"), dot = $(".cursor-dot");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; dot.style.transform = `translate(${x - 2.5}px, ${y - 2.5}px)`; }, { passive: true });
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      ring.style.left = rx + "px"; ring.style.top = ry + "px";
      requestAnimationFrame(loop);
    };
    dot.style.left = dot.style.top = "0px";
    dot.style.transform = "translate(-50%,-50%)";
    loop();
    document.addEventListener("pointerover", (e) => ring.classList.toggle("is-hover", !!e.target.closest("a, button, select, input, textarea, .skill, .proj")));
  }

  /* ───────────── 3D tilt with edge light (About card) ───────────── */
  function setupTilt() {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || reduced) return;
    $$(".tilt").forEach((card) => {
      let raf = 0;
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          card.style.setProperty("--mx", px * 100 + "%");
          card.style.setProperty("--my", py * 100 + "%");
          card.style.transform = `perspective(1100px) rotateX(${(0.5 - py) * 9}deg) rotateY(${(px - 0.5) * 11}deg) scale(1.015)`;
        });
      });
      card.addEventListener("pointerenter", () => card.classList.add("is-tilting"));
      card.addEventListener("pointerleave", () => {
        cancelAnimationFrame(raf);
        card.classList.remove("is-tilting");
        card.style.transform = "";
      });
    });
  }

  /* ───────────── Resume modal ───────────── */
  function setupModal() {
    const modal = $("#resumeModal");
    const frame = $("iframe", modal);
    let lastFocus = null;
    const imgBox = $(".modal__img", modal);
    let mode = null;
    const showImage = () => { mode = "img"; frame.hidden = true; $("img", imgBox).src = S.resumeImage; imgBox.hidden = false; };
    const showPdf = () => { mode = "pdf"; imgBox.hidden = true; frame.src = S.resume + "#view=FitH"; frame.hidden = false; };
    const choose = async () => {
      // Phones can't render PDFs inside a page, so they get the image.
      if (matchMedia("(max-width: 760px), (pointer: coarse)").matches) return showImage();
      try {
        const r = await fetch(S.resume, { method: "HEAD", cache: "no-store" });
        const type = r.headers.get("content-type") || "";
        if (r.ok && type.includes("pdf")) return showPdf();
      } catch (_) { /* fall through */ }
      showImage();
    };
    const open = () => {
      lastFocus = document.activeElement;
      if (!mode) choose();
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      $(".modal__close", modal).focus();
      if (hasGsap && !reduced) gsap.from(".modal__box", { y: 30, scale: 0.96, opacity: 0, duration: 0.4, ease: "power3.out" });
    };
    const close = () => {
      modal.hidden = true;
      document.body.style.overflow = "";
      lastFocus && lastFocus.focus();
    };
    $$("[data-open-resume]").forEach((b) => b.addEventListener("click", open));
    $$("[data-close]", modal).forEach((b) => b.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const f = $$("button, a[href], iframe", modal);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ───────────── Contact form ───────────── */
  function setupContact() {
    const form = $("#contactForm");
    const status = $(".form-status", form);
    const btn = $(".send", form);
    const setStatus = (msg, cls) => { status.className = "form-status " + (cls || ""); status.innerHTML = msg; };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      let ok = true;
      $$(".field", form).forEach((f) => {
        const input = $("input, select, textarea", f);
        const bad = !input.checkValidity() || !String(input.value).trim();
        f.classList.toggle("is-invalid", bad);
        if (bad) ok = false;
      });
      if (!ok) return setStatus("Please fill in every field with a valid email.", "err");

      btn.disabled = true;
      $("span", btn).textContent = "Sending...";
      setStatus("");
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || "Request failed");
        form.reset();
        setStatus("Thanks! Your message is on its way. I'll reply soon.", "ok");
      } catch (err) {
        const mail = `mailto:${S.email}?subject=${encodeURIComponent((data.purpose || "Hello") + " from " + (data.name || ""))}&body=${encodeURIComponent(data.message || "")}`;
        setStatus(`Couldn't send right now. Please <a href="${mail}">email me directly</a>.`, "err");
      } finally {
        btn.disabled = false;
        $("span", btn).textContent = "Send Message";
      }
    });
    $$(".field input, .field select, .field textarea", form).forEach((i) => i.addEventListener("input", () => i.closest(".field").classList.remove("is-invalid")));
  }

  /* ───────────── Start ───────────── */
  render();
  setupSkills();
  setupModal();
  setupContact();
  setupCursor();
  setupTilt();
  runLoader(() => {
    introHero();
    setupScroll();
    if (hasGsap) ScrollTrigger.refresh();
  });
})();
