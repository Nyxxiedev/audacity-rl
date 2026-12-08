/* AUDACITY — V1 interactions */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- sticky header ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");

  function setNav(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  toggle.addEventListener("click", function () {
    setNav(!nav.classList.contains("is-open"));
  });

  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setNav(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setNav(false);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 920) setNav(false);
  });

  /* ---------- seamless ticker ---------- */
  var track = document.querySelector(".ticker__track");
  if (track) track.innerHTML += track.innerHTML;

  /* ---------- cursor glow ---------- */
  if (!prefersReduced && window.matchMedia("(pointer: fine)").matches) {
    var glow = document.querySelector(".cursor-glow");
    var rx = 0, ry = 0, tx = window.innerWidth / 2, ty = window.innerHeight / 2;

    window.addEventListener("pointermove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      document.body.classList.add("has-pointer");
    });

    (function loop() {
      rx += (tx - rx) * 0.09;
      ry += (ty - ry) * 0.09;
      glow.style.setProperty("--mx", rx + "px");
      glow.style.setProperty("--my", ry + "px");
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- scroll reveal ---------- */
  var revealTargets = document.querySelectorAll(
    ".section__head, .about__grid, .principle, .player, .stat, .media-card, .join__discord, .join__apply"
  );

  if (!prefersReduced && "IntersectionObserver" in window) {
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
    });

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var siblings = Array.prototype.slice.call(el.parentElement.children);
          var i = siblings.indexOf(el);
          el.style.transitionDelay = Math.min(i, 5) * 70 + "ms";
          el.classList.add("is-in");
          io.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    revealTargets.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- application form ---------- */
  var form = document.getElementById("applyForm");
  var toast = document.getElementById("toast");
  var toastTimer;

  function showToast() {
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 5000);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      var firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    showToast();
    form.reset();
  });

  /* ---------- footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
