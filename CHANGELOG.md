# Changelog

## v2.0.0 — 2026-12-02

Cleaned and optimized rebuild of the original site (the original stays in the `noblerock` folder).

**Fixed**
- Gallery pointed to images that do not exist (`balcony-1.jpg`, `steel-structure-1.jpg`) and to `.JPG` files by the wrong letter case, which breaks on GitHub Pages / Linux hosting.
- Gallery placeholder titles ("Window Title 2", "Bed Title 3") replaced with real names and descriptive alt text; stock/duplicate photos removed.
- Contact form depended on a paid PHP library that was missing, so it could not send. It now opens WhatsApp with the message pre-filled, or posts to a form service when `data-endpoint` is set.
- Footer "Contact Us" form (same broken PHP) replaced with Call / WhatsApp buttons.
- Form labels pointed to the wrong fields; accordion/FAQ headers were not keyboard-focusable; dead `#` links removed.

**Optimized**
- Images converted to WebP and resized (gallery thumbnails 600 px + 1200 px lightbox versions); about 2.2 MB of images in total.
- Removed unused libraries (Swiper, Waypoints, Boxicons, Remixicon, PHP Email Form) and unused files from `vendor` (about 13 MB to about 0.7 MB). One icon font (Bootstrap Icons) instead of three.
- Scripts load with `defer`; gallery images lazy-load with width/height set (no layout jumps); preloader removed; Google Fonts trimmed to the weights used, with `display=swap`.
- `main.js` rewritten (about 250 to about 150 lines) with unused template code removed.

**Added**
- Click-to-call and email links, skip-to-content link, focus outlines, reduced-motion support.
- Page title, Open Graph tags and LocalBusiness structured data for search.
- README, `.gitignore`, `.nojekyll`.

**Removed**
- Unused template pages `inner-page.html` and `portfolio-details.html`, `forms/contact.php`.
