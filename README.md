# Slide AI | سلايد AI

Bilingual static landing page for the Slide AI student services studio. The site covers services, not client or portfolio work. The contact buttons open the Slide AI Page in Messenger.

## Preview locally

Run `python3 -m http.server 8000` from the project root and open `http://localhost:8000/`. No dependencies, credentials or build step are needed. Serve over HTTP rather than opening the HTML directly, so the browser can load the 3D module.

## Files

- `index.html`: Arabic/English copy, page sections and Messenger contact links.
- `studio.css`: responsive design and light/dark themes.
- `ui.js`: language/theme toggles, with preferences stored in the visitor's browser.
- `knot.js`: decorative WebGL sculpture. `assets/knot.webp` is its static fallback.
- `vendor/`: Three.js r160 and its MIT license.

## Cloudflare Pages

Deploy the contents of this directory as a separate static Cloudflare Pages project, with `index.html` at the root. Do not upload over the original gold studio project. For Git-based deployment, use no framework preset, no build command, and this directory as the output. 

After a change, check a narrow mobile viewport and desktop, both languages and themes, and the Messenger destination.
