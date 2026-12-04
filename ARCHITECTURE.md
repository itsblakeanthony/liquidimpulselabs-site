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
- **Support, Privacy and Terms are one page each,** with a panel per app chosen by the link (`privacy.html#repcharge`). It works with CSS only (`:target` and `:has()`), and older browsers show every panel.
- **Night and day follow the device** with `prefers-color-scheme`; `prefers-contrast` and `prefers-reduced-motion` are respected.
