/* Smila – felles interaktivitet for alle sider */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  /* ---------- Sideovergang (gardin) ---------- */

  if (!prefersReducedMotion && !window.__SPA_PREVIEW__) {
    const curtain = document.createElement("div");
    curtain.className = "pt-curtain";
    document.body.appendChild(curtain);

    if (sessionStorage.getItem("pt")) {
      sessionStorage.removeItem("pt");
      curtain.classList.add("reveal");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => curtain.classList.add("lift"));
      });
      setTimeout(() => curtain.classList.remove("reveal", "lift"), 900);
    }

    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      sessionStorage.setItem("pt", "1");
      curtain.classList.add("cover");
      setTimeout(() => {
        window.location.href = href;
      }, 460);
    });
  }

  /* ---------- Inngangsanimasjon på hero ---------- */

  document.querySelectorAll(".intro").forEach((el) => {
    Array.from(el.children).forEach((c, i) => c.style.setProperty("--i", i));
  });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => document.body.classList.add("is-loaded"));
  });

  /* ---------- Mobilmeny + skygge på header ---------- */

  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    siteNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (header) {
    const onHeaderScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    onHeaderScroll();
    window.addEventListener("scroll", onHeaderScroll, { passive: true });
  }

  /* ---------- Egendefinert markør ---------- */

  if (!prefersReducedMotion && finePointer) {
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    document.body.appendChild(dot);

    let tx = 0, ty = 0, x = 0, y = 0, seen = false;

    window.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) {
        seen = true;
        x = tx;
        y = ty;
        dot.classList.add("is-visible");
      }
      const hot = e.target.closest && e.target.closest("a, button, summary, input, select, textarea, .dh-room, .room-chip");
      dot.classList.toggle("is-grown", Boolean(hot));
    });

    const follow = () => {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      dot.style.left = x + "px";
      dot.style.top = y + "px";
      requestAnimationFrame(follow);
    };
    follow();
  }

  /* ---------- Magnetiske knapper ---------- */

  if (!prefersReducedMotion && finePointer) {
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const mx = e.clientX - r.left - r.width / 2;
        const my = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + (mx * 0.14).toFixed(1) + "px, " + (my * 0.28).toFixed(1) + "px)";
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ---------- Ord-for-ord-avsløring av overskrifter ---------- */

  const splitWords = (el) => {
    let count = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(" "));
              return;
            }
            const outer = document.createElement("span");
            outer.className = "aw";
            const inner = document.createElement("span");
            inner.className = "awi";
            inner.textContent = part;
            inner.style.setProperty("--d", (count * 45) + "ms");
            outer.appendChild(inner);
            frag.appendChild(outer);
            count++;
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== "BR") {
          walk(child);
        }
      });
    };
    walk(el);
    el.classList.add("anim-text");
  };

  const animHeadings = [];
  if (!prefersReducedMotion) {
    document.querySelectorAll("main h2").forEach((h2) => {
      splitWords(h2);
      animHeadings.push(h2);
    });
  }

  /* ---------- Scroll-avsløring (enkeltelementer, grupper og overskrifter) ---------- */

  const revealEls = document.querySelectorAll(".reveal, [data-stagger]");

  document.querySelectorAll("[data-stagger]").forEach((group) => {
    Array.from(group.children).forEach((c, i) => c.style.setProperty("--i", i));
  });

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(entry.target.classList.contains("anim-text") ? "in" : "is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
    animHeadings.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    animHeadings.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Tellere i statistikkbandet ---------- */

  const counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    const runCounter = (el) => {
      const target = parseInt(el.dataset.count, 10);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      if (prefersReducedMotion) {
        el.textContent = prefix + target + suffix;
        return;
      }
      const duration = 1300;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = prefix + Math.round(target * eased) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            cio.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((el) => cio.observe(el));
  }

  /* ---------- Dukkehuset: scroll-reise og statisk fallback ---------- */

  const ROOMS = {
    resepsjon: {
      title: "Resepsjonen",
      text:
        "Telefonen ringer, chatten plinger og innboksen fylles opp. Smila tar unna strømmen av henvendelser så teamet ditt kan møte pasientene som faktisk står i døren.",
      points: [
        "Svarer på telefon, chat og e-post – hele døgnet",
        "Booker, flytter og bekrefter timer rett i kalenderen",
        "Fanger opp henvendelser dere ellers ville mistet",
      ],
    },
    venterom: {
      title: "Venterommet",
      text:
        "Trygge pasienter er fornøyde pasienter. Smila svarer på det de lurer på før timen – priser, forsikring, forberedelser – så ventetiden føles kortere.",
      points: [
        "Svarer på pris- og forsikringsspørsmål med en gang",
        "Sender påminnelser og forberedelser før timen",
        "Følger opp avbestillinger og fyller ledige luker",
      ],
    },
    behandling: {
      title: "Behandlingsrommet",
      text:
        "Mens tannlegen jobber, jobber Smila i bakgrunnen: journalnotater, prosedyrer og retningslinjer er aldri mer enn ett spørsmål unna.",
      points: [
        "Raske oppslag i prosedyrer og retningslinjer",
        "Forslag til journaltekst som tannlegen godkjenner",
        "Henter frem pasienthistorikk på sekunder",
      ],
    },
    kirurgi: {
      title: "Kirurgirommet",
      text:
        "Når presisjon teller som mest, gir Smila raske og etterprøvbare svar om dosering, legemidler og protokoller – alltid med fagpersonen ved roret.",
      points: [
        "Oppslag i dosering og legemiddelinteraksjoner",
        "Sjekklister for protokoller før og etter inngrep",
        "Alle svar med kildehenvisning – klinikeren bestemmer",
      ],
    },
  };

  const journey = document.querySelector(".journey");
  const scene = document.getElementById("dh-scene");
  const dollhouse = document.querySelector(".dollhouse-svg");
  const roomPanel = document.getElementById("room-panel-content");
  const roomChips = document.querySelectorAll(".room-chip");

  if (journey && scene && dollhouse) {
    const head = document.getElementById("journey-head");
    const cards = journey.querySelectorAll(".jroom");
    const dots = journey.querySelectorAll(".journey-progress i");
    const roomGroups = dollhouse.querySelectorAll(".dh-room");
    const viewportEl = journey.querySelector(".dh-viewport");

    // Rekkefølgen på "kamera"-stoppene: oversikt, så rom for rom
    const ORDER = [null, "resepsjon", "venterom", "behandling", "kirurgi"];
    const KEYS = [
      { s: 1, x: 0, y: 0 },
      { s: 2.05, x: 19.2, y: -24.2 },
      { s: 2.05, x: -19.2, y: -24.2 },
      { s: 2.05, x: 19.2, y: 4.2 },
      { s: 2.05, x: -19.2, y: 4.2 },
    ];
    const S_MAX = 2.05;

    const mq = window.matchMedia("(max-width: 960px)");
    const isStatic = () => mq.matches || prefersReducedMotion;

    /* Fallback-panelet (statisk modus) */

    const renderRoom = (key) => {
      const room = ROOMS[key];
      if (!room || !roomPanel) return;

      const swap = () => {
        roomPanel.innerHTML =
          "<h3>" + room.title + "</h3>" +
          '<p class="room-text">' + room.text + "</p>" +
          "<ul>" + room.points.map((p) => "<li>" + p + "</li>").join("") + "</ul>";
        roomPanel.classList.remove("is-swapping");
      };

      if (prefersReducedMotion) {
        swap();
      } else {
        roomPanel.classList.add("is-swapping");
        setTimeout(swap, 180);
      }
    };

    const setActive = (key) => {
      dollhouse.classList.add("has-active");
      roomGroups.forEach((g) => g.classList.toggle("active", g.dataset.room === key));
      roomChips.forEach((c) => {
        const on = c.dataset.room === key;
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      renderRoom(key);
    };

    roomChips.forEach((c) => c.addEventListener("click", () => setActive(c.dataset.room)));

    /* Scroll-drevet kamera med dempet etterfølging */

    const smooth = (t) => {
      t = Math.max(0, Math.min(1, t));
      return t * t * (3 - 2 * t);
    };

    const cur = { s: 1, x: 0, y: 0 };
    const target = { s: 1, x: 0, y: 0 };
    let rafActive = false;

    const renderCamera = () => {
      const ds = target.s - cur.s;
      const dx = target.x - cur.x;
      const dy = target.y - cur.y;
      if (Math.abs(ds) < 0.001 && Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        cur.s = target.s;
        cur.x = target.x;
        cur.y = target.y;
        rafActive = false;
      } else {
        cur.s += ds * 0.16;
        cur.x += dx * 0.16;
        cur.y += dy * 0.16;
        requestAnimationFrame(renderCamera);
      }
      scene.style.transform = "scale(" + cur.s.toFixed(4) + ") translate(" + cur.x.toFixed(3) + "%, " + cur.y.toFixed(3) + "%)";
    };

    const kickCamera = () => {
      if (!rafActive) {
        rafActive = true;
        requestAnimationFrame(renderCamera);
      }
    };

    const applyState = (state) => {
      cards.forEach((c) => c.classList.toggle("active", Number(c.dataset.state) === state));
      dots.forEach((d, idx) => d.classList.toggle("active", idx === state));
      const key = ORDER[state];
      dollhouse.classList.toggle("has-active", Boolean(key));
      roomGroups.forEach((g) => g.classList.toggle("active", g.dataset.room === key));
    };

    const onScroll = () => {
      if (isStatic()) return;
      const total = journey.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const p = Math.max(0, Math.min(1, -journey.getBoundingClientRect().top / total));
      const f = p * 4;
      const i = Math.min(Math.floor(f), 3);
      const t = smooth((f - i - 0.32) / 0.36);
      const a = KEYS[i];
      const b = KEYS[i + 1];
      const s = a.s + (b.s - a.s) * t;

      // Ekstra forskyvning så det aktive rommet midtstilles i selve
      // viewporten (litt mot venstre, siden teksten ligger til høyre)
      const vpr = viewportEl.getBoundingClientRect();
      const sw = scene.offsetWidth || 1;
      const sh = scene.offsetHeight || 1;
      const zf = Math.max(0, (s - 1) / (S_MAX - 1));
      const ex = (((window.innerWidth * 0.4 - (vpr.left + vpr.width / 2)) / sw) * 100 / s) * zf;
      const ey = (((window.innerHeight * 0.52 - (vpr.top + vpr.height / 2)) / sh) * 100 / s) * zf;

      target.s = s;
      target.x = a.x + (b.x - a.x) * t + ex;
      target.y = a.y + (b.y - a.y) * t + ey;
      kickCamera();

      const fade = Math.max(0, Math.min(1, (f - 0.12) / 0.45));
      head.style.opacity = String(1 - fade);
      head.style.transform = "translateY(" + (-26 * fade).toFixed(1) + "px)";
      head.style.visibility = fade >= 1 ? "hidden" : "";

      applyState(Math.max(0, Math.min(4, Math.round(f))));
    };

    const jumpTo = (key) => {
      const idx = ORDER.indexOf(key);
      if (idx < 1) return;
      const total = journey.offsetHeight - window.innerHeight;
      window.scrollTo({
        top: journey.offsetTop + (idx / 4) * total,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    };

    roomGroups.forEach((g) => {
      const activate = () => (isStatic() ? setActive(g.dataset.room) : jumpTo(g.dataset.room));
      g.addEventListener("click", activate);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });

    const applyMode = () => {
      if (isStatic()) {
        journey.classList.add("journey-static");
        scene.style.transform = "";
        head.style.opacity = "";
        head.style.transform = "";
        head.style.visibility = "";
        setActive("resepsjon");
      } else {
        journey.classList.remove("journey-static");
        onScroll();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", applyMode);
    applyMode();
  }

  /* ---------- Chat-demo ---------- */

  const chatBody = document.getElementById("chat-body");

  if (chatBody) {
    const script = [
      { from: "patient", text: "Hei! Jeg har mistet en fylling – har dere ledig time i morgen? 😬" },
      { from: "smila", text: "Hei! Så leit å høre – det ordner vi. 😊 I morgen har vi ledig kl. 09.15 hos tannlege Berg eller kl. 14.40 hos tannlege Holm. Hva passer best?" },
      { from: "patient", text: "09.15 passer fint!" },
      { from: "smila", text: "Supert! Da er du booket inn i morgen kl. 09.15 hos tannlege Berg. Du får en bekreftelse på SMS med en gang. God bedring! 🦷" },
    ];

    const addMessage = (msg) => {
      const el = document.createElement("div");
      el.className = "chat-msg from-" + msg.from;
      el.textContent = msg.text;
      chatBody.appendChild(el);
      chatBody.scrollTop = chatBody.scrollHeight;
    };

    if (prefersReducedMotion) {
      script.forEach(addMessage);
    } else {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));

      const showTyping = () => {
        const el = document.createElement("div");
        el.className = "chat-msg from-smila chat-typing";
        el.innerHTML = "<i></i><i></i><i></i>";
        chatBody.appendChild(el);
        chatBody.scrollTop = chatBody.scrollHeight;
        return el;
      };

      const play = async () => {
        // Kjør samtalen i loop så demoen alltid er levende
        for (;;) {
          chatBody.innerHTML = "";
          await wait(600);
          for (const msg of script) {
            if (msg.from === "smila") {
              const typing = showTyping();
              await wait(1100);
              typing.remove();
            } else {
              await wait(800);
            }
            addMessage(msg);
            await wait(900);
          }
          await wait(5000);
        }
      };

      play();
    }
  }

  /* ---------- FAQ: myk åpning/lukking + lukk andre i samme gruppe ---------- */

  document.querySelectorAll(".faq-group").forEach((group) => {
    const items = group.querySelectorAll(".faq-item");

    const closeItem = (item) => {
      const body = item.querySelector(".faq-body");
      if (!item.open || !body) return;
      if (prefersReducedMotion) {
        item.open = false;
        return;
      }
      body.style.overflow = "hidden";
      body.style.height = body.scrollHeight + "px";
      requestAnimationFrame(() => {
        body.style.height = "0px";
        body.style.opacity = "0";
      });
      body.addEventListener("transitionend", function done() {
        body.removeEventListener("transitionend", done);
        item.open = false;
        body.style.height = "";
        body.style.opacity = "";
        body.style.overflow = "";
      });
    };

    const openItem = (item) => {
      const body = item.querySelector(".faq-body");
      item.open = true;
      if (prefersReducedMotion || !body) return;
      body.style.overflow = "hidden";
      body.style.height = "0px";
      body.style.opacity = "0";
      requestAnimationFrame(() => {
        body.style.height = body.scrollHeight + "px";
        body.style.opacity = "1";
      });
      body.addEventListener("transitionend", function done() {
        body.removeEventListener("transitionend", done);
        body.style.height = "";
        body.style.overflow = "";
      });
    };

    items.forEach((item) => {
      const summary = item.querySelector("summary");
      if (!summary) return;
      summary.addEventListener("click", (e) => {
        e.preventDefault();
        if (item.open) {
          closeItem(item);
        } else {
          items.forEach((other) => {
            if (other !== item) closeItem(other);
          });
          openItem(item);
        }
      });
    });
  });

  /* ---------- Prisveksler (planer) ---------- */

  const billingToggle = document.getElementById("billing-toggle");

  if (billingToggle) {
    const buttons = billingToggle.querySelectorAll("button");
    const prices = document.querySelectorAll("[data-monthly]");
    const notes = document.querySelectorAll("[data-billing-note]");

    const tweenPrice = (el, to) => {
      const from = parseInt(el.textContent.replace(/\D/g, ""), 10) || 0;
      if (prefersReducedMotion || !from) {
        el.textContent = to.toLocaleString("nb-NO");
        return;
      }
      const start = performance.now();
      const dur = 420;
      const tick = (now) => {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(from + (to - from) * eased).toLocaleString("nb-NO");
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const setBilling = (mode) => {
      buttons.forEach((b) => {
        const on = b.dataset.billing === mode;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      prices.forEach((el) => {
        tweenPrice(el, parseInt(mode === "annual" ? el.dataset.annual : el.dataset.monthly, 10));
      });
      notes.forEach((el) => {
        el.textContent = mode === "annual"
          ? "per måned, fakturert årlig"
          : "per måned, uten bindingstid";
      });
    };

    buttons.forEach((b) => b.addEventListener("click", () => setBilling(b.dataset.billing)));
    setBilling("monthly");
  }

  /* ---------- Kontaktskjema (demo) ---------- */

  const demoForm = document.getElementById("demo-form");
  const formSuccess = document.getElementById("form-success");

  if (demoForm && formSuccess) {
    demoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      demoForm.hidden = true;
      formSuccess.hidden = false;
      formSuccess.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
    });
  }

  /* ---------- Årstall i footer ---------- */

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
