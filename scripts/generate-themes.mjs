import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { THEMES } from '../src/data/themes.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = join(__dirname, '..', 'public');
const OUT_DIR = join(PUBLIC_DIR, 'themes');

/**
 * Dependency-free CSS minifier. It removes comments, collapses whitespace and
 * drops optional spaces around { } ; , > and : while keeping spaces inside
 * strings and around calc() operators and descendant combinators.
 */
function minifyCss(css) {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const removable = new Set(['{', '}', ';', ',', '>', ':']);
  let out = '';
  let pendingSpace = false;
  let quote = null;

  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i];
    if (quote) {
      out += ch;
      if (ch === '\\') {
        out += source[i + 1] ?? '';
        i += 1;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      if (pendingSpace && out && !removable.has(out[out.length - 1])) out += ' ';
      pendingSpace = false;
      quote = ch;
      out += ch;
      continue;
    }
    if (/\s/.test(ch)) {
      pendingSpace = true;
      continue;
    }
    if (removable.has(ch)) {
      pendingSpace = false;
      if (ch === '}' && out.endsWith(';')) out = out.slice(0, -1);
      out += ch;
      continue;
    }
    if (pendingSpace && out) {
      const prev = out[out.length - 1];
      if (!removable.has(prev)) out += ' ';
    }
    pendingSpace = false;
    out += ch;
  }

  return out.trim();
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

const rgba = (hex, alpha) => {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

function luminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const channel = (value) => {
    const v = value / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function textureFor(texture, p, light) {
  const textA = light ? 0.12 : 0.14;
  const accentA = light ? 0.1 : 0.12;
  const accent2A = light ? 0.09 : 0.1;
  const starA = light ? 0.28 : 0.55;
  switch (texture) {
    case 'dots':
      return {
        image: `radial-gradient(circle at 1px 1px, ${rgba(p.text, textA)} 1px, transparent 1.7px)`,
        size: '22px 22px',
      };
    case 'grid':
      return {
        image: `linear-gradient(${rgba(p.text, light ? 0.065 : 0.07)} 1px, transparent 1px), linear-gradient(90deg, ${rgba(p.text, light ? 0.065 : 0.07)} 1px, transparent 1px)`,
        size: '46px 46px',
      };
    case 'contour':
      return {
        image: `repeating-radial-gradient(circle at 84% 10%, transparent 0 28px, ${rgba(p.accent, accentA)} 29px 30px, transparent 31px 58px)`,
        size: 'auto',
      };
    case 'stars':
      return {
        image: `radial-gradient(circle at 20% 30%, ${rgba(p.text, starA)} 0 1.2px, transparent 1.8px), radial-gradient(circle at 72% 14%, ${rgba(p.text, starA)} 0 1px, transparent 1.6px), radial-gradient(circle at 44% 74%, ${rgba(p.accent2, starA)} 0 1.3px, transparent 2px), radial-gradient(circle at 86% 62%, ${rgba(p.text, starA * 0.7)} 0 1px, transparent 1.6px), radial-gradient(circle at 8% 88%, ${rgba(p.text, starA * 0.6)} 0 1.1px, transparent 1.7px)`,
        size: '280px 280px',
      };
    case 'stripes':
      return {
        image: `repeating-linear-gradient(135deg, transparent 0 19px, ${rgba(p.accent, accentA)} 20px 21px)`,
        size: 'auto',
      };
    case 'waves':
      return {
        image: `repeating-radial-gradient(circle at 50% 118%, transparent 0 38px, ${rgba(p.accent, accentA)} 39px 40px, transparent 41px 78px)`,
        size: 'auto',
      };
    default:
      return { image: 'none', size: 'auto' };
  }
}

function navVariant(nav) {
  switch (nav) {
    case 'pill':
      return `
html {
  --nav-link-radius: 999px;
  --nav-active-bg: var(--accent);
  --nav-active-color: var(--on-accent);
  --nav-active-underline: transparent;
}
body > header > nav a, body > header > nav summary, body > aside nav a, body > aside nav summary { border-radius: 999px; }
`;
    case 'block':
      return `
html {
  --nav-link-radius: 0rem;
  --nav-active-bg: var(--accent);
  --nav-active-color: var(--on-accent);
  --nav-active-underline: transparent;
}
body > header > nav a, body > header > nav summary, body > aside nav a, body > aside nav summary { border-radius: 0; }
body > header > nav a mark, body > aside nav a mark { padding: .18em .45em; }
`;
    case 'bracket':
      return `
html {
  --nav-active-bg: transparent;
  --nav-active-color: var(--accent);
  --nav-active-underline: transparent;
}
body > header > nav a:has(mark), body > aside nav a:has(mark) { color: var(--accent); }
body > header > nav a:has(mark)::before, body > aside nav a:has(mark)::before { content: "["; margin-right: -.12rem; opacity: .72; }
body > header > nav a:has(mark)::after, body > aside nav a:has(mark)::after { content: "]"; margin-left: -.12rem; opacity: .72; }
`;
    case 'glow':
      return `
html {
  --nav-link-radius: 999px;
  --nav-active-bg: var(--accent);
  --nav-active-color: var(--on-accent);
  --nav-active-underline: transparent;
}
body > header > nav a mark, body > aside nav a mark { box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 70%, transparent); }
`;
    case 'ribbon':
      return `
html {
  --nav-link-radius: .2rem;
  --nav-active-bg: var(--accent);
  --nav-active-color: var(--on-accent);
  --nav-active-underline: transparent;
}
body > header > nav a mark, body > aside nav a mark {
  background: linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 68%, var(--accent-2)));
  box-shadow: none;
}
`;
    case 'stamp':
      return `
html {
  --nav-active-bg: transparent;
  --nav-active-color: var(--accent);
  --nav-active-underline: transparent;
}
body > header > nav a mark, body > aside nav a mark {
  border: 1px solid var(--accent);
  padding: .08em .38em;
  box-shadow: none;
}
`;
    case 'ticket':
      return `
html {
  --nav-link-radius: .15rem;
  --nav-active-bg: var(--surface-2);
  --nav-active-color: var(--accent);
  --nav-active-underline: var(--accent);
}
body > header > nav a, body > header > nav summary, body > aside nav a, body > aside nav summary {
  border: 1px dashed color-mix(in srgb, var(--line) 86%, transparent);
}
body > header > nav a:hover, body > header > nav summary:hover, body > aside nav a:hover, body > aside nav summary:hover {
  border-color: var(--accent);
}
`;
    default:
      return '';
  }
}

function cardVariant(card) {
  switch (card) {
    case 'flat':
      return `html { --card-shadow: none; }\n`;
    case 'raised':
      return `html { --card-shadow: var(--shadow-hard); }\n`;
    case 'glass':
      return `
html {
  --card-bg: color-mix(in srgb, var(--surface) 70%, transparent);
  --card-shadow: var(--shadow-soft);
}
article {
  backdrop-filter: blur(16px) saturate(1.15);
  -webkit-backdrop-filter: blur(16px) saturate(1.15);
}
`;
    case 'cut':
      return `
html {
  --card-bg: var(--surface-2);
  --card-radius: 0;
  --card-clip: polygon(0 0, calc(100% - 1.5rem) 0, 100% 1.5rem, 100% 100%, 1.5rem 100%, 0 calc(100% - 1.5rem));
  --card-shadow: none;
}
article { background-image: linear-gradient(135deg, transparent calc(100% - 1.55rem), var(--accent) 0); }
`;
    case 'ticket':
      return `
html { --card-border: var(--border-w) dashed var(--line); }
article::before, article::after {
  content: "";
  position: absolute;
  top: 50%;
  width: 1.15rem;
  height: 1.15rem;
  border-radius: 50%;
  background: var(--bg);
  transform: translateY(-50%);
}
article::before { left: -.58rem; }
article::after { right: -.58rem; }
`;
    case 'double':
      return `
article {
  outline: 1px solid color-mix(in srgb, var(--line) 86%, transparent);
  outline-offset: -.42rem;
}
`;
    case 'neon':
      return `
html {
  --card-bg: color-mix(in srgb, var(--surface) 86%, var(--accent) 14%);
  --card-border: 1px solid color-mix(in srgb, var(--accent) 65%, var(--line));
  --card-shadow: 0 0 0 1px color-mix(in srgb, var(--accent) 26%, transparent), 0 0 34px color-mix(in srgb, var(--accent) 22%, transparent);
}
article:hover {
  box-shadow: 0 0 0 1px var(--accent), 0 0 44px color-mix(in srgb, var(--accent) 34%, transparent);
}
`;
    case 'panel':
      return `
html { --card-bg: var(--surface-2); --card-shadow: none; }
article { border-top: .38rem solid var(--accent); }
`;
    case 'ledger':
      return `
html { --card-shadow: none; }
article { border-left: .5rem solid var(--accent); }
`;
    default:
      return '';
  }
}

function buildCss(theme) {
  const p = theme.palette;
  const s = theme.style;
  const light = luminance(p.bg) > 0.42;
  const pattern = textureFor(s.texture, p, light);
  const glow = light
    ? `radial-gradient(55rem 38rem at 8% -8%, ${rgba(p.accent, 0.12)}, transparent 60%), radial-gradient(46rem 32rem at 100% 12%, ${rgba(p.accent2, 0.11)}, transparent 58%)`
    : `radial-gradient(55rem 38rem at 8% -8%, ${rgba(p.accent, 0.18)}, transparent 60%), radial-gradient(46rem 32rem at 100% 12%, ${rgba(p.accent2, 0.13)}, transparent 58%)`;

  const softShadow =
    s.shadow === 'hard'
      ? `7px 7px 0 ${rgba(p.accent, light ? 0.3 : 0.38)}`
      : s.shadow === 'glow'
        ? `0 0 36px ${rgba(p.accent, light ? 0.22 : 0.28)}`
        : s.shadow === 'none'
          ? 'none'
          : light
            ? '0 18px 42px rgba(40, 28, 16, .13)'
            : '0 20px 48px rgba(0, 0, 0, .34)';
  const hardShadow = s.shadow === 'none' ? 'none' : `6px 6px 0 ${rgba(p.accent, light ? 0.42 : 0.5)}`;

  return `/*! 1 Click Themes Factory — ${theme.name} (${theme.region}) | MIT License | see LICENSE */
/* Palette, typography, shape, texture and motif tokens live on html.
   Every rule below targets semantic HTML tags, never classes, IDs or attributes. */

html {
  --bg: ${p.bg};
  --surface: ${p.surface};
  --surface-2: ${p.surface2};
  --text: ${p.text};
  --muted: ${p.muted};
  --accent: ${p.accent};
  --accent-2: ${p.accent2};
  --line: ${p.line};
  --on-accent: ${p.onAccent};

  --font-display: ${theme.fonts.display};
  --font-body: ${theme.fonts.body};
  --font-accent: ${theme.fonts.accent};
  --display-weight: ${s.weight};
  --display-case: ${s.display};
  --display-tracking: ${s.tracking};

  --radius: ${s.radius};
  --radius-sm: ${s.r2};
  --border-w: ${s.border.split(' ')[0]};
  --border-style: ${s.border.split(' ').slice(1).join(' ') || 'solid'};

  --shadow-soft: ${softShadow};
  --shadow-hard: ${hardShadow};
  --pattern: ${pattern.image};
  --pattern-size: ${pattern.size};
  --glow: ${glow};

  --card-bg: var(--surface);
  --card-border: var(--border-w) var(--border-style) var(--line);
  --card-radius: var(--radius);
  --card-shadow: var(--shadow-soft);
  --card-clip: none;

  --nav-link-radius: var(--radius-sm);
  --nav-active-bg: transparent;
  --nav-active-color: var(--accent);
  --nav-active-underline: var(--accent);

  --map-water: color-mix(in srgb, var(--bg) 72%, var(--surface) 28%);
  --map-land: color-mix(in srgb, var(--surface-2) 82%, var(--accent) 18%);
  --map-land-2: color-mix(in srgb, var(--surface-2) 68%, var(--accent-2) 32%);
  --map-stroke: color-mix(in srgb, var(--bg) 58%, var(--line) 42%);
  --map-grid: color-mix(in srgb, var(--text) 13%, transparent);

  min-height: 100%;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
  color-scheme: ${light ? 'light' : 'dark'};
}

html, body, header, nav, main, aside, footer, section, article, figure, figcaption, h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, table, caption, thead, tbody, tfoot, tr, th, td, form, label, fieldset, legend, details, summary, button, input, select, option, optgroup, textarea, a, strong, em, small, span, mark, b, i, svg, path, circle, rect, polygon, polyline, line, text, g {
  box-sizing: border-box;
}

body, header, nav, main, aside, footer, section, article, figure, figcaption, h1, h2, h3, h4, p, ul, ol, li, table, caption, thead, tbody, tfoot, tr, th, td, form, label, fieldset, legend, details, summary, button, input, select, textarea {
  margin: 0;
  padding: 0;
}

ul, ol { list-style: none; }
table { border-collapse: collapse; border-spacing: 0; }
svg { max-width: 100%; }
img { max-width: 100%; height: auto; }

body {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--bg);
  background-image: var(--pattern), var(--glow);
  background-size: var(--pattern-size), auto;
  background-attachment: fixed;
  color: var(--text);
  font-family: var(--font-body);
  line-height: 1.6;
  overflow-x: hidden;
}

body > main { flex: 1 0 auto; perspective: 1500px; }

::selection { background: var(--accent); color: var(--on-accent); }

h1, h2, h3, h4 {
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  line-height: .96;
  letter-spacing: var(--display-tracking);
  text-transform: var(--display-case);
  color: var(--text);
  text-wrap: balance;
}
h1 { font-size: clamp(2.8rem, 6.4vw, 5.8rem); }
h2 { font-size: clamp(1.65rem, 3.1vw, 2.7rem); line-height: 1.02; }
h3 { font-size: clamp(1.15rem, 1.8vw, 1.55rem); line-height: 1.06; }
h4 { font-size: 1rem; }
p { max-width: 68ch; color: var(--muted); line-height: 1.65; }
strong, b { font-weight: 700; }
small { font-size: .78rem; }
em, i { font-style: normal; }

mark {
  display: inline-block;
  background: var(--accent);
  color: var(--on-accent);
  padding: .14em .5em;
  border-radius: var(--radius-sm);
  font-family: var(--font-accent);
  font-size: .7em;
  font-weight: 600;
  letter-spacing: .08em;
  line-height: 1.2;
  text-transform: uppercase;
}

a {
  color: var(--accent);
  text-decoration-thickness: .08em;
  text-underline-offset: .18em;
  transition: color .2s ease, background-color .2s ease, border-color .2s ease, transform .2s ease;
}
a:hover { color: var(--accent-2); }

a:focus-visible, button:focus-visible, summary:focus-visible, select:focus-visible, input:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}

/* ── Shared header and theme controls ───────────────────────────────────── */

body > header {
  position: sticky;
  top: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .7rem 1.25rem;
  flex-wrap: wrap;
  min-height: 4.6rem;
  padding: .7rem clamp(1rem, 3vw, 2.5rem);
  background: color-mix(in srgb, var(--bg) 86%, transparent);
  backdrop-filter: blur(18px) saturate(1.2);
  -webkit-backdrop-filter: blur(18px) saturate(1.2);
  border-bottom: var(--border-w) var(--border-style) var(--line);
}

body > header > a {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  color: var(--text);
  font-family: var(--font-display);
  font-size: clamp(1.05rem, 1.6vw, 1.35rem);
  font-weight: var(--display-weight);
  letter-spacing: var(--display-tracking);
  line-height: 1;
  text-decoration: none;
  text-transform: var(--display-case);
  white-space: nowrap;
}
body > header > a::before {
  content: "";
  display: inline-block;
  width: .64rem;
  height: .64rem;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 22%, transparent);
  flex: none;
}
body > header > a span {
  color: var(--accent);
  font-family: var(--font-accent);
  font-size: .56em;
  font-weight: 500;
  letter-spacing: .16em;
  text-transform: uppercase;
}

body > header > section {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: .45rem;
  flex-wrap: wrap;
}
body > header label {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  color: var(--muted);
  font-family: var(--font-accent);
  font-size: .66rem;
  font-weight: 600;
  letter-spacing: .12em;
  text-transform: uppercase;
}

select {
  appearance: none;
  -webkit-appearance: none;
  max-width: 11.5rem;
  padding: .5rem 1.9rem .5rem .7rem;
  background-color: var(--surface);
  background-image: linear-gradient(45deg, transparent 50%, var(--accent) 50%), linear-gradient(135deg, var(--accent) 50%, transparent 50%);
  background-position: calc(100% - 15px) 50%, calc(100% - 10px) 50%;
  background-size: 5px 5px, 5px 5px;
  background-repeat: no-repeat;
  color: var(--text);
  border: var(--border-w) var(--border-style) var(--line);
  border-radius: var(--radius-sm);
  font-family: var(--font-body);
  font-size: .84rem;
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  transition: border-color .2s ease, box-shadow .2s ease;
}
select:hover { border-color: var(--accent); }
option { background: var(--surface); color: var(--text); }
optgroup { background: var(--surface); color: var(--accent); font-family: var(--font-accent); }

button {
  appearance: none;
  -webkit-appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .4rem;
  padding: .58rem .85rem;
  background: var(--accent);
  color: var(--on-accent);
  border: var(--border-w) solid transparent;
  border-radius: var(--radius-sm);
  font-family: var(--font-accent);
  font-size: .67rem;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: .09em;
  text-align: center;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform .2s ease, background-color .2s ease, color .2s ease, border-color .2s ease, box-shadow .2s ease;
}
button:hover {
  background: var(--text);
  color: var(--bg);
  border-color: var(--text);
  transform: translateY(-1px);
}
button:active { transform: translateY(0); }

/* ── Shared navigation: horizontal top menu ─────────────────────────────── */

body > header > nav {
  flex: 1 1 26rem;
  display: flex;
  justify-content: center;
  min-width: 0;
}
body > header > nav > ul {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: .1rem .18rem;
}
body > header > nav li { position: relative; }
body > header > nav a, body > header > nav summary {
  display: flex;
  align-items: center;
  gap: .3rem;
  padding: .46rem .62rem;
  color: var(--text);
  border: 1px solid transparent;
  border-radius: var(--nav-link-radius);
  font-family: var(--font-accent);
  font-size: .69rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: .07em;
  text-decoration: none;
  text-transform: uppercase;
  white-space: nowrap;
  cursor: pointer;
  transition: color .2s ease, background-color .2s ease, border-color .2s ease;
}
body > header > nav a:hover, body > header > nav summary:hover {
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}
body > header > nav summary { list-style: none; }
body > header > nav summary::-webkit-details-marker { display: none; }
body > header > nav summary::after { content: "▾"; font-size: .82em; opacity: .7; }

body > header > nav a mark, body > aside nav a mark {
  padding: .16em .4em;
  background: var(--nav-active-bg);
  color: var(--nav-active-color);
  border-radius: 0;
  box-shadow: inset 0 -2px 0 var(--nav-active-underline);
  font: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  text-transform: inherit;
}

body > header > nav details > ul {
  position: absolute;
  top: calc(100% + .55rem);
  left: 0;
  z-index: 70;
  min-width: 13rem;
  display: grid;
  gap: .12rem;
  padding: .45rem;
  background: var(--surface);
  border: var(--border-w) var(--border-style) var(--line);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-soft);
}
body > header > nav details ul a, body > header > nav details ul summary {
  justify-content: space-between;
  width: 100%;
  padding: .5rem .65rem;
  font-family: var(--font-body);
  font-size: .82rem;
  font-weight: 500;
  letter-spacing: .01em;
  text-transform: none;
}
body > header > nav details details > ul {
  position: static;
  min-width: 0;
  margin: .15rem 0 .25rem .5rem;
  padding: .2rem 0 .2rem .55rem;
  background: transparent;
  border: 0;
  border-left: 2px solid var(--line);
  border-radius: 0;
  box-shadow: none;
}

/* ── Shared navigation: vertical multilevel sidebar ─────────────────────── */

body > aside {
  padding: 1.4rem 1.05rem 2rem;
  background: var(--surface);
  border-right: var(--border-w) var(--border-style) var(--line);
}
body > aside > h2 {
  margin-bottom: .9rem;
  color: var(--accent);
  font-size: 1.2rem;
}
body > aside > p {
  margin-top: 1.4rem;
  color: var(--muted);
  font-family: var(--font-accent);
  font-size: .63rem;
  letter-spacing: .12em;
  text-transform: uppercase;
}
body > aside nav > ul { display: grid; gap: .12rem; }
body > aside nav ul ul {
  display: grid;
  gap: .08rem;
  margin: .12rem 0 .3rem .55rem;
  padding-left: .65rem;
  border-left: 2px solid var(--line);
}
body > aside nav a, body > aside nav summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .5rem;
  padding: .55rem .62rem;
  color: var(--text);
  border: 1px solid transparent;
  border-radius: var(--nav-link-radius);
  font-family: var(--font-accent);
  font-size: .72rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: .06em;
  text-decoration: none;
  text-transform: uppercase;
  cursor: pointer;
  transition: color .2s ease, background-color .2s ease, border-color .2s ease;
}
body > aside nav a:hover, body > aside nav summary:hover {
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}
body > aside nav summary { list-style: none; }
body > aside nav summary::-webkit-details-marker { display: none; }
body > aside nav summary::after { content: "＋"; font-size: .8em; opacity: .7; }
body > aside nav ul ul a, body > aside nav ul ul summary {
  padding: .42rem .55rem;
  font-family: var(--font-body);
  font-size: .83rem;
  font-weight: 500;
  letter-spacing: .01em;
  text-transform: none;
}

/* ── Main page layouts ──────────────────────────────────────────────────── */

main > section {
  width: min(1480px, 100%);
  min-height: calc(100svh - 4.6rem);
  margin: 0 auto;
  padding: clamp(1.75rem, 4vw, 4.25rem) clamp(1.1rem, 4vw, 4rem);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(1.5rem, 3vw, 3rem);
}

/* Home: full-viewport landing page with a row of cards near the bottom. */
main > section:has(> figure):has(> section > ul) {
  display: grid;
  grid-template-columns: minmax(0, 1.04fr) minmax(0, .96fr);
  grid-template-rows: 1fr auto;
  align-items: center;
  justify-content: initial;
  column-gap: clamp(1rem, 3vw, 3rem);
  row-gap: clamp(1.4rem, 2.8vw, 2.5rem);
  min-height: calc(100svh - 4.6rem);
}
main > section:has(> figure):has(> section > ul) > header { grid-column: 1; grid-row: 1; align-self: center; }
main > section:has(> figure):has(> section > ul) > figure { grid-column: 2; grid-row: 1; align-self: center; }
main > section:has(> figure):has(> section > ul) > section { grid-column: 1 / -1; grid-row: 2; align-self: end; }

main > section > header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: .8rem;
  max-width: 76rem;
}
main > section > header > p:first-child {
  color: var(--accent);
  font-family: var(--font-accent);
  font-size: .68rem;
  font-weight: 600;
  letter-spacing: .16em;
  line-height: 1.4;
  text-transform: uppercase;
}
main > section > header > h1 { max-width: 14ch; overflow-wrap: anywhere; text-wrap: balance; }
main > section:has(> figure):has(> section > ul) > header > h1 { max-width: 100%; font-size: clamp(3.4rem, 9.4vw, 9rem); line-height: .88; }
main > section > header > p { max-width: 62ch; font-size: clamp(.95rem, 1.1vw, 1.08rem); }

main > section > header > p:has(> a) {
  display: flex;
  flex-wrap: wrap;
  gap: .65rem;
  margin-top: .35rem;
}
main > section > header > p a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: .78rem 1.05rem;
  background: var(--accent);
  color: var(--on-accent);
  border: var(--border-w) solid var(--accent);
  border-radius: var(--radius-sm);
  font-family: var(--font-accent);
  font-size: .69rem;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: .1em;
  text-decoration: none;
  text-transform: uppercase;
}
main > section > header > p a:hover {
  background: var(--text);
  border-color: var(--text);
  color: var(--bg);
}
main > section > header > p a + a {
  background: transparent;
  color: var(--text);
  border-color: var(--line);
}
main > section > header > p a + a:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--on-accent);
}

/* ── Artwork figures ────────────────────────────────────────────────────── */

figure { position: relative; }
main > section > figure { display: flex; flex-direction: column; gap: .85rem; }
main > section > figure > svg {
  display: block;
  width: 100%;
  height: auto;
  color: var(--accent);
  overflow: visible;
}
main > section:has(> section > ul) > figure > svg { max-height: 52svh; }
figure > figcaption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .65rem 1rem;
  flex-wrap: wrap;
  padding-top: .45rem;
  color: var(--muted);
  border-top: 1px solid var(--line);
  font-family: var(--font-accent);
  font-size: .66rem;
  letter-spacing: .1em;
  line-height: 1.4;
  text-transform: uppercase;
}
figure > figcaption strong { color: var(--text); font-weight: 600; }
figure > figcaption nav { display: flex; flex-wrap: wrap; gap: .4rem; }
figure > figcaption button { padding: .42rem .65rem; font-size: .6rem; }

figure:has(> figcaption > nav) { display: flex; flex-direction: column; gap: .75rem; }
figure:has(> figcaption > nav) > svg {
  background: var(--map-water);
  border: var(--border-w) var(--border-style) var(--line);
  border-radius: var(--radius);
  box-shadow: var(--card-shadow);
  overflow: hidden;
}
figure:has(> figcaption > nav) > figcaption { padding: .7rem .15rem 0; }
figure:has(> figcaption > nav) svg g { cursor: pointer; }
figure:has(> figcaption > nav) svg g:focus-visible {
  outline: none;
  filter: drop-shadow(0 0 5px var(--accent));
}

/* ── Card rows and dashboard cards ──────────────────────────────────────── */

main > section > section { display: flex; flex-direction: column; gap: 1rem; min-width: 0; }
main > section > section > header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: .45rem 1.5rem;
  flex-wrap: wrap;
}
main > section > section > header > h2 { max-width: 22ch; }
main > section > section > header > p { max-width: 52ch; font-size: .9rem; }
main > section > section > header > p mark { font-size: .82em; }

main > section > section > ul {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(.7rem, 1.3vw, 1.15rem);
  align-items: stretch;
}
main > section > section:has(> ul > li:nth-child(5)) > ul { grid-template-columns: repeat(3, minmax(0, 1fr)); }
main > section > section:has(> ul > li:nth-child(2):last-child) > ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
main > section > section:has(> ul > li:nth-child(3):last-child) > ul { grid-template-columns: repeat(3, minmax(0, 1fr)); }
main > section > section > ul > li { display: flex; min-width: 0; }
main > section > section > ul > li > article { flex: 1; min-width: 0; }

article {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: .5rem;
  padding: clamp(1rem, 1.55vw, 1.35rem);
  background: var(--card-bg);
  border: var(--card-border);
  border-radius: var(--card-radius);
  box-shadow: var(--card-shadow);
  clip-path: var(--card-clip, none);
  color: var(--text);
  transform-style: preserve-3d;
  transition: transform .35s cubic-bezier(.2, .7, .2, 1), box-shadow .35s ease, border-color .35s ease;
}
article > span {
  color: var(--accent);
  font-family: var(--font-accent);
  font-size: .63rem;
  font-weight: 600;
  letter-spacing: .14em;
  line-height: 1.2;
  text-transform: uppercase;
}
article > h3 { font-size: clamp(1.2rem, 1.6vw, 1.5rem); }
article > p { flex: 1; color: var(--muted); font-size: .87rem; line-height: 1.55; }
article > a {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: .35rem;
  margin-top: .25rem;
  padding-bottom: .12rem;
  color: var(--accent);
  border-bottom: 1px solid currentColor;
  font-family: var(--font-accent);
  font-size: .66rem;
  font-weight: 600;
  letter-spacing: .08em;
  line-height: 1.25;
  text-decoration: none;
  text-transform: uppercase;
}
article > a::after { content: "→"; }
article > a:hover { color: var(--accent-2); }
article > footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .55rem;
  margin-top: auto;
  padding-top: .25rem;
}
article > footer button { padding: .56rem .75rem; font-size: .63rem; }
article > footer a {
  color: var(--accent);
  border-bottom: 1px solid currentColor;
  font-family: var(--font-accent);
  font-size: .66rem;
  font-weight: 600;
  letter-spacing: .08em;
  line-height: 1.25;
  text-decoration: none;
  text-transform: uppercase;
}
article > footer a:hover { color: var(--accent-2); }

article > button {
  all: unset;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: .42rem;
  width: 100%;
  height: 100%;
  color: inherit;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
}
article > button:hover {
  background: transparent;
  color: inherit;
  border-color: transparent;
  transform: none;
}
article > button:focus-visible { outline: 3px solid var(--accent); outline-offset: 4px; border-radius: var(--radius-sm); }
article > button > span {
  color: var(--accent);
  font-family: var(--font-accent);
  font-size: .63rem;
  font-weight: 600;
  letter-spacing: .14em;
  line-height: 1.2;
  text-transform: uppercase;
}
article > button > strong {
  color: var(--text);
  font-family: var(--font-display);
  font-size: clamp(1.2rem, 1.6vw, 1.55rem);
  font-weight: var(--display-weight);
  line-height: 1.02;
  letter-spacing: var(--display-tracking);
  text-transform: var(--display-case);
}
article > button > b {
  color: var(--accent);
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 2.7vw, 2.65rem);
  font-weight: var(--display-weight);
  line-height: .9;
  letter-spacing: -.02em;
}
article > button > small {
  color: var(--muted);
  font-family: var(--font-accent);
  font-size: .63rem;
  letter-spacing: .06em;
  line-height: 1.35;
  text-transform: uppercase;
}
article > button > em { color: var(--muted); font-size: .82rem; line-height: 1.45; }
article > button > mark { margin-top: auto; }
article > button > small:last-child { margin-top: auto; color: var(--accent); }

/* ── Data tables ────────────────────────────────────────────────────────── */

main > section > section:has(> table) {
  padding: clamp(.85rem, 1.7vw, 1.45rem);
  background: var(--surface);
  border: var(--border-w) var(--border-style) var(--line);
  border-radius: var(--radius);
  box-shadow: var(--card-shadow);
  overflow-x: auto;
}
table { width: 100%; min-width: 780px; font-size: .87rem; }
caption {
  caption-side: top;
  padding: .1rem 0 .85rem;
  color: var(--muted);
  font-family: var(--font-accent);
  font-size: .64rem;
  letter-spacing: .12em;
  text-align: left;
  text-transform: uppercase;
}
thead { background: color-mix(in srgb, var(--accent) 13%, var(--surface-2)); }
th {
  padding: .7rem .8rem;
  color: var(--text);
  border-bottom: var(--border-w) var(--border-style) var(--line);
  font-family: var(--font-accent);
  font-size: .64rem;
  font-weight: 600;
  letter-spacing: .1em;
  text-align: left;
  text-transform: uppercase;
  white-space: nowrap;
}
td {
  padding: .72rem .8rem;
  color: var(--muted);
  border-bottom: 1px solid color-mix(in srgb, var(--line) 72%, transparent);
  line-height: 1.45;
  vertical-align: middle;
  white-space: nowrap;
}
tbody tr { transition: background-color .2s ease; }
tbody tr:hover { background: color-mix(in srgb, var(--accent) 8%, transparent); }
tbody td:first-child { color: var(--text); }
tbody td strong { color: var(--text); font-weight: 700; }
tbody td b { color: var(--accent); font-family: var(--font-accent); font-weight: 600; }
tbody td em {
  color: var(--accent-2);
  font-family: var(--font-accent);
  font-size: .65rem;
  font-weight: 600;
  letter-spacing: .06em;
  text-transform: uppercase;
}
tfoot td {
  padding: .85rem .8rem .15rem;
  color: var(--muted);
  border-bottom: 0;
  font-family: var(--font-accent);
  font-size: .66rem;
  letter-spacing: .06em;
  text-transform: uppercase;
}
tfoot strong { color: var(--accent); }
td button { padding: .45rem .6rem; font-size: .58rem; letter-spacing: .06em; }
td button + a, td a + button, td button + button, td a + a, td button + small, td a + small { margin-left: .45rem; }
td a {
  color: var(--accent);
  border-bottom: 1px solid currentColor;
  font-family: var(--font-accent);
  font-size: .64rem;
  font-weight: 600;
  letter-spacing: .06em;
  text-decoration: none;
  text-transform: uppercase;
  white-space: nowrap;
}
td a:hover { color: var(--accent-2); }
td code {
  padding: 0;
  background: none;
  border: 0;
  color: var(--accent);
  font-family: var(--font-accent);
  font-size: .78em;
  font-weight: 600;
  letter-spacing: .02em;
}

/* ── Documentation, code snippets and resource cards ────────────────────── */

p code, li code, dt code, dd code, summary code, caption code, figcaption code {
  padding: .1em .4em;
  background: color-mix(in srgb, var(--accent) 13%, var(--surface-2));
  border: 1px solid color-mix(in srgb, var(--line) 72%, transparent);
  border-radius: var(--radius-sm);
  color: var(--text);
  font-family: var(--font-accent);
  font-size: .84em;
  overflow-wrap: anywhere;
}
pre {
  max-width: 100%;
  margin: 0;
  padding: .85rem .95rem;
  background: color-mix(in srgb, var(--bg) 74%, var(--surface) 26%);
  border: var(--border-w) var(--border-style) var(--line);
  border-radius: var(--radius-sm);
  color: var(--text);
  font-family: var(--font-accent);
  font-size: .72rem;
  line-height: 1.7;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  overflow-x: auto;
  tab-size: 2;
}
pre code {
  padding: 0;
  background: none;
  border: 0;
  color: inherit;
  font: inherit;
  white-space: inherit;
  overflow-wrap: inherit;
}
article > pre { flex: 0 0 auto; margin-top: .2rem; }
article:has(> pre) > p { flex: 0 0 auto; }
button:disabled { opacity: .68; cursor: progress; }

/* ── Footer ─────────────────────────────────────────────────────────────── */

body > footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .45rem 2rem;
  flex-wrap: wrap;
  padding: 1.25rem clamp(1rem, 3vw, 2.5rem);
  background: color-mix(in srgb, var(--bg) 82%, var(--surface) 18%);
  border-top: var(--border-w) var(--border-style) var(--line);
}
body > footer p {
  max-width: none;
  color: var(--muted);
  font-family: var(--font-accent);
  font-size: .64rem;
  letter-spacing: .08em;
  line-height: 1.5;
  text-transform: uppercase;
}
body > footer strong { color: var(--text); }
body > footer nav { display: flex; flex-wrap: wrap; align-items: center; gap: .35rem 1.1rem; }
body > footer nav a {
  color: var(--accent);
  border-bottom: 1px solid currentColor;
  font-family: var(--font-accent);
  font-size: .64rem;
  font-weight: 600;
  letter-spacing: .08em;
  line-height: 1.4;
  text-decoration: none;
  text-transform: uppercase;
}
body > footer nav a:hover { color: var(--accent-2); }

/* ── Sidebar grid layout ────────────────────────────────────────────────── */

@media (min-width: 961px) {
  body:has(> aside) {
    display: grid;
    grid-template-columns: 18.5rem minmax(0, 1fr);
    grid-template-rows: auto 1fr auto;
  }
  body:has(> aside) > header { grid-column: 1 / -1; position: relative; }
  body:has(> aside) > aside {
    grid-column: 1;
    grid-row: 2 / 4;
    position: sticky;
    top: 0;
    align-self: start;
    max-height: 100vh;
    min-height: 0;
    overflow-y: auto;
  }
  body:has(> aside) > main { grid-column: 2; grid-row: 2; }
  body:has(> aside) > footer { grid-column: 2; grid-row: 3; }
}

/* ── Theme-specific rhythm, depth and motion ────────────────────────────── */

${navVariant(s.nav)}${cardVariant(s.card)}
main > section:has(> figure):has(> section > ul) > figure > svg {
  transform: perspective(1100px) rotateY(-6deg) rotateX(2deg) rotateZ(-1deg);
  filter: drop-shadow(0 26px 34px ${rgba(p.bg, light ? 0.18 : 0.4)});
  transition: transform .7s cubic-bezier(.2, .7, .2, 1), filter .7s ease;
}
main > section:has(> figure):has(> section > ul) > figure:hover > svg {
  transform: perspective(1100px) rotateY(0deg) rotateX(0deg) rotateZ(0deg) scale(1.015);
}

@keyframes reveal-up {
  from { opacity: 0; transform: translateY(26px); }
  to { opacity: 1; transform: translateY(0); }
}

@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    main > section > section, main > section > figure {
      animation: reveal-up linear both;
      animation-timeline: view();
      animation-range: entry 4% cover 30%;
    }
  }
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  article:hover {
    transform: translateY(-5px) rotateX(2deg) rotateY(-1.5deg);
    border-color: color-mix(in srgb, var(--accent) 55%, var(--line));
  }
}

/* ── Responsive layout ──────────────────────────────────────────────────── */

@media (max-width: 1180px) {
  main > section:has(> figure):has(> section > ul) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto auto auto;
  }
  main > section:has(> figure):has(> section > ul) > header,
  main > section:has(> figure):has(> section > ul) > figure,
  main > section:has(> figure):has(> section > ul) > section {
    grid-column: 1;
    grid-row: auto;
  }
  main > section > section > ul,
  main > section > section:has(> ul > li:nth-child(5)) > ul,
  main > section > section:has(> ul > li:nth-child(2):last-child) > ul,
  main > section > section:has(> ul > li:nth-child(3):last-child) > ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  main > section:has(> section > ul) > figure > svg { max-height: 46svh; }
}

@media (max-width: 960px) {
  body > header > nav { order: 3; flex-basis: 100%; justify-content: flex-start; }
  body > header > nav > ul { justify-content: flex-start; }
  body > aside { border-right: 0; border-bottom: var(--border-w) var(--border-style) var(--line); }
  body > aside nav > ul { grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr)); }
  body > aside nav > ul > li { min-width: 0; }
}

@media (max-width: 760px) {
  body > header { padding: .65rem 1rem; }
  body > header > section { width: 100%; justify-content: flex-start; }
  body > header label { flex: 1 1 100%; }
  body > header label select { flex: 1; max-width: none; }
  body > header > nav { flex-basis: 100%; }
  body > header > nav details > ul {
    position: static;
    min-width: 0;
    margin-top: .35rem;
    box-shadow: none;
  }
  main > section { min-height: auto; padding: 1.6rem 1rem 2.2rem; }
  main > section:has(> figure):has(> section > ul) { min-height: calc(100svh - 4.6rem); }
  main > section:has(> figure):has(> section > ul) > header > h1 { font-size: clamp(3rem, 16vw, 5.4rem); }
  main > section > section > ul,
  main > section > section:has(> ul > li:nth-child(5)) > ul,
  main > section > section:has(> ul > li:nth-child(2):last-child) > ul,
  main > section > section:has(> ul > li:nth-child(3):last-child) > ul { grid-template-columns: minmax(0, 1fr); }
  main > section:has(> section > ul) > figure > svg { max-height: none; }
  main > section > figure:has(> figcaption > nav) { overflow-x: auto; }
  main > section > figure:has(> figcaption > nav) > svg { min-width: 42rem; }
  figure > figcaption { align-items: flex-start; }
  body > footer { padding: 1.1rem 1rem; }
  body > footer p { max-width: 100%; }
}

@media (max-width: 520px) {
  body > header > a { width: 100%; }
  body > header > section { gap: .4rem; }
  body > header > section button { flex: 1 1 auto; }
  main > section > header > p:has(> a) a { flex: 1 1 100%; }
  article > footer button { width: 100%; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  a, button, summary, article, select, input, figure > svg {
    transition: none !important;
  }
  main > section > section, main > section > figure {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  article:hover, main > section:has(> figure):has(> section > ul) > figure > svg,
  main > section:has(> figure):has(> section > ul) > figure:hover > svg {
    transform: none !important;
  }
  button:hover { transform: none !important; }
}
`;
}

await mkdir(OUT_DIR, { recursive: true });
let rawBytes = 0;
let minBytes = 0;
for (const theme of THEMES) {
  const css = buildCss(theme);
  const banner = (css.match(/^\/\*![\s\S]*?\*\//) || [''])[0];
  const minified = `${banner}\n${minifyCss(css)}`;
  await writeFile(join(OUT_DIR, `${theme.slug}.css`), css, 'utf8');
  await writeFile(join(OUT_DIR, `${theme.slug}.min.css`), minified, 'utf8');
  rawBytes += Buffer.byteLength(css);
  minBytes += Buffer.byteLength(minified);
}
const license = await readFile(join(__dirname, '..', 'LICENSE'), 'utf8');
await writeFile(join(PUBLIC_DIR, 'LICENSE.txt'), license, 'utf8');
console.log(
  `Generated ${THEMES.length} themes in public/themes (readable ${(rawBytes / 1024).toFixed(0)} KB, compressed ${(minBytes / 1024).toFixed(0)} KB) + public/LICENSE.txt`,
);
