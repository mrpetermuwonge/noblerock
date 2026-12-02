# Version 2.1.0 — 2026-12-02

Changes made in this version (compared with v2.0.0, the cleaned copy of the original site).

## Products
- Products and Gallery merged into a single **Our Products** section.
- **All** tab: one swipeable row per category (arrow buttons, touch swipe, keyboard arrows).
- **Category tabs** (Gates, Windows, Doors, Balconies & Stairs, Stand Tanks, Steel Structures, Beds & Wardrobes): full grid of every item in that category. "View all N" jumps to the tab.
- "SAMPLE PHOTO" placeholders added for categories without real photos. To replace one, save a real photo over both `name-600.webp` and `name-1200.webp` in `assets/img/gallery/`.
- Each card has a "Get a price" link that opens the estimator with that item selected.

## Price estimator (new)
- Live UGX price range by item, size, material, finish, installation, delivery and extras.
- Multi-item quote that can be sent to WhatsApp (pre-filled message).
- "Typical starting prices" cards.
- All rates in `assets/js/pricing.js` — **placeholder numbers until real prices are entered.**

## Layout / less crowded
- Removed: trust strip, call-to-action banner, footer sign-up band, separate Products icon grid.
- Shorter About section; simpler 3-column footer.
- Added: How It Works (4 steps), floating WhatsApp button, price question in the FAQ.
- Navigation updated: Home, About, Products, Prices, How It Works, FAQ, Contact, Get a Quote.

## Under the hood
- Isotope library no longer used (delete `assets/vendor/isotope-layout` if it is still on disk).
- New files: `assets/js/pricing.js`, `assets/js/quote.js`.

## Device check
Tested in a browser at 360, 390 (phones), 768 and 1024 (tablets), 1366 (laptop) and 1920 (desktop) widths: no sideways scrolling, no console errors, mobile menu opens, sliders and tabs work. Not yet tested on real devices or Safari/Firefox.

## Known to-do
- Enter real prices in `pricing.js` (banner disappears when `placeholder: false`).
- Replace sample photos and the stock hero photo with real Noble Rock photos.
- Add real Facebook / Instagram / LinkedIn links (removed because they pointed nowhere).
