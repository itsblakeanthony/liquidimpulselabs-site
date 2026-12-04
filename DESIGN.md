# Liquid Impulse Labs website design kit

The website is Liquid Impulse Labs, and it has one kit. Every page is built only from the parts below. An app's page, its box on Home and its row in the menu take **only that app's colours** from the app's own kit. Parts, sizes, spacing and card colours never change.

- Values live in one place: `assets/tokens.css`. `assets/style.css` uses token names only.
- `node scripts/check-kit.mjs` enforces this (section 6). `KIT-INDEX.md` lists every part and where it is used.
- Apple's Human Interface Guidelines come first, then Google Material 3, as set out in Blake's "Apple and Google design guide".

## 1. Rules

1. **One job per colour.** A colour is never borrowed because it looks right.
2. **Colour is never the only sign.** Links are underlined. The page you are on has a bar as well as a fill. Ticks have a ✓.
3. **The website takes only an app's colours** (brand, action, small touches), never its cards, surfaces or layout.
4. **Things belong inside their page.** The menu drawer is the only thing that sits on top of a page. The top bar stays at the top while scrolling (Blake's yes, 4 Dec 2026). No other pop-ups, toasts, sticky bars or floating buttons without Blake's yes.
5. **Night and day follow the device.** There is no switch on the site. Increase Contrast gets stronger lines and secondary text.
6. **Text is readable.** At least 4.5 to 1 against what it sits on, or 3 to 1 for text 24 and over (or 18.66 bold). Text sizes are in rem, so people can enlarge them.
7. **One or two prominent buttons per screen.** On Home the app boxes are links, not buttons.
8. **Every tappable part is at least 44 high**, with a hover and a pressed state, and the white focus ring for the keyboard.
9. **Motion is short and optional.** With Reduce Motion on, the drawer fades instead of sliding.

## 2. Colours

### Liquid Impulse Labs
| Token | Night | Day | Job |
| --- | --- | --- | --- |
| `--color-bg` | #0E0E10 | #F5F5F2 | the page |
| `--color-surface` | #17171A | #FFFFFF | panels, cards, the menu drawer |
| `--color-raised` | #222226 | #EBEBE6 | hover, and the row for the page you are on |
| `--color-pressed` | #2F2F35 | #DFDFD9 | a button or row while pressed |
| `--color-line` | #2A2A2F | #DCDCD6 | borders and dividers |
| `--color-text` | #F2F2F0 | #161618 | text, and the keyboard focus ring |
| `--color-muted` | #A3A3A8 | #5C5C63 | secondary text |
| `--color-scrim` | black 60% | black 35% | dims the page behind the drawer |
| `--color-shadow` | black 50% | black 15% | the drawer's shadow |
| `--color-lil` | #FFC933 | #FFC933 | Liquid Impulse Labs yellow: the logo, and the main button on company pages |
| `--color-lil-text` | #FFC933 | #7A5A00 | the same yellow as words: LABS, links on company pages |
| `--color-on-fill` | #0E0E10 | #161618 | words on a bright fill |

Increase Contrast: muted becomes #D1D1D6 (night) or #3A3A40 (day), and lines #5A5A62 (night) or #8E8E93 (day).

No success, warning or error colours: the site has no forms. If one is needed, it comes from RepCharge's set.

### The page's roles
Every part uses these roles, never an app colour directly. Company pages point them at Liquid Impulse Labs yellow; an app's class points them at its colours.

| Role | Job |
| --- | --- |
| `--page-brand` | the app's own colour as a fill or line |
| `--page-brand-text` | the app's name, wordmark and "See" line |
| `--page-strip` | the brand strip on Home boxes and under app heroes (a gradient) |
| `--page-action`, `--page-on-action` | the main button and the selected pill, and the words on them |
| `--page-link` | links in text |
| `--page-spark` | labels, ticks, badges |
| `--page-spark-fill` | round step numbers (bright fill, dark number) |

### App kits
| App | Source | Brand | Action | Small touches | Links |
| --- | --- | --- | --- | --- | --- |
| RepCharge (`.repcharge`) | RepCharge `Design.swift` | red orange #FE3D23 (day words #C42A12). Never a button | bolt yellow #FFC933 | bolt yellow (day words #7A5A00) | confirm blue #0A84FF (day #0062CC) |
| Hold the Flow (`.holdtheflow`) | **to confirm**: Blake is writing its kit | #3DA5FF (day words #0A6CC2) | #3DA5FF | company yellow | the brand |
| RingLight (`.ringlight`) | RingLight `DESIGN.md` (design kit PR 2) | warm #FFBA5E; strip warm, glow #FFF0D4, cool | warm #FFBA5E | cool #C8DCFE | the brand |
| Couch Potato (`.couchpotato`) | Couch Potato `docs/UI-STANDARDS.md` | Royal Blue #3B99FC (day words navy #102B55) | Royal Blue with navy words (day: navy with white words) | the brand | the brand |

RingLight's kit keeps its light colours off text on light backgrounds, so by day its name, links and labels use the site's text and muted colours. RepCharge's kit is dark only, so its day shades are the website's own, marked in `tokens.css`.

When an app's kit changes, only its row here and its block in `tokens.css` change.

## 3. Sizes

- **Spacing:** 4, 8, 12, 16, 24, 32, 48, 64 (`--space-1` to `--space-8`). Nothing else.
- **Text:** 12 label, 14 small, 17 body, 19 lead, 20 card title, 24 section title, 32 page title on phones (and app page titles and wordmarks), 48 page title on wide screens. System font. Weights 400 to 800, never Light or thinner.
- **Corners:** 8 app icons in rows, 12 buttons and rows, 16 panels and cards, pill for badges, pills and round numbers.
- **Borders:** 1 lines, 2 focus ring, 3 brand strip and the "you are here" bar.
- **Controls:** 44 high (`--control`). Icons: 36 in menu rows, 64 in Home boxes on phones, 96 on wide screens. App art 220.
- **Page:** at most 1040 wide (reading text 720), 16 side margins on phones, 24 wider. One breakpoint: 600 wide.
- **Motion:** 250 ms, easing cubic-bezier(0.2, 0, 0, 1).

## 4. Parts
Each part has one job. A variant is an option on the part, never a copy.

| Part | Job | Sizes | States and behaviour |
| --- | --- | --- | --- |
| Header | logo and menu button | 8 above and below, line under; stays at the top while scrolling, see-through page colour with a frosted blur (solid with Increase Contrast or Reduce Transparency) | the same on every page |
| Logo | home link | drop 32, name 17 bold, LABS 12 in yellow | hover, focus |
| Icon button | menu and close | 44 square, corners 12, icon 22 | normal, hover (raised), pressed, focus |
| Menu drawer | the site menu, the only overlay | at most 320 wide (86% of a phone), surface, scrim behind | slides in from the left (fades with Reduce Motion). Escape, the close button or the scrim closes it, and focus returns to the menu button |
| Plain row | Home in the menu (icon 24) | 44 high, 12 side padding, corners 12, 17 | normal, hover, pressed, focus, you are here (raised and a 3 bar) |
| App row | an app in the menu | as plain row, icon 36, name 17 semibold, subtitle 14 muted | as plain row; you are here also shows the name in the app's colour |
| Label | small capitals above a title or group | 12 bold, 0.12em spacing | page labels in spark; group and menu labels muted |
| Main button | the one main action | 44 high, 16 side padding, 17 bold, corners 12 | normal, hover (lighter), pressed (darker), focus, disabled (raised, muted words) |
| Second button | a second action beside a main one | as main, 1 outline in action, no fill | as main; hover and pressed fill raised and pressed |
| Cancel | backs out | as main, raised fill, text colour | as main |
| Link | a link in text | page link colour, always underlined | hover thickens the underline, focus |
| Badge | a short status | 24 high, 12 side padding, 12 bold, pill, spark outline | static |
| Panel | any box of content | corners 16, padding 16 (24 wide), surface and line | static |
| App box | an app on Home | panel with the strip on top, icon 64/96, badge, name 24 in brand words, one line, "See name ›" | the whole box is the link: hover, pressed, focus |
| App hero | top of an app's page | art exactly 220 wide (square app icon, no glow) with the wordmark centred under it, label, title 32, lead, strip under it | static |
| Step card | one step of a how-to | panel with a 32 round number in spark fill | static |
| Tick strip | a few short promises | 16 by 24 padding, corners 16, spark outline, ✓ in spark | static |
| Expandable row | the one part for anything that opens in place: a question on an app page (and, if they come back, sections of privacy and terms pages and the menu groups) | 44 high at least, a › at the end in muted that turns to point down when open; on pages title 19 bold with lines between, in the menu 17 like a plain row | closed, open, hover (menu), pressed (menu), focus |
| Note | small print under an app's page | 14 muted, 32 above | static |
| Small print row | platform, price and maker under an app's page | 14 muted, 24 between | static |
| Code block | example text to copy | surface, line, corners 12, 16 by 24 padding, 14 mono | static |
| All caught up card | Couch Potato's sleepy potato | a panel, centred | static |
| Footer | what the site is, and copyright | 14, line above | none |

## 5. Layers
Everything belongs inside its page. The menu drawer is the only thing on top, with the scrim behind it.

## 6. The kit check
`node scripts/check-kit.mjs` (Playwright 1.63.0, Node 22) runs on every push. It:

1. reads `style.css` and fails on any colour, text size, space, corner, border or shadow that is not a token, and on any inline `style=` in a page. This covers hover, pressed and focus states, which are only in the style sheet;
2. opens every page at phone (390) and desktop (1280) width, night and day, standard and increased contrast, menu closed and open, every expandable row open (272 states on 17 pages), and measures every visible element: text and background colours, borders, gradients and shadows, text sizes, margins, padding, gaps and corners against the tokens; text contrast; and 44 high tap targets;
3. fails if any page was never measured, or any element was never shown in any state;
4. fails if the header or footer differs between pages;
5. fails if any expandable row does not end in the shared ›, or anything draws its own + or − toggle;
6. fails if a kit part is spaced differently on two pages, or if anything inside a part has a gap above it when it is the first thing in its box (a page's own rule reaching inside a part);
7. fails if a link inside the site points at a page that does not exist, or any page has an email link;
8. checks the menu: Tab reaches the menu button first, Enter opens it and moves focus in, Escape closes it and returns focus, and tapping the scrim closes it;
9. writes `KIT-INDEX.md`.

When one kind of part changes, check every place `KIT-INDEX.md` lists, and say which.

## 7. Decision log
One line per decision, newest first.

- 4 Dec 2026: Support, Privacy and Terms pages, their menu groups and the footer links are removed, with every email address; the footer now says the site is Blake Jones's personal site, not a company. Why: Blake wants no legal obligations while no app is on sale; RingLight's licence and "as is" terms are in its GitHub repository. The kit check now fails on an email link or a link to a missing page.
- 4 Dec 2026: Each app has its own Support, Privacy and Terms pages, listed under Support, Privacy and Terms in the menu; the old pages list the apps and old links are sent on. Why: Blake asked for it, so each app's documents are easy to find.
- 4 Dec 2026: One expandable row for the whole site, with a › that turns down when open, in the menu and on pages. The app picker pills are gone. Why: Blake saw the menu's drop-down and the + and − sections were two parts doing one job.
- 4 Dec 2026: Support, Privacy and Terms page titles are in title case (RingLight Privacy Policy); section headings and app taglines stay in sentence case. Why: Blake asked; it matches Apple's website.
- 4 Dec 2026: The top bar stays at the top while you scroll, see-through and frosted like Apple's website, and solid with Increase Contrast or Reduce Transparency. Links that jump to a section stop below it. Why: Blake asked for the menu to stay put, and chose the frosted option (B).
- 4 Dec 2026: RingLight's website icon is a square app icon (dark tile lit warm by the ring), with no glow behind it; for the website only so far. Why: the old dark tile and glow looked heavy and smudged on the day page; Blake chose option B.
- 4 Dec 2026: The app hero's picture column is exactly 220 wide, and a wider wordmark is centred under it rather than stretching it. Why: a font wider than the picture left an odd leftover that couldn't split into two equal gaps. Blake wants pixels exact, not a tolerance.
- 4 Dec 2026: Header and footer stay copied into each page (no build step), and the check fails if they differ. Why: the site has no build step, and the check catches drift.
- 4 Dec 2026: App page titles stay 32 on wide screens; only company pages go to 48. Why: on app pages the wordmark is the big element, and long titles at 48 crowd it.
- 4 Dec 2026: Section and card titles are in text colour, not the app colour. Why: one job per colour; the app colour marks the app's name, strip and small touches.
- 4 Dec 2026: The website takes only an app's colours, never its cards. Couch Potato's cards become the site's grey. Why: Couch Potato was singled out with navy cards.
- 4 Dec 2026: Home app boxes are links with a "See ›" line, not four buttons. Why: Apple asks for one or two prominent buttons per screen.
- 4 Dec 2026: Night and day follow the device, plus Increase Contrast values. Why: Apple asks every colour to have light, dark and higher-contrast versions.
- 4 Dec 2026: Body text 17, lead 19, in rem. Why: Apple's default size, and people can enlarge it.
- 4 Dec 2026: Tap targets 44 (picker pills and footer links grew), buttons 12 apart. Why: Apple's minimum and spacing.
- 4 Dec 2026: The page you are on gets a bar as well as a fill; links are always underlined. Why: colour must not be the only sign.
- 4 Dec 2026: RepCharge's main button is its bolt yellow and its links its confirm blue. Why: RepCharge's kit says red orange is never a button.
- 4 Dec 2026: The three yellows become one, #FFC933. Why: RepCharge's kit already names it Liquid Impulse Labs yellow.
- 3 Dec 2026: One Liquid Impulse Labs kit for the website; app pages pull their colours from each app's kit. Why: one source of truth, and each app still looks like itself.
- 3 Dec 2026: No version number or changelog for the site. Why: Blake's call.

## 8. Lessons learned

- 4 Dec 2026: The new Privacy, Support and Terms lists showed each app's name 32 below the top of its icon, with 48 above the first card. The same `.legal h2` page rule that pushed the section titles down was also reaching into the app boxes, and nothing compared a part across pages. Page heading rules now apply only to headings in the page text (`.legal > h2`), and the check fails if a part is spaced differently between pages or has a gap above its first line.
- 4 Dec 2026: On Privacy and Terms, each section title inside an expandable row picked up the page's heading gap (32 above), so the title sat low and the + sat high. A more specific `.legal h2` rule beat `summary h2`. Rows now reset it, and the before and after pictures are checked for the arrow lining up with the title.
- 4 Dec 2026: The kit check passed on my machine but failed on GitHub, because GitHub's wider font made "Hold the Flow" wider than its picture and the picture's side gaps came out 14.53 and 14.55. Only one font had been tried. The column is now fixed at the picture's width, and new layouts should be checked with a wide font as well (GitHub's run does this on every push).
- 4 Dec 2026: Couch Potato's page took its card colours from the app's kit while the others took only accents, so it looked singled out. Nothing said which parts of an app's kit the site takes. Rule 3 now says so, and the check fails on any card colour that is not a site token.
- 3 Dec 2026: The header is copied by hand into all 8 pages, so two pull requests that each added an app clashed. The check now fails if the header or footer differs between pages.
- 4 Dec 2026: A plain colour is not valid in a CSS `border-image`, so Couch Potato's hero strip vanished in the first build. Every `--page-strip` is now a gradient, even of one colour, and the check fails if any app hero or Home app box has no strip.
