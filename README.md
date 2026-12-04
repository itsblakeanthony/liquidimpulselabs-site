# Liquid Impulse Labs website

Fluid by design. Charged by nature.

Static website for Liquid Impulse Labs and its apps, served by
GitHub Pages at [liquidimpulselabs.com](https://liquidimpulselabs.com).
Plain HTML and CSS only: no frameworks, no build step, no tracking scripts
(one small script opens the menu).

| File                | Purpose                                            |
|---------------------|----------------------------------------------------|
| `index.html`        | Company home page, with a box for each app         |
| `repcharge.html`    | RepCharge app page                                 |
| `holdtheflow.html`  | Hold the Flow game page                            |
| `ringlight.html`    | RingLight Windows app page                         |
| `couchpotato.html`  | Couch Potato page (a personal project)             |
| `support.html`, `privacy.html`, `terms.html` | Lists of the apps, each linking to that app's own page |
| `<app>-support.html` | An app's support page (repcharge, holdtheflow, ringlight) |
| `<app>-privacy.html` | An app's privacy policy                          |
| `<app>-terms.html`  | An app's terms of use                              |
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

Support, privacy and terms: each app has its own page for each, for example
`repcharge-privacy.html`, `holdtheflow-support.html` or `ringlight-terms.html`
(use these for each app's privacy policy and support URLs in App Store Connect).
`support.html`, `privacy.html` and `terms.html` list the apps. Old links such as
`privacy.html#repcharge` or `terms.html#htf-s3` still work: `assets/menu.js`
sends them to the app's own page. Couch Potato is a personal project, so it has
none of these pages.

The header and footer are repeated in each HTML file, so if you change a link
there, change it on every page.

The header has a hamburger button at the top left. It opens a drawer that
slides in from the left with Home, every app, then Support, Privacy and Terms,
each of which opens a list of the apps.
The drawer is a native `dialog`, opened by `assets/menu.js`. To add an app, add
a line to the drawer on every page, and mark the page you are on with
`aria-current="page"`.

## Before an app goes on the App Store

Add the company postal address back to the privacy and terms pages. It was
taken out while nothing is published; each spot is marked with an HTML comment
that says "Postal address removed". The RepCharge and Hold the Flow terms also
need it after "Liquid Impulse Labs ("we", "us")" in their first paragraph.

## Publishing

Repository, then Settings, then Pages: deploy from a branch, choose the branch
and `/ (root)`. The `CNAME` file sets the custom domain to
`liquidimpulselabs.com`.
