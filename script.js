// ===========================================================
// ATOM CAR STUDIO — interactions
// ===========================================================

(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile nav ---------- */
  function initNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) {
        nav.style.display = "flex";
        nav.style.flexDirection = "column";
        nav.style.position = "absolute";
        nav.style.top = "100%";
        nav.style.left = "0";
        nav.style.right = "0";
        nav.style.background = "rgba(0,0,0,0.97)";
        nav.style.padding = "20px var(--pad)";
        nav.style.borderBottom = "1px solid rgba(255,255,255,0.14)";
        nav.style.gap = "16px";
      } else {
        nav.style.display = "";
      }
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        nav.style.display = "";
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Subtle scroll reveal ---------- */
  function initReveal() {
    if (reduceMotion) return;
    const targets = document.querySelectorAll(
      ".panel-card, .frame, .review-card"
    );
    targets.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
      el.style.transition = "opacity .5s cubic-bezier(.16,.84,.32,1), transform .5s cubic-bezier(.16,.84,.32,1)";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initReveal();
  });
})();
