// Kit check for the Liquid Impulse Labs website.
//
// Fails if any page shows a colour, text size, space, corner or border that
// is not a design token in assets/tokens.css, if text is harder to read than
// Apple's contrast minimum, if a tappable part is under 44 high, if the
// header, menu or footer differ between pages, if the menu stops behaving, if an
// expandable row is not the one shared part, if an old Support, Privacy or Terms
// link no longer reaches its app's page, if one kit part is spaced differently on
// two pages, or
// if any page, state or element was never measured.
// It also writes KIT-INDEX.md: every kit part and where it is used.
//
// Run: node scripts/check-kit.mjs   (needs Playwright; tested with 1.63.0 on Node 22)

import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = readdirSync(root).filter((f) => f.endsWith('.html')).sort();
const problems = [];
const fail = (msg) => problems.push(msg);

// ---------- 1. The style sheet uses tokens only ----------
// Colours, text sizes, spaces, corners and borders in style.css must be a
// var(--token), 0, auto or a keyword. Only tokens.css holds literal values.
const css = readFileSync(join(root, 'assets/style.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const guarded = /^(color|background|background-color|border(-top|-right|-bottom|-left)?(-color|-width)?|outline(-color|-width)?|font-size|margin(-top|-right|-bottom|-left)?|padding(-top|-right|-bottom|-left)?|gap|row-gap|column-gap|border-radius|min-height|box-shadow)$/;
const literal = /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|\b\d*\.?\d+(px|rem|em)\b/i;
for (const block of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  for (const decl of block[2].split(';')) {
    const m = decl.match(/^\s*([a-z-]+)\s*:\s*(.+?)\s*$/i);
    if (!m || !guarded.test(m[1])) continue;
    // Allowed literals: the 1px clip of the visually hidden helper.
    if (block[1].includes('.visually-hidden')) continue;
    if (literal.test(m[2].replace(/var\([^)]*\)/g, ''))) {
      fail(`style.css: "${block[1].trim()} { ${m[1]}: ${m[2]} }" uses a value that is not a token`);
    }
  }
}
if (/style\s*=/.test(pages.map((p) => readFileSync(join(root, p), 'utf8')).join(''))) {
  fail('A page sets its own style inline (style="..."): use a kit part instead');
}

// ---------- 2. Kit parts, for the index ----------
const PARTS = [
  ['Header', '.site-header'],
  ['Logo', '.brand'],
  ['Icon button (menu, close)', '.menu-button, .drawer-close'],
  ['Menu drawer', '.drawer'],
  ['Plain row (menu)', '.menu-links a'],
  ['App row (menu)', '.menu-apps a'],
  ['Label', '.eyebrow, .group-title, .menu-heading'],
  ['Main button', '.button:not(.second):not(.cancel)'],
  ['Second button', '.button.second'],
  ['Cancel', '.button.cancel'],
  ['Link', 'main a:not(.button):not(.app-box)'],
  ['Badge', '.badge'],
  ['Panel', '.panel'],
  ['App box (Home)', '.app-box'],
  ['App hero', '.app-hero'],
  ['Step card', '.steps li'],
  ['Tick strip', '.privacy-strip'],
  ['Expandable row', 'details:not(.menu-group)'],
  ['Expandable row, menu size (Support, Privacy, Terms)', '.menu-group'],
  ['Note', '.note'],
  ['Small print row', '.app-details'],
  ['Code block', 'pre'],
  ["All caught up card (Couch Potato)", '.cp-rest'],
  ['Footer', '.site-footer'],
];

// ---------- 3. Measure every page in every state ----------
const WIDTHS = [['phone', 390], ['desktop', 1280]];
const THEMES = [['night', 'dark'], ['day', 'light']];
const CONTRAST = [['standard', 'no-preference'], ['more contrast', 'more']];

// Runs in the page: the allowed values, read from the tokens as the browser resolves them.
function readKit() {
  const probe = document.createElement('div');
  document.body.appendChild(probe);
  const rootStyle = getComputedStyle(document.documentElement);
  const names = [];
  for (const sheet of document.styleSheets) {
    if (!sheet.href || !sheet.href.endsWith('tokens.css')) continue;
    for (const rule of sheet.cssRules) {
      const style = rule.style || (rule.cssRules && rule.cssRules[0] && rule.cssRules[0].style);
      if (!style) continue;
      for (const n of style) if (n.startsWith('--')) names.push(n);
    }
  }
  const colours = new Set(['rgba(0, 0, 0, 0)']);
  const sizes = { space: new Set(['0px']), text: new Set(), radius: new Set(['0px']), border: new Set(['0px']) };
  const colourOf = (v) => { probe.style.color = ''; probe.style.color = v; return probe.style.color ? getComputedStyle(probe).color : null; };
  for (const n of new Set(names)) {
    const v = rootStyle.getPropertyValue(n).trim();
    if (n.startsWith('--color-') || /^--(repcharge|flow|ringlight|cp)-/.test(n)) {
      const c = colourOf(v); if (c) colours.add(c);
    }
    const px = (val) => { probe.style.width = val; const w = getComputedStyle(probe).width; probe.style.width = ''; return w; };
    if (n.startsWith('--space-')) sizes.space.add(px(v));
    if (n.startsWith('--text-')) sizes.text.add(px(v));
    if (n.startsWith('--radius-')) sizes.radius.add(px(v));
    if (['--line', '--focus', '--strip'].includes(n)) sizes.border.add(px(v));
  }
  probe.remove();
  return { colours: [...colours], space: [...sizes.space], text: [...sizes.text], radius: [...sizes.radius], border: [...sizes.border] };
}

// Runs in the page: every element's measured values, and what breaks the kit.
function measure({ kit, parts }) {
  const out = { problems: [], ids: [], parts: {} };
  const ok = (set, v) => set.includes(v);
  const colours = new Set(kit.colours);
  const L = (c) => {
    const [r, g, b] = c.match(/[\d.]+/g).map(Number).slice(0, 3).map((x) => x / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const alpha = (c) => { const m = c.match(/rgba\([^)]*,\s*([\d.]+)\)/); return m ? Number(m[1]) : 1; };
  const bgOf = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const bg = getComputedStyle(e).backgroundColor;
      if (alpha(bg) === 1) return bg;
      if (e.tagName === 'DIALOG') break;
    }
    return getComputedStyle(document.body).backgroundColor;
  };
  const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : '');
  const all = [...document.body.querySelectorAll('*')].filter((el) => !['SCRIPT', 'BR', 'STYLE'].includes(el.tagName));
  all.forEach((el, i) => { el.dataset.kitId = el.dataset.kitId || String(i); });
  for (const el of all) {
    const s = getComputedStyle(el);
    const where = name(el);
    if (el.closest('.visually-hidden')) { out.ids.push(el.dataset.kitId); continue; }
    const visible = s.display !== 'none' && s.visibility !== 'hidden' && el.getClientRects().length > 0;
    if (!visible) continue;
    out.ids.push(el.dataset.kitId);
    const bad = (what, v) => out.problems.push(`${where}: ${what} ${v}`);
    // Colours
    if (!colours.has(s.color)) bad('text colour', s.color);
    if (!colours.has(s.backgroundColor)) bad('background', s.backgroundColor);
    for (const side of ['Top', 'Right', 'Bottom', 'Left']) {
      if (s[`border${side}Style`] !== 'none' && s[`border${side}Width`] !== '0px') {
        if (!ok(kit.border, s[`border${side}Width`])) bad(`border ${side.toLowerCase()} width`, s[`border${side}Width`]);
        if (!colours.has(s[`border${side}Color`]) && s.borderImageSource === 'none') bad(`border ${side.toLowerCase()} colour`, s[`border${side}Color`]);
      }
    }
    for (const c of `${s.backgroundImage} ${s.boxShadow} ${s.borderImageSource} ${s.filter}`.match(/rgba?\([^)]*\)/g) || []) {
      if (!colours.has(c)) bad('colour in a gradient, shadow or glow', c);
    }
    // Sizes
    if (!ok(kit.text, s.fontSize)) bad('text size', s.fontSize);
    const centred = s.marginLeft === s.marginRight && s.marginLeft !== '0px';
    for (const p of ['marginTop', 'marginBottom', ...(centred ? [] : ['marginLeft', 'marginRight']), 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft']) {
      if (!ok(kit.space, s[p])) bad(p.replace(/[A-Z]/, (c) => ' ' + c.toLowerCase()), s[p]);
    }
    for (const g of ['rowGap', 'columnGap']) if (s[g] !== 'normal' && !ok(kit.space, s[g])) bad(g === 'rowGap' ? 'row gap' : 'column gap', s[g]);
    for (const r of ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius']) {
      if (!ok(kit.radius, s[r])) bad('corner', s[r]);
    }
    // The brand strip is drawn on every app hero and Home app box
    if (el.matches('.app-hero') && !/gradient/.test(s.borderImageSource)) bad('brand strip', 'missing');
    if (el.matches('.app-box') && !/gradient/.test(s.backgroundImage)) bad('brand strip', 'missing');
    // Tappable parts are at least 44 high
    if (el.matches('.button, button, summary, .site-nav a, .footer-links a, .app-box')) {
      if (el.getBoundingClientRect().height < 43.5) bad('tap target height', Math.round(el.getBoundingClientRect().height) + 'px');
    }
    // Text contrast: 4.5 to 1, or 3 to 1 for large text
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (hasText && !el.closest('[aria-hidden="true"]')) {
      const size = parseFloat(s.fontSize); const bold = Number(s.fontWeight) >= 700;
      const need = size >= 24 || (size >= 18.66 && bold) ? 3 : 4.5;
      const r = ratio(s.color, bgOf(el));
      if (r < need) bad(`contrast ${r.toFixed(2)} to 1 (needs ${need})`, `"${el.textContent.trim().slice(0, 30)}"`);
    }
  }
  for (const [part, sel] of parts) out.parts[part] = document.querySelectorAll(sel).length;
  return out;
}

// Serve the site locally so the browser can read the tokens style sheet.
import { createServer } from 'node:http';
import { extname } from 'node:path';
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html';
  try { res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }); res.end(readFileSync(join(root, path))); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch();
const seen = new Map();   // page -> Set of measured element ids
const totals = new Map(); // page -> element count
const index = {};         // part -> page -> count
let states = 0;
const spacing = {};       // part -> inside position -> value -> first page seen

for (const page of pages) {
  seen.set(page, new Set());
  for (const [wName, width] of WIDTHS) for (const [tName, scheme] of THEMES) for (const [cName, contrast] of CONTRAST) {
    const ctx = await browser.newContext({ viewport: { width, height: 844 }, colorScheme: scheme, contrast, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(base + page);
    const kit = await p.evaluate(readKit);
    totals.set(page, await p.evaluate(() => document.body.querySelectorAll('*:not(script):not(br):not(style)').length));
    const hashes = [''];
    for (const hash of hashes) for (const menu of ['closed', 'open']) {
      await p.goto('about:blank');
      await p.goto(base + page + hash);
      await p.$$eval('details', (ds) => ds.forEach((d) => { d.open = true; }));
      if (menu === 'open') { await p.click('.menu-button'); await p.waitForTimeout(50); }
      const label = `${page}${hash} (${wName}, ${tName}, ${cName}, menu ${menu})`;
      const r = await p.evaluate(measure, { kit, parts: PARTS });
      r.problems.forEach((x) => fail(`${label}: ${x}`));
      // One expandable row: every summary ends in the same › and nothing else draws a + or −
      const rows = await p.evaluate(() => {
        const bad = [];
        document.querySelectorAll('summary').forEach((el) => {
          if (getComputedStyle(el, '::after').content !== '"›"') bad.push(`expandable row "${el.textContent.trim().slice(0, 40)}" does not use the shared › arrow`);
        });
        document.querySelectorAll('body *').forEach((el) => {
          for (const pe of ['::before', '::after']) {
            const c = getComputedStyle(el, pe).content;
            if (/^"[+−-]"$/.test(c)) bad.push(`<${el.tagName.toLowerCase()} class="${el.className}"> draws its own ${c} toggle: use the expandable row`);
          }
        });
        return bad;
      });
      rows.forEach((x) => fail(`${label}: ${x}`));
      r.ids.forEach((id) => seen.get(page).add(id));
      states++;
      if (wName === 'desktop' && tName === 'night' && cName === 'standard' && menu === 'closed') {
        // Same part, same spacing on every page: a page's own rules must never reach inside a part
        const sig = await p.evaluate((parts) => {
          const out = {}, bad = [];
          const step = (el) => el.tagName.toLowerCase() + (el.classList.length ? '.' + [...el.classList].sort().join('.') : '') + (el.previousElementSibling ? '' : ':first') + (el.nextElementSibling ? '' : ':last');
          for (const [name, sel] of parts) {
            for (const part of document.querySelectorAll(sel)) {
              if (part.closest('dialog')) continue;
              const ps = getComputedStyle(part);
              const add = (key, v) => { (out[name] = out[name] || {})[key] = v; };
              add('(the part itself) padding', ps.padding);
              part.querySelectorAll('*').forEach((el) => {
                if (el.closest('dialog') !== part.closest('dialog')) return;
                const cs = getComputedStyle(el);
                if (cs.display === 'none') return;
                let path = [], n = el;
                while (n && n !== part) { path.unshift(step(n)); n = n.parentElement; }
                const key = path.join(' > ');
                add(key + ' margin', cs.margin);
                add(key + ' padding', cs.padding);
                add(key + ' text size', cs.fontSize);
                // Nothing inside a part pushes itself down from the part's top edge
                if (!el.previousElementSibling && parseFloat(cs.marginTop) > 0 && cs.display !== 'inline' && cs.position !== 'absolute') {
                  add(key + ' gap above the first line', `${cs.marginTop} (must be 0)`);
                  bad.push(`${name}: "${key}" is the first thing in its box but has a ${cs.marginTop} gap above it`);
                }
              });
            }
          }
          return { out, bad };
        }, PARTS).then((r) => { r.bad.forEach((x) => fail(`${page}: ${x}`)); return r.out; });
        for (const [part, keys] of Object.entries(sig)) for (const [key, v] of Object.entries(keys)) {
          const seenFor = ((spacing[part] = spacing[part] || {})[key] = spacing[part][key] || {});
          if (!Object.keys(seenFor).length || seenFor[v]) { seenFor[v] = seenFor[v] || page; continue; }
          const [otherV, otherPage] = Object.entries(seenFor)[0];
          fail(`${page}: ${part}: "${key}" is ${v} here but ${otherV} on ${otherPage} (a page rule is reaching inside the part)`);
          seenFor[v] = page;
        }
        for (const [part, n] of Object.entries(r.parts)) {
          if (!n) continue;
          index[part] = index[part] || {};
          index[part][page + hash] = Math.max(index[part][page + hash] || 0, n);
        }
      }
    }
    errors.forEach((e) => fail(`${page} (${wName}, ${tName}): script error: ${e}`));
    await ctx.close();
  }
  const never = totals.get(page) - seen.get(page).size;
  if (!seen.get(page).size) fail(`${page}: never measured`);
  else if (never > 0) fail(`${page}: ${never} elements were never shown in any state, so never measured`);
}

// ---------- 4. Header, menu and footer are the same on every page ----------
const shell = (html, tag) => (html.match(new RegExp(`<${tag}[\\s\\S]*?</${tag}>`)) || [''])[0]
  .replace(/ aria-current="page"/g, '').replace(/(<details class="menu-group") open/g, '$1').replace(/\s+/g, ' ');
const first = readFileSync(join(root, pages[0]), 'utf8');
for (const page of pages.slice(1)) {
  const html = readFileSync(join(root, page), 'utf8');
  for (const tag of ['header', 'footer']) {
    if (shell(html, tag) !== shell(first, tag)) fail(`${page}: its ${tag} differs from ${pages[0]}'s (copy the shared one)`);
  }
}

// ---------- 5. Old Support, Privacy and Terms links reach the app's own page ----------
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  const moves = [
    ['privacy.html#repcharge', 'repcharge-privacy.html'],
    ['support.html#holdtheflow', 'holdtheflow-support.html'],
    ['terms.html#ringlight', 'ringlight-terms.html'],
    ['privacy.html#rc-s7', 'repcharge-privacy.html#rc-s7'],
    ['terms.html#htf-s3', 'holdtheflow-terms.html#htf-s3'],
  ];
  for (const [from, to] of moves) {
    await p.goto('about:blank');
    await p.goto(base + from);
    await p.waitForURL((u) => u.href.endsWith(to), { timeout: 3000 }).catch(() => {});
    if (!p.url().endsWith(to)) fail(`old link ${from} goes to ${p.url().replace(base, '')}, not ${to}`);
  }
  await ctx.close();
}

// ---------- 6. The menu behaves ----------
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  await p.goto(base + 'index.html');
  await p.keyboard.press('Tab');
  if (!(await p.evaluate(() => document.activeElement.matches('.menu-button')))) fail('menu: the menu button is not the first thing Tab reaches');
  await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  const opened = await p.evaluate(() => [document.getElementById('site-menu').open, document.querySelector('.menu-button').getAttribute('aria-expanded'), document.activeElement.className]);
  if (!opened[0] || opened[1] !== 'true') fail('menu: Enter on the menu button does not open the drawer');
  if (!/drawer-close/.test(opened[2])) fail('menu: focus does not move into the drawer when it opens');
  await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  const closed = await p.evaluate(() => [document.getElementById('site-menu').open, document.activeElement.className]);
  if (closed[0]) fail('menu: Escape does not close the drawer');
  if (!/menu-button/.test(closed[1])) fail('menu: focus does not go back to the menu button after closing');
  await p.click('.menu-button'); await p.waitForTimeout(300);
  await p.mouse.click(380, 400); await p.waitForTimeout(400);
  if (await p.evaluate(() => document.getElementById('site-menu').open)) fail('menu: tapping the dimmed page does not close the drawer');
  await ctx.close();
}
await browser.close();
server.close();

// ---------- 7. The index ----------
const lines = ['# Kit index', '', 'Generated by `node scripts/check-kit.mjs`. Do not edit by hand.', '',
  'Every kit part, and the pages that use it (count on the page). The header, menu and footer are on every page.', '',
  '| Part | Used on |', '| --- | --- |'];
for (const [part] of PARTS) {
  const used = index[part] ? Object.entries(index[part]).map(([pg, n]) => `${pg} (${n})`).join(', ') : 'not used yet';
  lines.push(`| ${part} | ${used} |`);
}
writeFileSync(join(root, 'KIT-INDEX.md'), lines.join('\n') + '\n');

const measured = [...seen.values()].reduce((a, s) => a + s.size, 0);
console.log(`Measured ${pages.length} pages in ${states} states (${WIDTHS.length} widths x ${THEMES.length} themes x ${CONTRAST.length} contrast settings x menu closed and open): ${measured} elements.`);
if (problems.length) {
  const unique = [...new Set(problems)];
  console.log(`\nKit check FAILED: ${unique.length} problems\n`);
  unique.slice(0, 5000).forEach((x) => console.log('- ' + x));
  if (unique.length > 400) console.log(`... and ${unique.length - 400} more`);
  process.exit(1);
}
console.log('Kit check passed. KIT-INDEX.md written.');
