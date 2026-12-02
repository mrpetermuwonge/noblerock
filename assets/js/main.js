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

  /* Products: "All" shows a swipeable row per category; a category tab shows its full grid */
  const body = document.getElementById("work-body");
  if (body) {
    const tabs = $("#work-tabs li", true);
    const rows = $(".cat-row", true);
    const setView = (view, scroll) => {
      body.dataset.view = view;
      tabs.forEach((t) => {
        const on = t.dataset.view === view;
        t.classList.toggle("filter-active", on);
        t.setAttribute("aria-selected", String(on));
      });
      rows.forEach((r) => { r.hidden = view !== "all" && r.dataset.cat !== view; });
      if (scroll) {
        const top = document.getElementById("work-tabs").getBoundingClientRect().top + window.scrollY - header.offsetHeight - 12;
        window.scrollTo({ top, behavior: "smooth" });
      }
    };
    tabs.forEach((t) => {
      t.addEventListener("click", () => setView(t.dataset.view, true));
      t.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setView(t.dataset.view, true); }
      });
    });
    $(".cat-more", true).forEach((b) => b.addEventListener("click", () => setView(b.dataset.view, true)));

    rows.forEach((row) => {
      const track = row.querySelector(".cat-track");
      const prev = row.querySelector(".cat-prev"), next = row.querySelector(".cat-next");
      const step = () => Math.max(240, track.clientWidth * 0.8);
      prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
      next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
      const sync = () => {
        prev.disabled = track.scrollLeft < 8;
        next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      };
      track.addEventListener("scroll", sync, { passive: true });
      window.addEventListener("resize", sync);
      sync();
      track.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") next.click();
        if (e.key === "ArrowLeft") prev.click();
      });
    });
  }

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
