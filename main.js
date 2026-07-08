(function () {
  /* ==========================================================================
     PIZZA LOS JARROS — main.js
     IIFE clásico. Sin imports, sin módulos. El HTML ya contiene todo el
     contenido: este archivo solo anima, enlaza y enriquece.
     ========================================================================== */
  "use strict";

  var DATA = window.__JARROS__ || {};
  var BRAND = DATA.brand || {};

  var $ = function (sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;

  function safe(fn, name) {
    try { fn(); } catch (e) { console.warn("[" + name + "]", e); }
  }

  /* ------------------------------------------------------------------
     SPLASH — red de seguridad doble (el CSS ya lo oculta a los 4.5s)
     ------------------------------------------------------------------ */
  function initSplash() {
    var splash = $("[data-splash]");
    if (!splash) return;
    var hide = function () { splash.classList.add("is-out"); };
    if (document.readyState === "complete") setTimeout(hide, 900);
    else window.addEventListener("load", function () { setTimeout(hide, 600); });
    setTimeout(hide, 4000); // seguridad extra en JS
  }

  /* ------------------------------------------------------------------
     DATOS DEL MANIFEST → DOM (teléfono, dirección, horario, enlaces)
     ------------------------------------------------------------------ */
  function bindBrandData() {
    var texts = {
      "phoneDisplay": BRAND.phoneDisplay,
      "address": BRAND.address,
      "hoursDisplay": BRAND.hoursDisplay,
      "hoursShortBadge": BRAND.hoursShort ? "ABIERTO · " + BRAND.hoursShort : null
    };
    $$("[data-bind]").forEach(function (el) {
      var key = el.getAttribute("data-bind");
      if (texts[key]) el.textContent = texts[key];
    });

    var waBase = BRAND.whatsapp ? "https://wa.me/" + BRAND.whatsapp : null;
    var waMsg = "Hola, quiero hacer un pedido a " + (BRAND.name || "Pizza Los Jarros") + " 🍕";
    var hrefs = {
      "tel": BRAND.phoneLink ? "tel:" + BRAND.phoneLink : null,
      "wa": waBase,
      "wa-pedido": waBase ? waBase + "?text=" + encodeURIComponent(waMsg) : null,
      "uberEats": BRAND.uberEats,
      "rappi": BRAND.rappi
    };
    $$("[data-bind-href]").forEach(function (el) {
      var key = el.getAttribute("data-bind-href");
      if (hrefs[key]) el.setAttribute("href", hrefs[key]);
    });
  }

  /* ------------------------------------------------------------------
     SELECTS DEL FORMULARIO ← manifest (menu + sizes)
     El HTML trae opciones hardcodeadas de respaldo; si el manifest
     existe, manda el manifest (así el cliente edita un solo archivo).
     ------------------------------------------------------------------ */
  function mountOrderOptions() {
    var dishSel = $("[data-order-dish]");
    if (dishSel && DATA.menu && DATA.menu.length) {
      dishSel.innerHTML = DATA.menu.map(function (m) {
        return "<option>" + String(m.name).replace(/</g, "&lt;") + "</option>";
      }).join("");
    }
    var sizeSel = $("[data-order-size]");
    if (sizeSel && DATA.sizes && DATA.sizes.length) {
      sizeSel.innerHTML = DATA.sizes.map(function (s, i) {
        var sel = s.name === "Grande" ? " selected" : "";
        return "<option" + sel + ">" + String(s.name).replace(/</g, "&lt;") + "</option>";
      }).join("") + "<option>No aplica</option>";
    }
  }

  /* ------------------------------------------------------------------
     NAV — fondo al hacer scroll + burger móvil
     ------------------------------------------------------------------ */
  function initNav() {
    var nav = $("[data-nav]");
    if (nav) {
      var onScroll = function () {
        nav.classList.toggle("is-scrolled", window.scrollY > 30);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    var burger = $("[data-burger]");
    var panel = $("[data-mobile-panel]");
    if (burger && panel) {
      burger.addEventListener("click", function () {
        var open = panel.classList.toggle("is-open");
        burger.classList.toggle("is-open", open);
        burger.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.style.overflow = open ? "hidden" : "";
      });
      $$("a", panel).forEach(function (a) {
        a.addEventListener("click", function () {
          panel.classList.remove("is-open");
          burger.classList.remove("is-open");
          burger.setAttribute("aria-expanded", "false");
          document.body.style.overflow = "";
        });
      });
    }
  }

  /* ------------------------------------------------------------------
     ANCLAS SUAVES con compensación del nav
     ------------------------------------------------------------------ */
  function initSmoothAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var top = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: top, behavior: reduced ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------------
     CURSOR PERSONALIZADO — anillo + label contextual
     ------------------------------------------------------------------ */
  function initCursor() {
    if (!fineHover) return;
    var root = $(".cursor");
    if (!root) return;
    var ring = $(".cursor-ring", root);
    var dot = $(".cursor-dot", root);
    var label = $(".cursor-label", root);

    var mx = -100, my = -100, rx = -100, ry = -100;
    var first = false;

    window.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      if (!first) {
        first = true;
        rx = mx; ry = my;
        root.classList.add("is-ready");
      }
    }, { passive: true });

    document.addEventListener("mouseover", function (e) {
      var t = e.target.closest ? e.target.closest("[data-cursor]") : null;
      if (t) {
        label.textContent = t.getAttribute("data-cursor");
        root.classList.add("has-label");
      }
    });
    document.addEventListener("mouseout", function (e) {
      var t = e.target.closest ? e.target.closest("[data-cursor]") : null;
      if (t && !(e.relatedTarget && t.contains(e.relatedTarget))) {
        root.classList.remove("has-label");
      }
    });

    (function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
      label.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
      requestAnimationFrame(loop);
    })();
  }

  /* ------------------------------------------------------------------
     REVEALS — IntersectionObserver threshold bajo + red de 6s
     ------------------------------------------------------------------ */
  function initReveals() {
    var targets = $$(".reveal");
    if (!targets.length) return;

    if (typeof IntersectionObserver === "undefined") {
      targets.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -2% 0px" });

    targets.forEach(function (el) { io.observe(el); });

    // Red de seguridad: a los 6s, todo lo que siga oculto se revela
    setTimeout(function () {
      $$(".reveal:not(.is-visible)").forEach(function (el) {
        el.classList.add("is-visible");
      });
    }, 6000);
  }

  /* ------------------------------------------------------------------
     INTRO DEL HERO — las dos líneas del titular suben en cascada
     (el CSS defensivo garantiza que el titular nunca queda invisible)
     ------------------------------------------------------------------ */
  function initHeroIntro() {
    if (!window.gsap) return;
    var lines = $$(".hero-title .line");
    if (!lines.length) return;
    gsap.from(lines, {
      yPercent: 55,
      opacity: 0,
      duration: 1.3,
      stagger: 0.14,
      delay: 0.9,
      ease: "expo.out",
      clearProps: "all"
    });
  }

  /* ------------------------------------------------------------------
     MENÚ — carrusel horizontal
     Desktop (≥960px): sección con pin + scrub vertical → avance horizontal.
     Móvil: swipe nativo con scroll-snap.
     En ambos: barra "01/10" + trazado del line-art al entrar cada tarjeta.
     ------------------------------------------------------------------ */
  function initMenuCarousel() {
    var section = $("[data-menu]");
    var viewport = $("[data-menu-viewport]");
    var track = $("[data-menu-track]");
    if (!section || !viewport || !track) return;

    var cards = $$(".menu-card", track);
    var curEl = $("[data-progress-cur]");
    var totEl = $("[data-progress-total]");
    var barEl = $("[data-progress-bar]");
    if (totEl) totEl.textContent = String(cards.length).padStart(2, "0");

    function setProgress(p) {
      p = Math.min(1, Math.max(0, p));
      var idx = Math.round(p * (cards.length - 1)) + 1;
      if (curEl) curEl.textContent = String(idx).padStart(2, "0");
      if (barEl) barEl.style.transform = "scaleX(" + Math.max(0.06, p) + ")";
    }
    setProgress(0);

    // Trazado del dibujo cuando la tarjeta entra en pantalla.
    // IntersectionObserver funciona igual con transform (desktop) y scroll (móvil).
    if (typeof IntersectionObserver !== "undefined") {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-drawn");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05 });
      cards.forEach(function (c) { io.observe(c); });
    } else {
      cards.forEach(function (c) { c.classList.add("is-drawn"); });
    }

    // Red de seguridad: si por lo que sea el observer no dispara,
    // en cuanto la sección lleva 6s a la vista se dibuja todo.
    var drawnSafety = function () {
      var r = section.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        setTimeout(function () {
          cards.forEach(function (c) { c.classList.add("is-drawn"); });
        }, 6000);
        window.removeEventListener("scroll", drawnSafety);
      }
    };
    window.addEventListener("scroll", drawnSafety, { passive: true });

    // Móvil / sin GSAP: scroll horizontal nativo
    viewport.addEventListener("scroll", function () {
      var max = viewport.scrollWidth - viewport.clientWidth;
      if (max > 0) setProgress(viewport.scrollLeft / max);
    }, { passive: true });

    // Desktop: pin + scrub
    if (window.gsap && window.ScrollTrigger && typeof gsap.matchMedia === "function") {
      var mm = gsap.matchMedia();
      mm.add("(min-width: 960px)", function () {
        var getDistance = function () {
          return Math.max(0, track.scrollWidth - viewport.clientWidth);
        };
        var tween = gsap.to(track, {
          x: function () { return -getDistance(); },
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: function () { return "+=" + Math.max(600, getDistance()); },
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: function (self) { setProgress(self.progress); }
          }
        });
        return function () {
          if (tween.scrollTrigger) tween.scrollTrigger.kill();
          tween.kill();
          gsap.set(track, { clearProps: "x" });
        };
      });
    }
  }

  /* ------------------------------------------------------------------
     TILT suave de la tarjeta de domicilio
     ------------------------------------------------------------------ */
  function initTilt() {
    if (!fineHover) return;
    $$("[data-tilt]").forEach(function (card) {
      var raf = null;
      card.addEventListener("pointermove", function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = null;
          var r = card.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5;
          var py = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform =
            "perspective(1100px) rotateX(" + (-py * 3.5) + "deg) rotateY(" + (px * 4.5) + "deg)";
        });
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
      });
    });
  }

  /* ------------------------------------------------------------------
     FORMULARIO DE PEDIDO → WhatsApp formateado
     ------------------------------------------------------------------ */
  function initOrderForm() {
    var form = $("[data-order-form]");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (typeof form.reportValidity === "function" && !form.reportValidity()) return;

      var v = function (name) {
        var el = form.elements[name];
        return el && el.value ? String(el.value).trim() : "";
      };
      var lines = [
        "🍕 *Pedido — " + (BRAND.name || "Pizza Los Jarros") + "*",
        "",
        "*Nombre:* " + v("nombre"),
        "*Teléfono:* " + v("telefono"),
        "*Pedido:* " + v("plato") + (v("tamano") && v("tamano") !== "No aplica" ? " · " + v("tamano") : "")
      ];
      if (v("nota")) lines.push("*Nota:* " + v("nota"));
      lines.push("", "¿Me confirman total y tiempo? ¡Gracias!");

      var wa = BRAND.whatsapp || "523336807266";
      var url = "https://wa.me/" + wa + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }

  /* ------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------ */
  function boot() {
    safe(bindBrandData, "bindBrandData");
    safe(mountOrderOptions, "mountOrderOptions");
    safe(initSplash, "initSplash");
    safe(initNav, "initNav");
    safe(initSmoothAnchors, "initSmoothAnchors");
    safe(initCursor, "initCursor");
    safe(initReveals, "initReveals");
    safe(initTilt, "initTilt");
    safe(initOrderForm, "initOrderForm");

    if (window.gsap && window.ScrollTrigger) {
      try { gsap.registerPlugin(ScrollTrigger); } catch (_) {}
    }
    safe(initHeroIntro, "initHeroIntro");
    safe(initMenuCarousel, "initMenuCarousel");

    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
