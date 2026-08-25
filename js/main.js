/**
 * ARCTIC — interactions générales
 * (header, navigation mobile, reveal au scroll, FAQ, comparateur avant/après)
 */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     Injection des données de contact depuis la config
     --------------------------------------------------------- */
  function applyConfig() {
    if (typeof ARCTIC_CONFIG === "undefined") return;
    const c = ARCTIC_CONFIG;
    document.querySelectorAll('a[href^="tel:"]').forEach((el) => {
      el.setAttribute("href", "tel:" + c.contact.phone.replace(/\s+/g, ""));
      if (el.textContent.match(/^\d{2}( \d{2}){4}$/) || el.closest(".contact-row")) {
        el.textContent = c.contact.phoneDisplay;
      }
    });
    document.querySelectorAll('a[href^="mailto:"]').forEach((el) => {
      el.setAttribute("href", "mailto:" + c.contact.email);
      if (el.closest(".contact-row")) el.textContent = c.contact.email;
    });
  }

  /* ---------------------------------------------------------
     Header : fond au scroll
     --------------------------------------------------------- */
  const header = document.getElementById("site-header");
  function onScrollHeader() {
    if (window.scrollY > 12) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------------------------------------------------------
     Navigation mobile
     --------------------------------------------------------- */
  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  });
  mainNav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    })
  );

  /* ---------------------------------------------------------
     Reveal au scroll
     --------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------------------------------------------------------
     FAQ accordion
     --------------------------------------------------------- */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-q");
    const answer = item.querySelector(".faq-a");
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove("is-open");
          openItem.querySelector(".faq-q").setAttribute("aria-expanded", "false");
          openItem.querySelector(".faq-a").style.maxHeight = null;
        }
      });
      item.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
      answer.style.maxHeight = !isOpen ? answer.scrollHeight + "px" : null;
    });
  });

  /* ---------------------------------------------------------
     Comparateur avant / après
     --------------------------------------------------------- */
  const compare = document.getElementById("compare");
  const handle = document.getElementById("compare-handle");
  const afterLayer = compare ? compare.querySelector(".compare-after") : null;

  function setComparePosition(percent) {
    const p = Math.min(100, Math.max(0, percent));
    afterLayer.style.clipPath = `inset(0 0 0 ${p}%)`;
    handle.style.left = p + "%";
    compare.setAttribute("aria-valuenow", String(Math.round(p)));
  }

  if (compare) {
    let dragging = false;

    function positionFromEvent(clientX) {
      const rect = compare.getBoundingClientRect();
      const percent = ((clientX - rect.left) / rect.width) * 100;
      setComparePosition(percent);
    }

    handle.addEventListener("pointerdown", (e) => {
      dragging = true;
      handle.setPointerCapture(e.pointerId);
    });
    window.addEventListener("pointermove", (e) => {
      if (dragging) positionFromEvent(e.clientX);
    });
    window.addEventListener("pointerup", () => (dragging = false));
    compare.addEventListener("pointerdown", (e) => positionFromEvent(e.clientX));

    compare.addEventListener("keydown", (e) => {
      const current = parseFloat(compare.getAttribute("aria-valuenow")) || 50;
      if (e.key === "ArrowLeft") setComparePosition(current - 5);
      if (e.key === "ArrowRight") setComparePosition(current + 5);
    });
  }

  /* ---------------------------------------------------------
     Toast utilitaire (exposé globalement pour quote-form.js)
     --------------------------------------------------------- */
  window.arcticToast = function (message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(window.__arcticToastTimer);
    window.__arcticToastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
  };

  applyConfig();
})();
