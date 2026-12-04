# Liquid Impulse Labs website

Fluid by design. Charged by nature.

Static website for Liquid Impulse Labs and its apps, served by
GitHub Pages at [liquidimpulselabs.com](https://liquidimpulselabs.com).
Plain HTML and CSS only: no frameworks, no build step, no tracking scripts
(one small script opens the menu).

| File                | Purpose                                            |
|---------------------|----------------------------------------------------|
| `index.html`        | Home page, with a box for each project             |
| `repcharge.html`    | RepCharge app page                                 |
| `holdtheflow.html`  | Hold the Flow game page                            |
| `ringlight.html`    | RingLight Windows app page                         |
| `couchpotato.html`  | Couch Potato page (a personal project)             |
| `assets/tokens.css` | The design kit's values: every colour, size and space, night and day |
| `assets/style.css`  | The kit parts, built only from the tokens          |
| `DESIGN.md`         | The design kit: colours, sizes, parts, rules, decision log, lessons |
| `ARCHITECTURE.md`   | How the site is built and why                      |
| `KIT-INDEX.md`      | Generated: every kit part and where it is used     |
| `scripts/check-kit.mjs` | The kit check (runs on every push)             |
| `assets/*`          | Company logo and icons, and each app's logos and icons |
| `CNAME`             | Custom domain for GitHub Pages                     |

Design: every page is built from the one design kit in `DESIGN.md`. Company
pages use Liquid Impulse Labs yellow; each app's page, Home box and panels take
only that app's colours, through its class (`repcharge`, `holdtheflow`,
`ringlight`, `couchpotato`). Change a value in `assets/tokens.css`, never in a
page. Run `node scripts/check-kit.mjs` before pushing; it also runs on GitHub.

No support, privacy or terms pages, and no email addresses: since 4 December
2026 the site is a personal showcase of projects in progress, and takes no
contact. The kit check fails on any email link or any link to a missing page.

The header and footer are repeated in each HTML file, so if you change a link
there, change it on every page.

The header has a hamburger button at the top left. It opens a drawer that
slides in from the left with Home and every app.
The drawer is a native `dialog`, opened by `assets/menu.js`. To add an app, add
a line to the drawer on every page, and mark the page you are on with
`aria-current="page"`.

## Before an app goes on the App Store

The support, privacy and terms pages (one of each per app, plus lists of the
apps), the menu's Support, Privacy and Terms groups and the footer links were
removed on 4 December 2026. Bring them back from commit `ffd6642` (the last
commit that has them), update them, add a contact email and the postal address
(each spot was marked "Postal address removed"), and check whether the ICO data
protection fee is due. The RepCharge app and App Store Connect link to
`privacy.html`.

## Publishing

Repository, then Settings, then Pages: deploy from a branch, choose the branch
and `/ (root)`. The `CNAME` file sets the custom domain to
`liquidimpulselabs.com`.
