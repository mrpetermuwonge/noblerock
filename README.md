# Noble Rock Fabrication and Construction — website

Static website for Noble Rock Fabrication and Construction (mild steel and stainless steel fabrication, Gayaza, Kampala, Uganda).
Plain HTML, CSS and JavaScript on the Bootstrap 5 "Arsha" template — no build step, no server needed.

## Run locally

Open `index.html` in a browser, or serve the folder:

    python -m http.server 8000

then visit http://localhost:8000

## Publish on GitHub Pages (free)

1. Push this repo to GitHub (see `CHANGELOG.md` for versions).
2. Repo → **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
3. The site goes live at `https://<your-username>.github.io/<repo-name>/`.

## Versions

Versions are git tags, so every release can be restored or compared:

| Tag | What it is |
|-----|------------|
| `v2.0.0` | Cleaned and optimized rebuild (see CHANGELOG; not a separate tag in git history) |
| `v2.1.0` | Product sliders + category tabs, price estimator, decluttered layout |

    git tag -a v2.1.0 -m "Describe the change"   # mark a new release
    git push origin --tags
    git checkout v2.0.0                          # look at an older version
    git checkout main                            # back to the latest

For a bigger redesign, work on a branch (`git switch -c redesign`) and merge it when it is ready.

## Things to edit

| What | Where |
|------|-------|
| Text, phone numbers, address | `index.html` |
| **Prices (estimator)** | `assets/js/pricing.js` - the only file to edit; all current numbers are placeholders |
| Product photos | `assets/img/gallery/`. Each photo has `name-600.webp` (card) and `name-1200.webp` (enlarged). "SAMPLE PHOTO" placeholders can be replaced by saving a real photo over the same two file names |
| Product titles / categories | `scripts` are not needed: edit the cards directly in `index.html` |
| Colours and fonts | `assets/css/style.css` |
| Contact form behaviour | `assets/js/main.js` (bottom) and the `<form id="contact-form">` tag |

### Contact form

GitHub Pages cannot run PHP, so the form opens WhatsApp with the visitor's message pre-filled (to 0771 836 526).
To receive messages by email instead, create a free form at [formspree.io](https://formspree.io) and add its URL to the form tag:

    <form id="contact-form" data-endpoint="https://formspree.io/f/YOUR_ID" ...>

### Adding photos (keep the site fast)

Resize to about 1200 px wide and save as WebP (quality ~78) before adding. Use a 600 px wide copy for the grid thumbnail.

## Credits

Template: Arsha by [BootstrapMade](https://bootstrapmade.com/license/). Libraries: Bootstrap, Bootstrap Icons, AOS, GLightbox, Isotope.
