/* Zainab Afzal website — plain JS: nav, form, reveal-on-scroll, counters,
   hero parallax, sticky-header shadow. No libraries. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* Mobile nav */
  var toggle = document.querySelector(".nav-toggle"),
      nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Contact form -> WhatsApp / email prefill (nothing stored on site) */
  var form = document.getElementById("contact-form");
  function formMsg() {
    var d = new FormData(form);
    return "Assalam-o-Alaikum Zainab, I would like to book a consultation.%0A%0AName: " +
      encodeURIComponent(d.get("name") || "") + "%0AEmail: " +
      encodeURIComponent(d.get("email") || "") + "%0APhone: " +
      encodeURIComponent(d.get("phone") || "") + "%0AService: " +
      encodeURIComponent(d.get("service") || "") + "%0A%0A" +
      encodeURIComponent(d.get("message") || "");
  }
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      window.open("https://wa.me/923115809642?text=" + formMsg(), "_blank");
    });
    var em = document.getElementById("email-send");
    if (em) em.addEventListener("click", function () {
      window.location.href = "mailto:ZainabAfzal5@outlook.com" +
        "?subject=Consultation%20request&body=" + formMsg();
    });
  }

  /* Sticky header shadow + subtle hero parallax (rAF-throttled) */
  var header = document.querySelector(".site-header"),
      heroBg = document.querySelector(".hero-bg"),
      ticking = false;
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
    if (heroBg && !reduced && window.scrollY < window.innerHeight) {
      heroBg.style.transform =
        "scale(1.08) translateY(" + (window.scrollY * 0.16) + "px)";
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* Animated counters (data-count, optional data-decimals / data-suffix) */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count")),
        decimals = parseInt(el.getAttribute("data-decimals") || "0", 10),
        suffix = el.getAttribute("data-suffix") || "",
        start = null, dur = 1300;
    if (reduced || isNaN(target)) {
      el.textContent = target.toFixed(decimals) + suffix; return;
    }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1),
          eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* Reveal-on-scroll + counters via IntersectionObserver */
  var revealEls = document.querySelectorAll(".reveal"),
      counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });

    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
    counters.forEach(animateCount);
  }
})();
