/**
 * Noble Rock Fabrication and Construction - site scripts (v2.0)
 * Rewritten from the Arsha template script: unused code (Swiper, Waypoints,
 * skills bars, dropdowns, preloader) removed.
 */
(function () {
  "use strict";

  const $ = (sel, all = false) =>
    all ? [...document.querySelectorAll(sel)] : document.querySelector(sel);

  const header = $("#header");
  const navbar = $("#navbar");
  const toggle = $(".mobile-nav-toggle");
  const backToTop = $(".back-to-top");
  const navLinks = $("#navbar .scrollto", true);

  /* Scroll to a section, offset by the fixed header height */
  const scrollToId = (hash) => {
    const target = $(hash);
    if (!target) return;
    window.scrollTo({ top: target.offsetTop - header.offsetHeight, behavior: "smooth" });
  };

  /* Scroll-dependent UI: header style, back-to-top, active nav link */
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("header-scrolled", y > 100);
    if (backToTop) backToTop.classList.toggle("active", y > 100);
    navLinks.forEach((link) => {
      if (!link.hash) return;
      const section = $(link.hash);
      if (!section) return;
      const pos = y + 200;
      link.classList.toggle("active", pos >= section.offsetTop && pos <= section.offsetTop + section.offsetHeight);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("load", onScroll);

  /* Mobile menu */
  const setMenu = (open) => {
    navbar.classList.toggle("navbar-mobile", open);
    toggle.classList.toggle("bi-list", !open);
    toggle.classList.toggle("bi-x", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  if (toggle) {
    toggle.addEventListener("click", () => setMenu(!navbar.classList.contains("navbar-mobile")));
    toggle.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle.click();
      }
    });
  }

  /* Smooth scrolling for in-page links */
  $(".scrollto", true).forEach((link) => {
    link.addEventListener("click", (e) => {
      if (!link.hash || !$(link.hash)) return;
      e.preventDefault();
      if (navbar.classList.contains("navbar-mobile")) setMenu(false);
      scrollToId(link.hash);
    });
  });
  window.addEventListener("load", () => {
    if (location.hash) scrollToId(location.hash);
  });

  /* Lightbox */
  if (window.GLightbox) GLightbox({ selector: ".portfolio-lightbox" });

  /* Gallery filter (Isotope) */
  window.addEventListener("load", () => {
    const container = $(".portfolio-container");
    if (!container || !window.Isotope) return;
    const iso = new Isotope(container, { itemSelector: ".portfolio-item" });
    const filters = $("#portfolio-flters li", true);
    filters.forEach((li) => {
      li.setAttribute("tabindex", "0");
      const apply = () => {
        filters.forEach((f) => f.classList.remove("filter-active"));
        li.classList.add("filter-active");
        iso.arrange({ filter: li.getAttribute("data-filter") });
      };
      li.addEventListener("click", apply);
      li.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          apply();
        }
      });
    });
    iso.on("arrangeComplete", () => window.AOS && AOS.refresh());
    /* images are lazy-loaded, so re-layout as each one arrives */
    $(".portfolio-item img", true).forEach((img) => img.addEventListener("load", () => iso.layout()));
  });

  /* Animate on scroll */
  window.addEventListener("load", () => {
    if (window.AOS) AOS.init({ duration: 800, easing: "ease-in-out", once: true, mirror: false });
  });

  /* Contact form
   * Static hosting (GitHub Pages) cannot run PHP, so the form either
   *  - posts to a form service when data-endpoint is set on the <form>
   *    (e.g. a Formspree URL), or
   *  - opens WhatsApp with the message pre-filled (default).
   */
  const form = $("#contact-form");
  if (form) {
    const status = $("#form-status");
    const show = (msg, ok) => {
      status.textContent = msg;
      status.className = "form-status show " + (ok ? "ok" : "fail");
    };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const endpoint = form.dataset.endpoint;
      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            body: data,
            headers: { Accept: "application/json" },
          });
          if (!res.ok) throw new Error(res.statusText);
          form.reset();
          show("Your message has been sent. Thank you!", true);
        } catch (err) {
          show("Sorry, the message could not be sent. Please call or WhatsApp us instead.", false);
        }
        return;
      }
      const text =
        "Hello Noble Rock, my name is " + data.get("name") +
        ".\nSubject: " + data.get("subject") +
        "\n" + data.get("message") +
        "\nReply to: " + data.get("email");
      window.open(form.dataset.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      show("Opening WhatsApp so you can send your message…", true);
    });
  }
})();
