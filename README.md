# 1 Click Themes Factory

**City-born themes for semantic, responsive apps — preview them live, then download or embed the compressed CSS and plugin.**

Every theme is one standalone stylesheet that styles **bare semantic HTML tags** (no classes, no IDs, no attribute or page-specific selectors) through custom properties defined on `html`. Swap one `<link>` and the whole page changes. There is no runtime CSS-in-JS, no framework lock-in, and no build step needed to use a theme.

- **Live showcase** — Home, **Layouts** (Dashboard and Map, alongside the top-bar/sidebar shells and layout components), a **metadata-driven component workbench** (`#components`), and a **Docs & downloads** page (`#docs`). It opens with **San Francisco** as the landing theme.
- **Themes across six continents** — from San Francisco and New York to Rio de Janeiro and Buenos Aires, Rome and Lisbon, Cairo and Cape Town, Mecca and Tokyo, Sydney and Auckland — each with its own palette, type pairing, surface treatment, navigation style, and SVG motif.
- **Smooth theme swap** — pick from the grouped `<select>` or hit *Surprise me*; the next stylesheet and its webfonts preload behind the current theme, then cross-fade in via the View Transitions API (instant under reduced motion). The choice is remembered in `localStorage`.
- **Top bar or multilevel sidebar** — the same navigation adapts, with Dashboard and Map grouped under **Layouts**; the layout preference is remembered too.
- **Downloadable, MIT-licensed artifacts** — compressed CSS per theme, a dependency-free vanilla plugin, a React hook, in-browser `.zip` packs, and a Chrome extension.
- **Zero-dependency generator** — `npm run themes` rebuilds every readable and minified stylesheet, both plugins, the extension's bundled themes and registry, and `public/LICENSE.txt`.

---

## Screenshots

The same showcase in both navigation layouts — the **top bar** keeps navigation in the header, while the **sidebar** moves it into a sticky multilevel column beside the content.

| Top-bar layout | Sidebar layout |
| --- | --- |
| ![Chennai theme in the top-bar layout](docs/screenshots/top-bar-chennai.jpg) | ![Beijing theme in the sidebar layout](docs/screenshots/sidebar-beijing.jpg) |
| ![Dubai theme in the top-bar layout](docs/screenshots/top-bar-dubai.jpg) | ![Rio de Janeiro theme in the sidebar layout](docs/screenshots/sidebar-rio-de-janeiro.jpg) |
| ![Chicago theme in the top-bar layout](docs/screenshots/top-bar-chicago.jpg) | ![Lisbon theme in the sidebar layout](docs/screenshots/sidebar-lisbon.jpg) |
| ![Amsterdam theme in the top-bar layout](docs/screenshots/top-bar-amsterdam.jpg) | ![Seattle theme in the sidebar layout](docs/screenshots/sidebar-seattle.jpg) |

Top row: Chennai and Beijing · Second row: Dubai and Rio de Janeiro · Third row: Chicago (United States) and Lisbon (Europe) · Bottom row: Amsterdam (Europe) and Seattle (United States). Every theme keeps its own palette, typography, motif, and tag-only CSS in both layouts.

---

## Quick start

Requires Node.js 20+ (built and tested with Node 24).

```bash
npm install        # install React, Vite and the React plugin
npm run dev        # start the showcase at http://localhost:5173
npm run themes     # regenerate themes, compressed CSS, plugins and license copy
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

Open `http://localhost:5173/#docs` for the in-app documentation page. It tracks the active theme: switch themes and every embed snippet, token value, and download updates live.

---

## Using a theme in your app

### Option 1 — Download a pack (from `#docs`)

The Docs page builds the `.zip` files in your browser from static files, so there is no server:

| Download | What's inside |
| --- | --- |
| **Starter pack** (`<slug>-theme-pack.zip`) | `<slug>.min.css`, `one-click-themes.js`, `one-click-themes-react.js`, `LICENSE.txt` |
| **Plugin pack** (`one-click-themes-plugins.zip`) | `one-click-themes.js`, `one-click-themes-react.js`, `LICENSE.txt` (no CSS) |
| **All themes** (`one-click-themes-all.zip`) | `themes/<slug>.min.css` for every theme, both plugins, `LICENSE.txt` |

Every row of the **Theme library** table also has:

- **Preview** — apply that theme to the showcase immediately, without leaving the page.
- **Starter pack** — download the single-theme zip.
- **CSS** — download just `<slug>.min.css`.
- **Copy embed** — copy `<link rel="stylesheet" href="https://your-host/themes/<slug>.min.css">`.

The **Direct links** card exposes the current theme's `.min.css`, both plugin files, and `LICENSE.txt` for inspection.

The downloadable artifacts are **only** the compressed CSS, the plugins, and the license — not the showcase application source.

### Option 2 — Link the hosted CSS

If you deploy this project (or just copy `public/themes/` and `public/plugin/` to any static host / CDN), embed a theme with one tag in `<head>`:

```html
<link rel="stylesheet" href="https://your-host.example/themes/kyoto.min.css">
```

To switch themes, swap the `href` to another `<slug>.min.css`. For local files, copy the `.min.css` into your own static folder and use a relative path. The readable `<slug>.css` is the same stylesheet with whitespace and comments — handy while developing.

> Snippets on the Docs page use this site's current origin (`window.location.origin + import.meta.env.BASE_URL`). Replace that origin with your own host when you serve the files elsewhere.

### Option 3 — Vanilla plugin (`one-click-themes.js`)

UMD/IIFE bundle that exposes `window.OneClickThemes` (also works with CommonJS/AMD). It embeds the theme registry, injects a `<link data-one-click-theme>` into `<head>`, persists the visitor's choice, and syncs across tabs via the `storage` event.

```html
<script src="https://your-host.example/plugin/one-click-themes.js"></script>
<script>
  OneClickThemes.init({ theme: 'kyoto' });

  // Later, from any button or <select>:
  OneClickThemes.setTheme('lisbon');
</script>
```

**API**

| Member | Description |
| --- | --- |
| `OneClickThemes.init(options?)` | Applies a theme and binds storage sync. Returns the API. Options: `theme`, `baseUrl`, `storageKey`, `persist` (default `true`), `respectSaved` (default `true`). |
| `OneClickThemes.setTheme(slug)` | Swap to a known slug; returns the slug, or `null` (with a console warning) for unknown slugs. |
| `OneClickThemes.getTheme()` | Current slug. |
| `OneClickThemes.getThemeInfo()` | `{ slug, name, region }` for the current theme. |
| `OneClickThemes.url(slug)` | Resolved URL of `themes/<slug>.min.css` (falls back to the default theme for unknown slugs). |
| `OneClickThemes.random()` | Apply and return a random theme different from the current one. |
| `OneClickThemes.onChange(listener)` | Called as `listener(slug, info)` on every change, including cross-tab sync. Returns an unsubscribe function. |
| `OneClickThemes.themes` | Array of all `{ slug, name, region }` entries. |
| `OneClickThemes.version` | `'1.0.0'`. |

**Options and resolution order**

- `theme` — initial slug. If the visitor already has a saved theme and `respectSaved` is not `false`, the saved theme wins. Unknown slugs are ignored.
- `baseUrl` — where `themes/` lives. Defaults to the directory the plugin script was loaded from (auto-detected from `document.currentScript.src`, e.g. `https://your-host.example/`), then `state.baseUrl`, then `/`. A trailing slash is added automatically.
- `storageKey` — `localStorage` key, default `'one-click-theme'`.
- `persist` — set `false` to never read or write `localStorage`.
- `respectSaved` — set `false` to force the supplied `theme` even when a saved value exists.

**Embedding without a build step**

The Docs page shows the exact `<script>` + `init` snippet for the active theme. Example output for Kyoto:

```html
<script src="http://localhost:5173/plugin/one-click-themes.js"></script>
<script>
  OneClickThemes.init({ theme: 'kyoto' });
</script>
```

### Option 4 — React hook (`one-click-themes-react.js`)

ES module for React 18+/19. Copy `one-click-themes-react.js` into your project (or import it from the hosted URL if your bundler supports it).

```jsx
import { useOneClickTheme } from './one-click-themes-react.js';

export default function App() {
  const { theme, themeInfo, setTheme, randomize, themes } = useOneClickTheme('kyoto', {
    baseUrl: 'https://your-host.example/',
  });

  return (
    <>
      <select value={theme} onChange={(event) => setTheme(event.target.value)}>
        {themes.map((item) => (
          <option key={item.slug} value={item.slug}>{item.name}</option>
        ))}
      </select>
      <main>…</main>
    </>
  );
}
```

`useOneClickTheme(initialTheme = 'san-francisco', options?)` returns `{ theme, themeInfo, setTheme, randomize, themes }`.

Options: `baseUrl` (default `'/'`), `storageKey` (default `'one-click-theme'`), `persist` (default `true`), `respectSaved` (default `true`). The hook owns a single `<link data-one-click-theme>` element and updates its `href` to `themes/<slug>.min.css`; it does not remove the link on unmount, so the last theme stays applied.

Named exports: `useOneClickTheme` (also default), `THEMES`, `REGIONS`, `DEFAULT_THEME`, `isTheme(slug)`, `normalizeBaseUrl(baseUrl)`, `themeHref(slug, baseUrl)`.

> The React plugin does not listen for cross-tab `storage` events; the vanilla plugin does. Both use the same `localStorage` key by default.

---

## React component library

`src/library/` is a reusable React component library driven by the same theme metadata as the stylesheets. Components are class-based (`.oct-*`) and receive `--oct-*` custom properties inline, so the distributed theme CSS stays tag-only and untouched.

```jsx
import { ThemeProvider, useThemeState, Button, Card, Badge } from './library';

export default function App() {
  const { theme, setTheme, themes } = useThemeState('san-francisco');

  return (
    <ThemeProvider theme={theme}>
      <select value={theme} onChange={(event) => setTheme(event.target.value)}>
        {themes.map((item) => (
          <option key={item.slug} value={item.slug}>{item.name}</option>
        ))}
      </select>

      <Button>Save changes</Button>
      <Button theme="kyoto" variant="secondary">Kyoto override</Button>
      <Card theme="santorini" title="A theme per component">
        <Badge tone="success">Inherits santorini</Badge>
      </Card>
    </ThemeProvider>
  );
}
```

- **Per-component themes** — every component accepts `theme` as a slug or metadata object. Without one it inherits the nearest `ThemeProvider`, or falls back to San Francisco.
- **Declarative or programmatic** — wrap a subtree in `<ThemeProvider theme={slug}>`, pass `theme` directly to any component, or manage state with `useThemeState()` / `useTheme()`.
- **Standard React props** — components accept `className`, `style`, standard element attributes and refs where applicable. Interactive controls keep native semantics, focus states and keyboard behavior.
- **Metadata driven** — tokens come from `src/lib/themeTokens.js` (`themeVariables(theme)`), the same helper used by the CSS generator, so runtime components and generated stylesheets share palette, font, radius, border, shadow, pattern, card and navigation math.

### Using components

`Table` and `Form` show how metadata drives composition:

```jsx
import { Table, Form } from './library';

const columns = [
  { key: 'city', label: 'City' },
  { key: 'region', label: 'Region' },
  { key: 'visits', label: 'Visits', align: 'right' },
];
const rows = [
  { city: 'Kyoto', region: 'Asia', visits: 128 },
  { city: 'Lisbon', region: 'Europe', visits: 96 },
];

const fields = [
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'plan', label: 'Plan', type: 'select', options: ['Starter', 'Studio'] },
  { name: 'notes', label: 'Notes', type: 'textarea', rows: 3 },
  { name: 'updates', label: 'Product updates', type: 'checkbox', description: 'Monthly note' },
];

export function Workspace() {
  return (
    <>
      <Table theme="lisbon" columns={columns} rows={rows} caption="Cities" />
      <Form
        theme="barcelona"
        title="Workspace details"
        fields={fields}
        columns={2}
        submitLabel="Save changes"
        onSubmit={(values) => console.log(values)}
      />
    </>
  );
}
```

Other component groups follow the same pattern:

```jsx
import { useState } from 'react';
import { Alert, Tabs, Pagination, Modal } from './library';

export function Feedback() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Alert tone="info" title="Heads up" onDismiss={() => setOpen(false)}>
        Theme tokens are scoped to each component.
      </Alert>

      <Tabs
        items={[
          { id: 'overview', label: 'Overview', content: 'First panel' },
          { id: 'tokens', label: 'Tokens', content: 'Second panel' },
        ]}
      />

      <Pagination pageCount={12} defaultPage={3} onChange={(page) => console.log(page)} />

      <Modal open={open} onClose={() => setOpen(false)} title="Apply this theme?">
        <p>Native dialog with focus trapping and Escape to close.</p>
      </Modal>
    </>
  );
}
```

### Theme helpers

| Export | Description |
| --- | --- |
| `ThemeProvider` | Props: `theme`, `as` (default `div`), plus standard props. Paints the theme background/texture/glow and provides theme context to children. |
| `useTheme(theme?)` | Returns `{ theme, themeInfo, tokens, themes, regions }` for an explicit theme or the nearest provider. |
| `useThemeState(initial)` | Returns `{ theme, themeInfo, tokens, setTheme, randomize, themes, regions }`. `setTheme` accepts a slug or updater function; `randomize` picks a different theme. |
| `resolveTheme(input)` | Resolves a slug or theme metadata object to a known theme entry. |
| `REGIONS`, `THEMES` | Re-exported from `src/data/themes.js`. |

### Components

All components forward `className`, `style`, standard element attributes and refs where applicable.

| Group | Components and key props |
| --- | --- |
| **Actions** | `Button` (`variant`: `primary`/`secondary`/`ghost`/`danger`, `size`: `sm`/`md`/`lg`, `block`, `loading`, `icon`, `iconRight`, `disabled`), `Toolbar` (`align`: `start`/`center`/`end`/`between`) |
| **Forms** | `Field` (`label`, `hint`, `error`, `required`, `optional`), `Input` (`size`, `prefix`, `suffix`), `Textarea` (`rows`), `Select` (`options`, `placeholder`), `Checkbox` (`label`, `description`), `RadioGroup` (`options`, `name`, `value`/`defaultValue`, `orientation`: `vertical`/`horizontal`), `Form` (`fields`, `values`/`defaultValues`, `onChange(name, value, values)`, `onSubmit(values, event)`, `columns`, `submitLabel`, `cancelLabel`) |
| **Data display** | `Table` (`columns`, `rows`, `caption`, `footer`, `density`: `comfortable`/`compact`, `striped`, `hover`, `showHeader`, `empty`), `Card` (`eyebrow`, `title`, `description`, `media`, `footer`), `Badge` (`tone`: `accent`/`neutral`/`outline`/`success`/`warning`/`danger`), `Stat` (`label`, `value`, `change`, `trend`: `up`/`down`, `hint`) |
| **Feedback** | `Alert` (`tone`: `info`/`success`/`warning`/`danger`, `title`, `icon`, `onDismiss`), `EmptyState` (`icon`, `title`, `description`, `action`) |
| **Navigation** | `Tabs` (`items: [{ id, label, content }]`, `activeId`/`defaultActiveId`, `onChange`, `label`), `Accordion` (`items: [{ id, title, content }]`, `defaultOpenIds`, `allowMultiple`), `Breadcrumbs` (`items: [{ label, href?, onClick? }]`, `separator`), `Pagination` (`page`/`defaultPage`, `pageCount`, `onChange`) |
| **Layouts** | `PageHeader`, `SectionHeader` (`eyebrow`, `title`, `description`, `actions`, `headingLevel`), `Modal` (`open`, `onClose`, `title`, `description`, `footer`, `size`: `sm`/`md`/`lg`) |

`Form` is itself metadata driven: pass an array of field descriptors (`name`, `label`, `type`, `options`, `placeholder`, `hint`, `error`, `rows`, `required`, `colSpan`, `defaultValue`, `defaultChecked`) and it renders `Input`, `Textarea`, `Select`, `Checkbox` or `RadioGroup` controls with validation states and action buttons.

`Table` column descriptors accept `{ key, label, align?, width?, render? }`; `render(row, index)` receives each row for custom cells. Empty tables render an `empty` row spanning all columns.

### Metadata catalog & components page

`src/library/catalog.jsx` defines `COMPONENT_CATALOG` and `COMPONENT_GROUPS`. Each catalog entry holds its id, name, group, description, default props, workbench controls (`text`, `textarea`, `number`, `boolean`, `select`, `json`), a live renderer, and a JSX snippet generator.

The **Components page (`#components`)** reads that catalog to provide:

- Component navigation grouped by Actions, Forms, Data display, Feedback, Navigation and Layouts.
- Prop editors generated from metadata, including live JSON editors for `columns`, `rows`, `fields`, `options` and `items` with validation messages.
- A preview canvas rendered in a chosen theme, independent of the showcase theme, with theme picker (grouped by region), swatches and *Surprise me*.
- Generated JSX for the current props plus a copy button, a programmatic `useThemeState` example, and a props reference derived from the same catalog metadata.
- *Reset props* restores the catalog defaults for the active component.

Use `npm run dev` and open `http://localhost:5173/#components` to try it.

### Library styles

`src/library/library.css` styles `.oct-*` classes with `--oct-*` variables. It loads once when importing `src/library/index.js`. Because theme stylesheets use only tag selectors, the class-based library rules layer cleanly on top when both are present, and components still render correctly with no global theme stylesheet at all. Interactive components keep native semantics (labels, fieldsets, tablist/tabs, `<details>`, `<dialog>`), keyboard support (arrow keys for tabs, Escape/backdrop dismissal for modal), focus-visible rings and reduced-motion fallbacks.

---

## Chrome extension

The repo ships a Manifest V3 Chrome extension in [`extension/`](extension/) that applies any bundled theme to any website and lets you switch or toggle it from the toolbar.

```bash
npm run extension       # sync themes, registry and license into extension/
npm run extension:zip   # sync, then package dist-extension/one-click-themes-extension.zip
```

Open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and choose `extension/`. Pick a theme in the popup to turn it on across all open web tabs; every newly loaded page is themed automatically. Use the switch or `Ctrl+Shift+Y` / `⌘⇧Y` to turn the theme off and restore the pages, or back on. The selection is remembered in `chrome.storage.sync`. See [`extension/README.md`](extension/README.md) for permissions, behavior, and limitations.

---

## Distribution file map

Generated files live in `public/` and are copied verbatim into `dist/` by Vite:

```
public/
├── LICENSE.txt                      # MIT license (copied from root LICENSE)
├── themes/
│   ├── <slug>.css                   # readable stylesheets (used by the showcase)
│   └── <slug>.min.css               # compressed stylesheets (for distribution/embed)
└── plugin/
    ├── one-click-themes.js          # vanilla UMD/IIFE plugin (~11 KB)
    └── one-click-themes-react.js    # React ESM hook + registry (~12 KB)
```

- Compressed CSS starts with a single-line banner: `/*! 1 Click Themes Factory — <Name> (<Region>) | MIT License | see LICENSE */`.
- The minifier is dependency-free, lives in `scripts/generate-themes.mjs`, and preserves strings and `calc()` spacing. Readable and minified stylesheets were verified to produce identical computed styles across all themes.
- Each compressed theme is roughly 25 KB uncompressed (much smaller over gzip/brotli). Total readable CSS is ~3.8 MB; minified ~3.0 MB.

The Chrome extension bundles generated copies of the minified stylesheets plus a compact registry, so it works offline without a build step:

```
extension/
├── manifest.json                    # MV3 manifest (storage, scripting, <all_urls>)
├── background.js                    # service worker: state, injection, navigation, shortcut
├── popup.html / popup.css / popup.js
├── theme-data.js                    # generated registry (slug, name, region, tagline, colors)
├── LICENSE.txt                      # generated MIT license copy
├── icons/                           # toolbar and store icons
└── themes/<slug>.min.css            # generated bundled stylesheets
```

---

## Markup contract

Themes target **tags and tag-to-tag relationships only**. There are no class, ID, attribute, or universal (`*`) selectors in any theme rule; all readable and minified stylesheets are audited. That means your markup must use semantic HTML in the expected structure rather than custom class names.

### Skeleton

```html
<body>
  <header>
    <a href="/">Brand</a>
    <nav aria-label="Primary">
      <ul>
        <li><a href="/">Home</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section>
      <header>
        <h1>Page title</h1>
        <p>One sentence of context.</p>
      </header>

      <section>
        <header><h2>Cards</h2></header>
        <ul>
          <li>
            <article>
              <span>Label</span>
              <h3>Card title</h3>
              <p>Supporting copy.</p>
              <footer>
                <button type="button">Act</button>
              </footer>
            </article>
          </li>
        </ul>
      </section>
    </section>
  </main>

  <footer><p>Footer text</p></footer>
</body>
```

### Conventions the themes expect

- **Header**: `body > header` holds a brand link, a `nav > ul > li > a` menu, and optional controls (`label > select`, `button`). Put the active page label in `<mark>` inside its link (`<a href="#docs"><mark>Docs</mark></a>`).
- **Sidebar**: an `aside` directly under `body` holding a heading, the same `nav` structure, and a short paragraph.
- **Navigation**: multilevel menus use nested `<details><summary>…</summary><ul>…</ul></details>` inside an `<li>`.
- **Page**: a single `main` containing one top-level `section` with a `header` (`p` eyebrow, `h1`, `p` intro) and nested `section`s for each band.
- **Cards**: `section > ul > li > article`. Cards can contain `span` labels, `h3`, `p`, `pre > code`, `footer` with buttons/links, or a single full-card `button[aria-pressed]` with `span`, `strong`, `b`, `small`, `em`, `mark` (used by the scenario dashboard).
- **Tables**: `section > table` with `caption`, `thead`, `tbody`, `tfoot`. Action cells contain `button`, `a[download]`, etc.; compact styles apply to `td button`, `td a`, and `td code`.
- **Status text**: `role="status"` paragraphs with `<mark>` highlight the current selection.
- **Inline feedback**: `button[aria-pressed="true"]` / `mark` mark active items; `button:disabled` dims busy buttons.
- **Images / figures**: a `figure` holding inline `<svg>` plus a `figcaption` (with `span` and `strong`) is the hero/motif pattern.

The showcase's `#docs` page runs live on the active theme and demonstrates every one of these patterns.

---

## Custom properties (tokens)

Every theme defines the same tokens on `html`, so overrides stay valid when you switch themes. Example values from **San Francisco** (default):

| Token | Controls | San Francisco value |
| --- | --- | --- |
| `--bg` | Page background | `#eaf0f1` |
| `--surface` | Cards, header, sidebar, table panel | `#fbfdfd` |
| `--surface-2` | Nested surfaces, table headers | `#dde8ea` |
| `--text` | Headings and primary copy | `#172a36` |
| `--muted` | Body copy and secondary labels | `#536b78` |
| `--accent` | Primary colour, buttons, active states | `#c94f38` |
| `--accent-2` | Secondary highlights and hovers | `#2a7d8c` |
| `--line` | Borders and dividers | `#b9cdd2` |
| `--on-accent` | Text/icons on accent fills | `#fffaf6` |
| `--font-display` | Headings `h1`–`h4`, card titles | `'Libre Baskerville', Georgia, serif` |
| `--font-body` | Body copy and form controls | `'Outfit', 'Segoe UI', sans-serif` |
| `--font-accent` | Labels, buttons, nav, tables, code | `'IBM Plex Mono', 'Courier New', monospace` |
| `--display-weight` / `--display-case` / `--display-tracking` | Heading weight, text-transform, letter-spacing | `700` / `none` / `-0.02em` |
| `--radius` / `--radius-sm` | Panel and control corner rounding | `1.35rem 1.35rem .45rem .45rem` / `.5rem` |
| `--border-w` / `--border-style` | Outline on panels, cards, and inputs | `1px` / `solid` |
| `--shadow-soft` / `--shadow-hard` | Ambient and offset shadows | `0 18px 42px rgba(40, 28, 16, .13)` / `6px 6px 0 rgba(201, 79, 56, 0.42)` |
| `--card-bg` / `--card-border` / `--card-radius` / `--card-shadow` / `--card-clip` | Card surface, outline, rounding, elevation, `clip-path` | `var(--surface)` / `1px solid var(--line)` / `var(--radius)` / `var(--shadow-soft)` / `none` |
| `--pattern` / `--pattern-size` / `--glow` | Background texture and gradient glows painted on `body` | concentric wave rings / `auto` / radial gradients |
| `--nav-link-radius` / `--nav-active-bg` / `--nav-active-color` / `--nav-active-underline` | Navigation link shape and active-state styling | `var(--radius-sm)` / `transparent` / `var(--accent)` / `var(--accent)` |
| `--map-water` / `--map-land` / `--map-land-2` / `--map-stroke` / `--map-grid` | World-map fills, strokes, and graticule | derived with `color-mix()` |

### Overriding a theme

Load your own stylesheet **after** the theme stylesheet and override tokens on `html`:

```css
/* Load after the theme stylesheet to re-skin it */
html {
  --accent: #c2410c;
  --accent-2: #0f766e;
  --font-display: 'Georgia', serif;
  --radius: .25rem;
  --card-shadow: none;
}
```

Cards, navigation, tables, focus rings, and the map all follow the tokens.

### Webfonts

Theme stylesheets **reference webfont families by name only** (for example `'Cormorant Garamond'`, `'Space Grotesk'`, `'IBM Plex Mono'`) with sensible system fallbacks. They do not bundle or download font files. Load the families you want from your own font provider (or self-host them), or override `--font-display`, `--font-body`, and `--font-accent`. The showcase falls back to local/system fonts unless you add them.

---

## Theme catalog

> The in-app theme picker groups by the six continent values in `region` (United States, Latin America, Europe, Africa, Asia, Oceania). San Francisco is the landing theme. The catalog below uses cultural regions for easier browsing.

### United States

| Theme | Slug | Mood |
| --- | --- | --- |
| San Francisco | `san-francisco` | Fog rolling under the Golden Gate and pastel houses climbing the hills. |
| New York | `new-york` | Subway mosaic, taxi yellow, and a skyline that never really sleeps. |
| Los Angeles | `los-angeles` | Palm-lined boulevards, hillside letters, and golden-hour cinema. |
| New Orleans | `new-orleans` | Iron balconies, brass horns, and a city that wakes up after dark. |
| Yosemite | `yosemite` | Granite cathedrals, cold rivers, and a sky that turns amber at five. |
| Brooklyn | `brooklyn` | Brownstone stoops, fire escapes, and murals that rewrite the block. |
| Chicago | `chicago` | Steel ribs, river bends, and a lake wind that keeps the city honest. |
| Santa Fe | `santa-fe` | Sun-baked adobe, turquoise doors, and high-desert light on every wall. |
| Joshua Tree | `joshua-tree` | Yucca silhouettes, violet dusk, and a sky loud with stars. |
| Nashville | `nashville` | Neon marquees, front-porch songs, and a little gold-dust glamour. |
| Seattle | `seattle` | Fern-green rain, ferry horns, and coffee steam on every corner. |
| Miami | `miami` | Art-deco pastels, salt air, and a neon heartbeat after sunset. |
| Monument Valley | `monument-valley` | Red mesas, long shadows, and a horizon that feels older than time. |

### Latin America

| Theme | Slug | Mood |
| --- | --- | --- |
| Havana | `havana` | Pastel colonnades, rattling chrome, and a song drifting from every door. |
| Rio de Janeiro | `rio-de-janeiro` | Granite peaks, samba drums, and color that spills down every hillside. |
| Oaxaca | `oaxaca` | Marigold altars, hand-painted creatures, and mole simmering since dawn. |
| Cartagena | `cartagena` | Sun-yellow walls, bougainvillea balconies, and Caribbean heat. |
| Cusco | `cusco` | Inca stonework, mountain air, and woven colors at four thousand metres. |
| Torres del Paine | `torres-del-paine` | Three granite towers, turquoise ice, and wind that clears the mind. |
| Valparaíso | `valparaiso` | Cliffside funiculars, stacked houses, and murals on every stair. |
| Buenos Aires | `buenos-aires` | Belle-époque balconies, late-night cafés, and a tango in the square. |
| Tulum | `tulum` | Limestone ruins above turquoise water and a jungle that keeps secrets. |
| Atacama | `atacama` | The driest desert on earth, where the Milky Way feels close enough to touch. |
| Mexico City | `mexico-city` | Mural colour, marigold markets, and a city built on a lake. |
| Lima | `lima` | Carved balconies, Pacific mist, and ceviche at the edge of the cliff. |
| Bogotá | `bogota` | Brick, emeralds, and the Andes rising at the end of the avenue. |

### Europe

| Theme | Slug | Mood |
| --- | --- | --- |
| Lisbon | `lisbon` | Blue azulejo tiles, yellow trams, and sunlight on seven hills. |
| Barcelona | `barcelona` | Undulating balconies, broken-tile mosaics, and late dinners in the Gothic quarter. |
| Venice | `venice` | Gold mosaics, tarnished mirrors, and canals that hold the whole sky. |
| Copenhagen | `copenhagen` | Candlelit rooms, harbour blues, and bicycles gliding through the rain. |
| Reykjavik | `reykjavik` | Black sand, steaming lagoons, and green fire rippling across the night. |
| Edinburgh | `edinburgh` | Cobbled closes, gothic stone, and mist curling around the castle rock. |
| Prague | `prague` | Garnet rooftops, astronomical clocks, and a bridge guarded by stone saints. |
| Santorini | `santorini` | Whitewashed walls, cobalt domes, and a caldera sunset in slow motion. |
| Amsterdam | `amsterdam` | Narrow gables, bicycle bells, and canal water doubling the city. |
| Athens | `athens` | Marble columns, olive trees, and a blue Aegean just beyond the rooftops. |
| Tbilisi | `tbilisi` | Carved balconies, sulfur steam, and wine dark as the hills. |
| Rome | `rome` | Travertine arches, umbrella pines, and twenty-eight centuries on one street. |

### Africa

| Theme | Slug | Mood |
| --- | --- | --- |
| Marrakech | `marrakech` | Keyhole arches, zellige colour, and mint tea poured from a height. |
| Cape Town | `cape-town` | A flat-topped mountain, two oceans, and vineyards tucked behind the city. |
| Cairo | `cairo` | Ancient pyramids, Nile breezes, and a thousand minarets at dusk. |
| Zanzibar | `zanzibar` | Carved doors, spice markets, and dhows drifting out on a turquoise tide. |
| Nairobi | `nairobi` | A green city on the edge of the savanna, where lions are a day trip away. |
| Lagos | `lagos` | Afrobeat basslines, market colour, and a city that never slows down. |
| Dakar | `dakar` | Pirogues in every colour, Atlantic spray, and music on the corniche. |
| Addis Ababa | `addis-ababa` | Highland coffee ceremonies, green hills, and the rhythm of the plateau. |
| Tunis | `tunis` | Blue doors, white walls, and a medina that smells of jasmine and spice. |
| Serengeti | `serengeti` | Endless golden grass, thunderclouds, and the great migration on the move. |
| Casablanca | `casablanca` | Art-deco streets, Atlantic spray, and a minaret rising over the water. |
| Algiers | `algiers` | White casbah walls, blue shutters, and the Mediterranean at the bottom of the hill. |
| Accra | `accra` | Kente colour, Atlantic surf, and highlife drifting from every yard. |
| Abidjan | `abidjan` | Lagoon light, skyline glass, and attiéké served at the edge of the water. |
| Kinshasa | `kinshasa` | River green, rumba guitars, and a city with its own gravitational pull. |
| Windhoek | `windhoek` | Sandstone, camel thorn, and desert light at a mile above the sea. |
| Antananarivo | `antananarivo` | Red earth, rice terraces, and baobabs standing in the highland light. |

### Middle East

| Theme | Slug | Mood |
| --- | --- | --- |
| Istanbul | `istanbul` | Domed skylines, ferry crossings, and the call to prayer over the Bosphorus. |
| Petra | `petra` | A rose-red city carved into cliffs, reached through a narrow slot canyon. |
| Dubai | `dubai` | Desert gold, glass towers, and a skyline that keeps raising the ceiling. |
| Doha | `doha` | Pearl-white towers, wooden dhows, and a corniche that curves into the desert. |
| Riyadh | `riyadh` | Mud-brick towers, date palms, and a plateau city turning gold at dusk. |
| Muscat | `muscat` | Fort walls, incense smoke, and a harbour folded between bare mountains. |
| Amman | `amman` | Limestone hills, Roman columns, and white houses stacked like stairs. |
| Beirut | `beirut` | Cedar green, Mediterranean light, and a city that rebuilds its own rhythm. |
| Jerusalem | `jerusalem` | Golden stone, olive trees, and layers of prayer in one old city. |
| Baghdad | `baghdad` | Tigris light, date palms, and a city that remembers the first libraries. |
| Kuwait City | `kuwait-city` | Tiled water towers, Gulf glare, and a corniche built for night walks. |
| Manama | `manama` | Pearl-diver light, souq alleys, and a causeway running out to sea. |
| Mecca | `mecca` | The Sacred Mosque at dusk, gold thread on black stone, and desert stars. |
| Medina | `medina` | The Green Dome above white marble courtyards and date palms in warm light. |
| Gaza City (Palestine) | `gaza-city` | Palestine's Mediterranean shore, olive groves, and tatreez woven into daily life. |

### South Asia

| Theme | Slug | Mood |
| --- | --- | --- |
| Jaipur | `jaipur` | Rose-pink façades, latticed windows, and a desert sun on every rooftop. |
| Chennai | `chennai` | Filter coffee, Marina breezes, and a temple tower rising over the Bay. |
| Coimbatore | `coimbatore` | Cotton mills, coconut shade, and the blue Nilgiri hills at the edge of town. |
| Delhi | `delhi` | Red sandstone, Mughal gardens, and a city layered seven times over. |
| Mumbai | `mumbai` | Art-deco curves, local trains, and the Arabian Sea at the end of every street. |
| Varanasi | `varanasi` | Stone steps, floating diyas, and a river that has watched everything. |
| Karachi | `karachi` | Sea breeze, mango stalls, and white marble rising over a restless port. |
| Lahore | `lahore` | Mughal gardens, brick arcades, and a food street that never quite closes. |
| Dhaka | `dhaka` | Rickshaw art, muslin light, and monsoon rain on a city of rivers. |
| Colombo | `colombo` | Cinnamon air, colonial arcades, and the Indian Ocean just past the fort. |
| Kathmandu | `kathmandu` | Prayer flags, brick stupas, and snow peaks stacked behind the rooftops. |
| Thimphu | `thimphu` | Whitewashed dzongs, red bands, and pine valleys wrapped in prayer flags. |
| Malé | `male` | Turquoise shallows, painted dhoni, and a capital the size of a promenade. |

### East Asia

| Theme | Slug | Mood |
| --- | --- | --- |
| Kyoto | `kyoto` | Vermilion gates, raked gravel, and maple leaves drifting onto moss. |
| Tokyo | `tokyo` | Vertical neon, quiet shrines, and a train that arrives to the second. |
| Seoul | `seoul` | Curved hanok roofs, pastel cafés, and neon across the river. |
| Beijing | `beijing` | Imperial red, grey brick, and a wall that keeps going past the horizon. |
| Shanghai | `shanghai` | Art-deco stone, river haze, and neon climbing the Pudong skyline. |
| Xi'an | `xian` | City walls, terracotta soldiers, and the old Silk Road underfoot. |
| Chengdu | `chengdu` | Bamboo shade, teahouse chatter, and a city that takes its time. |
| Hong Kong | `hong-kong` | Harbour lights, tram bells, and dim sum steam in a vertical city. |

### Southeast Asia

| Theme | Slug | Mood |
| --- | --- | --- |
| Bangkok | `bangkok` | Gilded spires, canal boats, and street food smoke at midnight. |
| Singapore | `singapore` | Garden towers, hawker stalls, and rain that arrives like clockwork. |
| Hoi An | `hoi-an` | Silk lanterns, mustard-yellow walls, and a river full of reflections. |
| Bali | `bali` | Rice terraces, temple gates, and offerings set out at first light. |
| Hanoi | `hanoi` | Indochine yellow, lake mist, and motorbikes weaving past the old quarter. |
| Ho Chi Minh City | `ho-chi-minh-city` | Rooftop bars, motorbike rivers, and a city that works after dark. |
| Phnom Penh | `phnom-penh` | Laterite stone, Mekong light, and temple towers in the afternoon haze. |
| Vientiane | `vientiane` | Gold stupas, Mekong sunsets, and a capital that moves at bicycle speed. |
| Yangon | `yangon` | Gold spires, teak balconies, and rain shining on every street. |
| Kuala Lumpur | `kuala-lumpur` | Twin towers, rainforest humidity, and hawker lights after the rain. |
| Jakarta | `jakarta` | Batik geometry, bajaj horns, and monsoon clouds over the capital. |
| Manila | `manila` | Jeepney chrome, sunset over the bay, and a city that sings along. |

### Central Asia

| Theme | Slug | Mood |
| --- | --- | --- |
| Samarkand | `samarkand` | Turquoise domes, lapis tilework, and a square that once held the Silk Road. |
| Almaty | `almaty` | Snow peaks, apple orchards, and wide avenues under the Tian Shan. |
| Bishkek | `bishkek` | Felt, bazaars, and the Ala-Too range closing the end of every street. |
| Dushanbe | `dushanbe` | Pamir blue, poplar avenues, and a city named for Monday. |

### Oceania

| Theme | Slug | Mood |
| --- | --- | --- |
| Sydney | `sydney` | White sails on the harbour, sandstone headlands, and bright Pacific light. |
| Melbourne | `melbourne` | Laneway murals, espresso rituals, and a tram rattling through the rain. |
| Auckland | `auckland` | Volcanic cones, two harbours, and a skyline that rises from the sails. |
| Queenstown | `queenstown` | Alpine peaks, turquoise lakes, and adrenaline in the mountain air. |
| Uluru | `uluru` | A single red monolith glowing under an enormous outback sky. |
| Great Barrier Reef | `great-barrier-reef` | Coral gardens, warm shallows, and a blue that seems to have no bottom. |
| Tasmania | `tasmania` | Ancient rainforest, cold clear rivers, and a wild west coast. |
| Fiji | `fiji` | Palm-fringed islands, warm reefs, and a sky that turns to mango and rose. |
| Bora Bora | `bora-bora` | Overwater bungalows, glassy lagoon, and a volcano folded into cloud. |
| Milford Sound | `milford-sound` | Sheer fjord walls, ribbon waterfalls, and mist that softens every edge. |

Each theme also has a style recipe: navigation treatment (`line`, `pill`, `block`, `bracket`, `glow`, `ribbon`, `stamp`, `ticket`), card treatment (`raised`, `flat`, `glass`, `cut`, `ticket`, `double`, `neon`, `panel`, …), background texture (`dots`, `grid`, `contour`, `stars`, `stripes`, `waves`, `none`), border/shadow weight, display weight, and letter-spacing. All of it is expressed through the tokens listed above.

---

## Showcase features

- **Home (`#home`)** — hero for the active theme (San Francisco by default) with its generated SVG motif, quick links (Dashboard, Map, Downloads), and four live cards. The city name is auto-fitted to the space available to it, so it stays on one line without clipping.
- **Layouts** — primary navigation collects Dashboard (`#dashboard`) and Map (`#map`) under one **Layouts** menu. That organization also covers the existing shells (top bar and sidebar) and the reusable layout components (`PageHeader`, `SectionHeader`, `Modal`), which are grouped under **Layouts** in the Components workbench and summarized in Docs.
- **Dashboard (`#dashboard`)** — six scenario cards (`button[aria-pressed]`); selecting one updates the summary and the records table below.
- **Map (`#map`)** — an inline SVG world map with 18 city markers and 6 regional clusters. Select a marker, cluster, or one of the region/city filter buttons to filter the table; a reset button restores all 108 records. On narrow screens the map scrolls horizontally.
- **Components (`#components`)** — a metadata-driven workbench for the React component library. Pick a component, edit typed props (including JSON arrays), preview it in any theme independently of the showcase, copy the generated JSX, and read the props reference generated from the same catalog. Components are grouped by Actions, Forms, Data display, Feedback, Navigation and Layouts.
- **Docs (`#docs`)** — download cards, copyable embed snippets (HTML, vanilla plugin, React hook), React component-library snippets and catalog, a Layouts overview, a complete theme library with live Preview, the markup skeleton and token tables, and the MIT license summary.
- **Theme menu** — grouped by region; *Surprise me* picks a different theme; *Sidebar view* toggles the layout.
- **Smooth theme switching** — `themeTransition.js` preloads the target theme stylesheet and its display/body/accent webfonts while the current theme stays visible, cancels stale preloads when selections change rapidly, then commits the swap through a 220 ms View Transitions cross-fade (or instantly when the API is unavailable or reduced motion is requested). This keeps the showcase smooth without changing the distributed tag-only theme CSS.
- **Responsive hero title** — `FitTitle` measures the header column and scales the active city name down only when needed. It re-fits on window resize, sidebar toggles, theme changes, and webfont loads; variable fonts with optical sizing are re-measured iteratively so long names never overflow or wrap mid-word. This is a showcase enhancement — the distributed theme CSS remains tag-only and standalone.
- **Persistence** — `localStorage` keys `one-click-theme` and `one-click-layout`.
- **Document title** follows the page and theme, e.g. `Kyoto · Docs & downloads · 1 Click Themes Factory`.

### Accessibility & motion

- Landmarks (`header`, `nav`, `main`, `aside`, `footer`), logical heading order, `aria-label`s on ambiguous controls, `aria-pressed` on toggle and preview buttons, `role="status"` live text for selection changes, and visible focus rings themed per palette.
- Map markers and clusters are focusable (`tabindex="0"`, `role="button"`) and activate with **Enter** or **Space** as well as click.
- `prefers-reduced-motion: reduce` removes transitions/animations, disables the theme-swap cross-fade (swaps apply instantly after preloading), and switches smooth scrolling to instant jumps, both in the showcase and in every theme stylesheet.
- Responsive breakpoints at 1180 px and 760 px collapse navigation, card grids, and tables cleanly down to 320 px viewports, with hero titles fitted to their available width at every size.

### Browser support

Themes rely on modern CSS: `:has()`, `color-mix()`, custom properties, `clamp()`, and `text-wrap: balance`. Theme swaps preload the next stylesheet and fonts, then use the View Transitions API for the cross-fade where available (Chrome/Edge and newer Safari); browsers without it apply the swap directly. Current Chrome, Edge, Safari, and Firefox all support these. Older browsers will still render a readable page but may miss advanced surface treatments.

---

## Regenerating themes & plugins

```bash
npm run themes                                  # themes, minified CSS, plugins, extension sync, license copy
npm run extension                               # only sync the extension's themes, registry and license
npm run extension:zip                           # sync the extension, then package dist-extension/*.zip
node scripts/generate-themes.mjs                # only the CSS + LICENSE.txt
node scripts/generate-plugins.mjs               # only the two plugin files
```

- **`scripts/generate-themes.mjs`** reads `src/data/themes.js` and the shared token helpers in `src/lib/themeTokens.js`, builds the shared tag-only stylesheet and each theme's palette/variant layers, writes `public/themes/<slug>.css` and `public/themes/<slug>.min.css`, and copies `LICENSE` → `public/LICENSE.txt`. Edit the shared selectors, variant recipes, or minifier here.
- **`scripts/generate-plugins.mjs`** embeds the theme registry and writes `public/plugin/one-click-themes.js` and `public/plugin/one-click-themes-react.js`. Edit the plugin templates here.
- **`scripts/generate-extension.mjs`** syncs the minified themes into `extension/themes/`, generates `extension/theme-data.js`, and copies `LICENSE` → `extension/LICENSE.txt`; **`scripts/package-extension.mjs`** zips the folder into `dist-extension/one-click-themes-extension.zip` using the same dependency-free ZIP writer as the browser packs.
- **`src/data/themes.js`** is the single source of truth for the themes: region, tagline, motif, seed, 9-colour palette, font trio, and style recipe.

After changing a theme, run `npm run themes` and commit the regenerated files in `public/` so the downloadable artifacts stay in sync with the showcase.

> If you deploy under a subpath (for example `https://example.com/themes/`), set Vite's `base` in `vite.config.js` (e.g. `base: '/themes/'`). The showcase, docs snippets, and download URLs all derive from `import.meta.env.BASE_URL`; the vanilla plugin auto-detects its own directory from its `<script src>`.

---

## Project structure

```
.
├── LICENSE                         # MIT license (source for public/LICENSE.txt)
├── README.md
├── docs/
│   └── screenshots/                # README previews for both layouts and featured cities
├── index.html                      # Vite HTML entry (root mount via src/main.jsx)
├── package.json
├── vite.config.js
├── public/
│   ├── LICENSE.txt                 # generated copy of LICENSE
│   ├── themes/                     # generated: readable + minified CSS files
│   └── plugin/                     # generated: vanilla + React plugins
├── extension/                      # Manifest V3 Chrome extension (load unpacked or zip)
│   ├── manifest.json
│   ├── background.js               # service worker: state, CSS injection, shortcut
│   ├── popup.html / popup.css / popup.js
│   ├── theme-data.js               # generated registry
│   ├── LICENSE.txt                 # generated copy of LICENSE
│   ├── icons/                      # 16/32/48/128 px icons
│   └── themes/                     # generated: bundled minified CSS files
├── scripts/
│   ├── generate-themes.mjs         # theme CSS generator + minifier
│   ├── generate-plugins.mjs        # plugin generator
│   ├── generate-extension.mjs      # extension theme/registry/license sync
│   └── package-extension.mjs       # extension ZIP packager
└── src/
    ├── main.jsx                    # React root
    ├── App.jsx                     # routing (hash), theme/layout state, Home/Layouts (Dashboard, Map), footer
    ├── index.css                   # mounting reset + View Transition cross-fade keyframes
    ├── components/
    │   ├── SiteNav.jsx             # top/sidebar multilevel navigation (Layouts menu for Dashboard and Map)
    │   ├── DocsPage.jsx            # #docs documentation, library, downloads, snippets
    │   ├── ComponentsPage.jsx      # #components metadata-driven component workbench
    │   ├── FitTitle.jsx            # responsive single-line hero city name fitting
    │   ├── Motif.jsx               # per-theme SVG hero artwork
    │   ├── WorldMap.jsx            # interactive SVG map with filters
    │   ├── DataTable.jsx           # records table with summary cards
    │   ├── CopyButton.jsx          # clipboard button with fallback + feedback
    │   └── DownloadButton.jsx      # async download button with busy/error states
    ├── data/
    │   ├── themes.js               # theme registry, regions, font stacks
    │   └── mock.js                 # 108 mock records, 6 scenarios, map filters
    ├── library/
    │   ├── index.js                # public exports (also imports library.css)
    │   ├── ThemeProvider.jsx       # ThemeProvider, useTheme, useThemeState
    │   ├── components.jsx          # Button, inputs, Form, Table, Card, Tabs, Modal, …
    │   ├── catalog.jsx             # component metadata, controls, renderers, snippets
    │   └── library.css             # class-based .oct-* component styles
    └── lib/
        ├── themeTokens.js          # shared token math + --oct-* variables
        ├── themeTransition.js      # stylesheet/font preloading + View Transitions swap
        ├── zip.js                  # dependency-free ZIP writer (STORE method)
        └── downloads.js            # asset URLs, embed snippets, pack builders
```

The showcase is a client-side app: hash routes (`#home`, `#dashboard`, `#map`, `#components`, `#docs`) need no server rewrites. `dist/` is fully static and can be hosted on any static host or CDN.

---

## License

**MIT** © 2026 1 Click Themes Factory contributors. See [`LICENSE`](LICENSE) (also shipped as `public/LICENSE.txt` and included in every download pack).

You may use, copy, modify, merge, publish, distribute, sublicense, and sell copies of the themes, plugins, and showcase; include the copyright and permission notice in all copies or substantial portions. The software is provided “as is”, without warranty of any kind.

Each generated stylesheet and plugin begins with a one-line banner pointing back to the license. Webfont families are referenced by name only and are not bundled, so review your font provider's terms separately if you load them.
