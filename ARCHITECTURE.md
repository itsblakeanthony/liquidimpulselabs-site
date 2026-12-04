# Architecture

## Stack
- **Pages:** plain HTML, one file per page. No framework and no build step.
- **Styles:** `assets/tokens.css` (every value, night, day and increased contrast) and `assets/style.css` (the kit parts, built only from tokens). See `DESIGN.md`.
- **Script:** one, `assets/menu.js`, which opens and closes the menu drawer (a native `dialog`). Everything else works without script.
- **Hosting:** GitHub Pages from this repository, with the custom domain in `CNAME`.
- **Checks:** `scripts/check-kit.mjs` (Node 22, Playwright 1.63.0) runs on every push through `.github/workflows/kit-check.yml`.
- **Data:** none. No accounts, forms, cookies, analytics or tracking.

## Key decisions
- **No build step.** Anyone can edit a page on GitHub. The price is that the header, menu and footer are copied into every page; the kit check fails if they drift apart.
- **One design kit.** Company pages use Liquid Impulse Labs colours. Each app's content takes only its colours from that app's own kit, through one class per app (`repcharge`, `holdtheflow`, `ringlight`, `couchpotato`).
- **A personal showcase, not a company site** (4 Dec 2026). No support, privacy or terms pages and no email addresses, so the site takes on no obligations to visitors. The footer says it is Blake Jones's personal site and not a company. The old pages are in git history at `ffd6642`; see the README before any app goes on the App Store. Flat file names keep every page's links to `assets/` the same.
- **Night and day follow the device** with `prefers-color-scheme`; `prefers-contrast` and `prefers-reduced-motion` are respected.
