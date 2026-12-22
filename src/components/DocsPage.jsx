import { REGIONS, THEMES } from '../data/themes.js';
import { COMPONENT_CATALOG, COMPONENT_GROUPS } from '../library/catalog.jsx';
import CopyButton from './CopyButton.jsx';
import DownloadButton from './DownloadButton.jsx';
import {
  assetPath,
  downloadAllThemesPack,
  downloadPluginPack,
  downloadThemePack,
  embedSnippet,
  siteRootUrl,
  themeCssPath,
} from '../lib/downloads.js';

const SKELETON_SNIPPET = `<body>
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
</body>`;

const OVERRIDE_SNIPPET = `/* Load after the theme stylesheet to re-skin it */
html {
  --accent: #c2410c;
  --accent-2: #0f766e;
  --font-display: 'Georgia', serif;
  --radius: .25rem;
  --card-shadow: none;
}`;

const firstFamily = (stack) => stack.split(',')[0].trim();

const groupLabels = new Map(COMPONENT_GROUPS.map((group) => [group.id, group.label]));

function buildTokenRows(theme) {
  const p = theme.palette;
  const s = theme.style;
  return [
    ['--bg', 'Page background', p.bg],
    ['--surface', 'Cards, header, sidebar, table panel', p.surface],
    ['--surface-2', 'Nested surfaces and table headers', p.surface2],
    ['--text', 'Headings and primary copy', p.text],
    ['--muted', 'Body copy and secondary labels', p.muted],
    ['--accent', 'Primary colour, buttons, active states', p.accent],
    ['--accent-2', 'Secondary highlights and hovers', p.accent2],
    ['--line', 'Borders and dividers', p.line],
    ['--on-accent', 'Text and icons placed on accent fills', p.onAccent],
    ['--font-display', 'Headings h1–h4 and card titles', firstFamily(theme.fonts.display)],
    ['--font-body', 'Body copy and form controls', firstFamily(theme.fonts.body)],
    ['--font-accent', 'Labels, buttons, nav, tables, code', firstFamily(theme.fonts.accent)],
    ['--radius / --radius-sm', 'Corner rounding for panels and controls', `${s.radius} / ${s.r2}`],
    ['--border-w / --border-style', 'Outline used on panels, cards and inputs', s.border],
    ['--card-bg / --card-shadow', 'Card surface and elevation', `${s.card} card / ${s.shadow} shadow`],
    ['--pattern / --pattern-size', 'Background texture painted on body', s.texture === 'none' ? 'none' : s.texture],
    [
      '--nav-active-bg',
      'Fill behind the active nav item',
      ['pill', 'block', 'glow', 'ribbon'].includes(s.nav)
        ? 'accent'
        : s.nav === 'ticket'
          ? 'surface-2'
          : 'transparent',
    ],
    ['--map-water / --map-land', 'World-map water and land fills', 'derived from palette'],
  ];
}

export default function DocsPage({ theme, onPreview, onNavigate }) {
  const root = siteRootUrl();
  const cssUrl = `${root}themes/${theme.slug}.min.css`;
  const pluginUrl = `${root}plugin/one-click-themes.js`;
  const reactPluginUrl = `${root}plugin/one-click-themes-react.js`;

  const htmlSnippet = `<link rel="stylesheet" href="${cssUrl}">`;
  const pluginSnippet = `<script src="${pluginUrl}"></script>
<script>
  OneClickThemes.init({ theme: '${theme.slug}' });
  // Later, from any button or select:
  // OneClickThemes.setTheme('kyoto');
</script>`;
  const reactSnippet = `import { useOneClickTheme } from './one-click-themes-react.js';

export default function App() {
  const { theme, setTheme, themes } = useOneClickTheme('${theme.slug}', {
    baseUrl: '${root}',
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
}`;

  const tokenRows = buildTokenRows(theme);
  const themeCountLabel = `${THEMES.length} themes`;

  return (
    <main>
      <section>
        <header>
          <p>Documentation · Download, embed &amp; ship</p>
          <h1>Share the scenery</h1>
          <p>
            Every theme here is a single compressed stylesheet plus a tiny, dependency-free plugin — all
            released under the MIT license. Download the starter pack for the theme you are viewing, or
            embed the hosted CSS with one line. Every snippet below follows your active theme.
          </p>
          <p>
            Snippets use this site&rsquo;s address, <code>{root}</code>. Hosting the files on another domain
            or inside your own <code>public/</code> folder? Swap that address for your own.
          </p>
        </header>

        <section>
          <header>
            <h2>Take {theme.name} with you</h2>
            <p role="status">
              Active theme: <mark>{theme.name}</mark> · {theme.region}
            </p>
          </header>
          <ul>
            <li>
              <article>
                <span>01 · Download</span>
                <h3>Starter pack</h3>
                <p>
                  A zip holding only the compressed CSS for {theme.name}, the vanilla and React plugins,
                  and the MIT license. Drop the files into your app&rsquo;s static folder and link them.
                </p>
                <footer>
                  <DownloadButton
                    label={`Download ${theme.slug}-theme-pack.zip`}
                    busyLabel="Packing…"
                    task={() => downloadThemePack(theme.slug)}
                  />
                  <a href={themeCssPath(theme.slug)} download={`${theme.slug}.min.css`}>
                    CSS only
                  </a>
                </footer>
              </article>
            </li>
            <li>
              <article>
                <span>02 · Plugins</span>
                <h3>Add theme swapping</h3>
                <p>
                  The plugins swap the stylesheet, remember the visitor&rsquo;s choice in{' '}
                  <code>localStorage</code> and sync across tabs. Grab them alone, or take the whole library
                  of {themeCountLabel}.
                </p>
                <footer>
                  <DownloadButton label="Plugin pack (.zip)" busyLabel="Packing…" task={downloadPluginPack} />
                  <DownloadButton
                    label={`All ${THEMES.length} themes (.zip)`}
                    busyLabel="Packing…"
                    task={() => downloadAllThemesPack(THEMES)}
                  />
                </footer>
              </article>
            </li>
            <li>
              <article>
                <span>03 · Files</span>
                <h3>Direct links</h3>
                <p>
                  The distribution files are plain static assets. Open them to inspect the compressed CSS,
                  the plugin source, or the license before you ship.
                </p>
                <footer>
                  <a href={themeCssPath(theme.slug)} target="_blank" rel="noreferrer">
                    {theme.slug}.min.css
                  </a>
                  <a href={assetPath('plugin/one-click-themes.js')} target="_blank" rel="noreferrer">
                    one-click-themes.js
                  </a>
                  <a href={assetPath('plugin/one-click-themes-react.js')} target="_blank" rel="noreferrer">
                    React plugin
                  </a>
                  <a href={assetPath('LICENSE.txt')} target="_blank" rel="noreferrer">
                    MIT license
                  </a>
                </footer>
              </article>
            </li>
          </ul>
        </section>

        <section>
          <header>
            <h2>Embed in seconds</h2>
            <p>
              Three copy-paste routes, all wired to <code>{theme.slug}</code>. Change the slug to any of
              the {THEMES.length} themes.
            </p>
          </header>
          <ul>
            <li>
              <article>
                <span>01 · HTML</span>
                <h3>One link tag</h3>
                <p>
                  Paste this into your <code>&lt;head&gt;</code>. The stylesheet targets bare semantic tags,
                  so your existing markup stays class-free.
                </p>
                <pre>
                  <code>{htmlSnippet}</code>
                </pre>
                <footer>
                  <CopyButton text={htmlSnippet} label="Copy embed code" />
                </footer>
              </article>
            </li>
            <li>
              <article>
                <span>02 · Plugin</span>
                <h3>Script + theme swap</h3>
                <p>
                  Load the plugin, call <code>init</code>, then switch themes with <code>setTheme</code>.
                  It injects the minified stylesheet and persists the choice.
                </p>
                <pre>
                  <code>{pluginSnippet}</code>
                </pre>
                <footer>
                  <CopyButton text={pluginSnippet} label="Copy plugin snippet" />
                </footer>
              </article>
            </li>
            <li>
              <article>
                <span>03 · React</span>
                <h3>Hook + theme picker</h3>
                <p>
                  Download {reactPluginUrl.split('/').pop()} into your project and let the hook manage the{' '}
                  <code>&lt;link&gt;</code> element and storage.
                </p>
                <pre>
                  <code>{reactSnippet}</code>
                </pre>
                <footer>
                  <CopyButton text={reactSnippet} label="Copy React snippet" />
                </footer>
              </article>
            </li>
          </ul>
        </section>

        <section>
          <header>
            <h2>Theme library</h2>
            <p role="status">
              Previewing <mark>{theme.name}</mark> · {themeCountLabel} across {REGIONS.length} regions, all
              MIT licensed.
            </p>
          </header>
          <table>
            <caption>
              All {themeCountLabel} · preview a theme, download its compressed CSS or copy its embed tag
            </caption>
            <thead>
              <tr>
                <th scope="col">Theme</th>
                <th scope="col">Region</th>
                <th scope="col">Take it with you</th>
              </tr>
            </thead>
            <tbody>
              {THEMES.map((item) => {
                const active = item.slug === theme.slug;
                return (
                  <tr key={item.slug}>
                    <td>
                      <strong>{item.name}</strong>{' '}
                      <small>
                        <code>{item.slug}</code>
                      </small>
                    </td>
                    <td>{item.region}</td>
                    <td>
                      <button
                        type="button"
                        aria-pressed={active}
                        aria-label={`Preview ${item.name}`}
                        onClick={() => onPreview(item.slug)}
                      >
                        {active ? 'Previewing' : 'Preview'}
                      </button>
                      <DownloadButton
                        label="Starter pack"
                        busyLabel="Packing…"
                        aria-label={`Download ${item.name} starter pack`}
                        task={() => downloadThemePack(item.slug)}
                      />
                      <a href={themeCssPath(item.slug)} download={`${item.slug}.min.css`}>
                        CSS
                      </a>
                      <CopyButton
                        text={embedSnippet(item.slug)}
                        label="Copy embed"
                        copiedLabel="Copied!"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <section>
          <header>
            <h2>Layouts</h2>
            <p>
              Dashboard and Map live under <strong>Layouts</strong> in the primary navigation. They
              are full-page layout examples built on the same tag-only markup contract, alongside the
              existing navigation shell layouts and the reusable layout components.
            </p>
          </header>
          <ul>
            <li>
              <article>
                <span>01 · Page layout</span>
                <h3>Dashboard</h3>
                <p>
                  Scenario summary cards paired with a records table. Selecting a scenario updates the
                  summary and table together while the theme stays in place.
                </p>
                <footer>
                  <a
                    href="#dashboard"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate?.('dashboard');
                    }}
                  >
                    Open dashboard
                  </a>
                </footer>
              </article>
            </li>
            <li>
              <article>
                <span>02 · Page layout</span>
                <h3>Map</h3>
                <p>
                  An SVG world map with city markers and regional clusters wired to filters and a
                  live records table. On narrow screens the map scrolls horizontally.
                </p>
                <footer>
                  <a
                    href="#map"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate?.('map');
                    }}
                  >
                    Open map
                  </a>
                </footer>
              </article>
            </li>
            <li>
              <article>
                <span>03 · Shell layout</span>
                <h3>Top bar &amp; sidebar</h3>
                <p>
                  The existing top-bar and sidebar layouts wrap every page. Toggle them from the header;
                  both keep the active theme, navigation structure and layout preference.
                </p>
              </article>
            </li>
            <li>
              <article>
                <span>04 · Layout components</span>
                <h3>PageHeader, SectionHeader, Modal</h3>
                <p>
                  Existing layout components are grouped under <strong>Layouts</strong> in the Components
                  workbench. Each accepts a <code>theme</code> prop and composes with the page layouts.
                </p>
                <footer>
                  <a
                    href="#components"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate?.('components');
                    }}
                  >
                    Open Components
                  </a>
                </footer>
              </article>
            </li>
          </ul>
        </section>

        <section>
          <header>
            <h2>React component library</h2>
            <p>
              The showcase also exposes a reusable component library from{' '}
              <code>src/library/index.js</code>. Every component accepts a <code>theme</code> prop — a
              theme slug or metadata object — and applies that theme&rsquo;s tokens locally with{' '}
              <code>ThemeProvider</code>. Components without a <code>theme</code> prop inherit the
              nearest provider (or fall back to San Francisco), and all accept standard element props
              plus <code>className</code> and <code>style</code>. Mix themes on one page, or drive them
              from state with <code>useThemeState</code>. Try every control in the{' '}
              <a
                href="#components"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate?.('components');
                }}
              >
                metadata-driven component workbench
              </a>
              .
            </p>
          </header>
          <ul>
            <li>
              <article>
                <span>01 · Import</span>
                <h3>Components with a theme prop</h3>
                <p>
                  Add the library CSS once, then import the components and theme helpers directly from{' '}
                  <code>src/library</code>. Components scale with the surrounding container and keep
                  semantic elements underneath.
                </p>
                <pre>
                  <code>{`import { ThemeProvider, Button, Card, Badge } from './library';

export default function App() {
  return (
    <ThemeProvider theme="${theme.slug}">
      <Button>Save changes</Button>
      <Button theme="kyoto" variant="secondary">Kyoto override</Button>
      <Card theme="santorini" title="A theme per component">
        <Badge tone="success">Inherits santorini</Badge>
      </Card>
    </ThemeProvider>
  );
}`}</code>
                </pre>
              </article>
            </li>
            <li>
              <article>
                <span>02 · Metadata props</span>
                <h3>Tables and forms from arrays</h3>
                <p>
                  <code>Table</code> reads column and row descriptors, while <code>Form</code> builds
                  labelled inputs, selects, textareas and checkboxes from field metadata. Empty tables
                  render the <code>empty</code> message automatically.
                </p>
                <pre>
                  <code>{`import { Table, Form } from './library';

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
];

<Table theme="lisbon" columns={columns} rows={rows} caption="Cities" />
<Form
  theme="barcelona"
  title="Workspace details"
  fields={fields}
  submitLabel="Save changes"
  onSubmit={(values) => console.log(values)}
/>`}</code>
                </pre>
              </article>
            </li>
            <li>
              <article>
                <span>03 · State</span>
                <h3>Switch themes programmatically</h3>
                <p>
                  <code>useThemeState</code> returns the current slug, resolved theme metadata, tokens,
                  and helpers to set or randomize the theme. Pass the slug to any component or to{' '}
                  <code>ThemeProvider</code>.
                </p>
                <pre>
                  <code>{`import { useThemeState, ThemeProvider, Button } from './library';

export default function ThemeSwitcher() {
  const { theme, setTheme, randomize, themes } = useThemeState('${theme.slug}');

  return (
    <ThemeProvider theme={theme}>
      <select value={theme} onChange={(e) => setTheme(e.target.value)}>
        {themes.map((item) => (
          <option key={item.slug} value={item.slug}>
            {item.name}
          </option>
        ))}
      </select>
      <Button onClick={randomize}>Surprise me</Button>
    </ThemeProvider>
  );
}`}</code>
                </pre>
              </article>
            </li>
          </ul>
          <table>
            <caption>
              Component catalog · {COMPONENT_CATALOG.length} metadata-driven components
            </caption>
            <thead>
              <tr>
                <th scope="col">Component</th>
                <th scope="col">Group</th>
                <th scope="col">What it provides</th>
              </tr>
            </thead>
            <tbody>
              {COMPONENT_CATALOG.map((entry) => (
                <tr key={entry.id}>
                  <td>
                    <code>{entry.name}</code>
                  </td>
                  <td>{groupLabels.get(entry.group) || entry.group}</td>
                  <td>{entry.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <header>
            <h2>Markup contract &amp; tokens</h2>
            <p>
              Every theme targets tags and tag-to-tag relationships only — no classes, IDs or attribute
              selectors. Follow this skeleton and any of the {THEMES.length} themes will fit.
            </p>
          </header>
          <ul>
            <li>
              <article>
                <span>01 · Skeleton</span>
                <h3>Semantic markup</h3>
                <pre>
                  <code>{SKELETON_SNIPPET}</code>
                </pre>
              </article>
            </li>
            <li>
              <article>
                <span>02 · Overrides</span>
                <h3>Tune with variables</h3>
                <p>
                  Load your own stylesheet after the theme and override the tokens on <code>html</code>.
                  Cards, navigation, tables and focus rings all follow.
                </p>
                <pre>
                  <code>{OVERRIDE_SNIPPET}</code>
                </pre>
              </article>
            </li>
          </ul>
        </section>

        <section>
          <header>
            <h2>Tokens you can override</h2>
            <p>
              Every theme exposes the same custom properties on <code>html</code>, so your overrides keep
              working when you switch themes. Values shown come from {theme.name}.
            </p>
          </header>
          <table>
            <caption>Custom properties · {theme.name}</caption>
            <thead>
              <tr>
                <th scope="col">Token</th>
                <th scope="col">Controls</th>
                <th scope="col">In {theme.name}</th>
              </tr>
            </thead>
            <tbody>
              {tokenRows.map(([token, controls, value]) => (
                <tr key={token}>
                  <td>
                    <code>{token}</code>
                  </td>
                  <td>{controls}</td>
                  <td>
                    <code>{value}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <header>
            <h2>MIT licensed, free to ship</h2>
            <p>
              Use these themes in personal, commercial and client work, modify them, and bundle them in
              your products. Keep the license notice with the files.
            </p>
          </header>
          <article>
            <span>License</span>
            <h3>MIT — permissive, with attribution</h3>
            <p>
              The {THEMES.length} stylesheets, both plugins and this showcase are released under the MIT
              License. You may use, copy, modify, merge, publish, distribute, sublicense and sell copies
              of them; just include the copyright notice and permission notice in all copies or
              substantial portions. The software is provided &ldquo;as is&rdquo;, without warranty of any
              kind. Webfont families are referenced by name only and are not bundled — load them from your
              own font provider or override the font variables.
            </p>
            <footer>
              <a href={assetPath('LICENSE.txt')} target="_blank" rel="noreferrer">
                Read the full MIT license
              </a>
            </footer>
          </article>
        </section>
      </section>
    </main>
  );
}
