/* =============================================================
   KS Estética Ni — main.js (IIFE, sin módulos)
   ============================================================= */
(function () {
  "use strict";

  var data = window.__BRAND__ || {};
  var WA = data.whatsapp || "50558899298";

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function safe(fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } }

  /* --- Nav: fondo al hacer scroll --- */
  function initNav() {
    var nav = $("#nav");
    if (!nav) return;
    var onScroll = function () {
      if (window.scrollY > 40) nav.classList.add("is-scrolled");
      else nav.classList.remove("is-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* --- Menú móvil --- */
  function initMobileMenu() {
    var toggle = $("#navToggle");
    var menu = $("#mobileMenu");
    if (!toggle || !menu) return;
    var close = function () {
      menu.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", close); });
    window.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* --- Smooth scroll para anclas (con offset de nav) --- */
  function initSmoothScroll() {
    var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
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

  /* --- Reveal al hacer scroll --- */
  function initReveals() {
    var items = $$(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.04, rootMargin: "0px 0px -4% 0px" });
    items.forEach(function (el) { io.observe(el); });
    // Red de seguridad: revela lo que quede oculto a los 6s
    setTimeout(function () {
      $$(".reveal:not(.is-visible)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
      });
    }, 6000);
  }

  /* --- Formulario -> WhatsApp --- */
  function initForm() {
    var form = $("#leadForm");
    if (!form) return;
    var status = $("#formStatus");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var nombre = (form.nombre.value || "").trim();
      var telefono = (form.telefono.value || "").trim();
      var email = (form.email.value || "").trim();
      var servicio = form.servicio.value || "";
      var mensaje = (form.mensaje.value || "").trim();

      var lines = [
        "Hola Keyling, quiero agendar una cita en KS Estética Ni.",
        "",
        "Nombre: " + nombre,
        "Teléfono: " + telefono
      ];
      if (email) lines.push("Email: " + email);
      lines.push("Servicio de interés: " + servicio);
      if (mensaje) lines.push("Mensaje: " + mensaje);

      var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");

      if (status) {
        status.textContent = "¡Listo! Abrimos WhatsApp con tu mensaje. Si no se abrió, escríbenos al +505 5889 9298.";
        status.className = "form-status ok show";
      }
      form.reset();
    });
  }

  /* --- Año del footer --- */
  function initYear() {
    var y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  function boot() {
    safe(initNav, "initNav");
    safe(initMobileMenu, "initMobileMenu");
    safe(initSmoothScroll, "initSmoothScroll");
    safe(initReveals, "initReveals");
    safe(initForm, "initForm");
    safe(initYear, "initYear");
    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
