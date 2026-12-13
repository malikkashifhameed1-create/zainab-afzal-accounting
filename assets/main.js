/* Zainab Afzal website v4 — plain JS: overlay menu, reveal, counters, form. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* Full-screen mobile menu */
  var burger = document.querySelector(".burger"),
      menu = document.getElementById("mobile-menu"),
      closeBtn = menu ? menu.querySelector(".menu-close") : null;
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
    if (burger) burger.setAttribute("aria-expanded", String(open));
  }
  if (burger && menu) {
    burger.addEventListener("click", function () { setMenu(true); });
    if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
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

  /* Animated counters */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count")),
        decimals = parseInt(el.getAttribute("data-decimals") || "0", 10),
        suffix = el.getAttribute("data-suffix") || "",
        start = null, dur = 1300;
    if (isNaN(target)) return;
    if (reduced) { el.textContent = target.toFixed(decimals) + suffix; return; }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1),
          eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var revealEls = document.querySelectorAll(".reveal"),
      counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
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
