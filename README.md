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
| `support.html`      | Support, with a panel for each app                 |
| `privacy.html`      | Privacy policy, with a panel for each app          |
| `terms.html`        | Terms of use, with a panel for each app            |
| `assets/style.css`  | Shared styles. Each accent colour is set at the top |
| `assets/*`          | Company logo and icons, and each app's logos and icons |
| `CNAME`             | Custom domain for GitHub Pages                     |

Colours: anything Liquid Impulse Labs is yellow (`--lil-yellow`), including
the header, footer, home page and the page itself on support, privacy and
terms. RepCharge content is red orange (`--repcharge-accent`), inside elements
with the `repcharge` class. Hold the Flow content is blue (`--flow-blue`),
inside elements with the `holdtheflow` class. RingLight content is warm amber
(`--ringlight-warm`, with `--ringlight-cool` as the spark), inside elements with
the `ringlight` class. Couch Potato content is Royal Blue (`--cp-blue`) with
Sunshine Yellow, on navy cards, inside elements with the `couchpotato` class.
That covers the app pages, the
app boxes on the home page, the app nav links, and each app's button and
panel on support, privacy and terms.

Support, privacy and terms: one page each, with an app selector. Each app's
complete document is a panel, and a link opens it directly, for example
`privacy.html#repcharge`, `privacy.html#holdtheflow` or `privacy.html#ringlight` (use these for each
app's privacy policy and support URLs in App Store Connect). Couch Potato is a
personal project, so it has no panels there. With no app in
the link, the first app shows. It works with CSS only, no script.

The header and footer are repeated in each HTML file, so if you change a link
there, change it on every page.

The header has a hamburger button at the top left. It opens a drawer that
slides in from the left with Home, every app, then Support, Privacy and Terms.
The drawer is a native `dialog`, opened by `assets/menu.js`. To add an app, add
a line to the drawer on every page, and mark the page you are on with
`aria-current="page"`.

## Before an app goes on the App Store

Add the company postal address back to the privacy and terms panels. It was
taken out while nothing is published; each spot is marked with an HTML comment
that says "Postal address removed". The RepCharge and Hold the Flow terms also
need it after "Liquid Impulse Labs ("we", "us")" in their first paragraph.

## Publishing

Repository, then Settings, then Pages: deploy from a branch, choose the branch
and `/ (root)`. The `CNAME` file sets the custom domain to
`liquidimpulselabs.com`.
