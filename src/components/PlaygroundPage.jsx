import { useMemo, useState } from 'react';
import { REGIONS, THEMES } from '../data/themes.js';
import {
  CATALOG_BY_ID,
  COMPONENT_CATALOG,
  COMPONENT_GROUPS,
  ThemeProvider,
} from '../library/index.js';
import CopyButton from './CopyButton.jsx';
import './PlaygroundPage.css';

const DEFAULT_VALUES = Object.fromEntries(
  COMPONENT_CATALOG.map((entry) => [entry.id, structuredClone(entry.defaults)]),
);

const THEME_BY_SLUG = new Map(THEMES.map((theme) => [theme.slug, theme]));

const SWATCH_KEYS = ['bg', 'surface', 'accent', 'accent2', 'text'];

function jsonKey(componentId, prop) {
  return `${componentId}:${prop}`;
}

export default function PlaygroundPage({ initialTheme = 'san-francisco' }) {
  const [activeId, setActiveId] = useState(COMPONENT_CATALOG[0].id);
  const [themeSlug, setThemeSlug] = useState(() =>
    THEME_BY_SLUG.has(initialTheme) ? initialTheme : THEMES[0].slug,
  );
  const [values, setValues] = useState(() => structuredClone(DEFAULT_VALUES));
  const [jsonDrafts, setJsonDrafts] = useState({});
  const [jsonErrors, setJsonErrors] = useState({});

  const active = CATALOG_BY_ID.get(activeId) || COMPONENT_CATALOG[0];
  const props = values[active.id];
  const themeInfo = THEME_BY_SLUG.get(themeSlug) || THEMES[0];
  const snippet = useMemo(() => active.snippet(props, themeSlug), [active, props, themeSlug]);

  const setProp = (prop, value) => {
    setValues((previous) => ({
      ...previous,
      [active.id]: { ...previous[active.id], [prop]: value },
    }));
  };

  const updateJson = (control, raw) => {
    const key = jsonKey(active.id, control.prop);
    setJsonDrafts((previous) => ({ ...previous, [key]: raw }));
    try {
      const parsed = JSON.parse(raw);
      setValues((previous) => ({
        ...previous,
        [active.id]: { ...previous[active.id], [control.prop]: parsed },
      }));
      setJsonErrors((previous) => {
        if (!(key in previous)) return previous;
        const next = { ...previous };
        delete next[key];
        return next;
      });
    } catch (error) {
      setJsonErrors((previous) => ({ ...previous, [key]: `Invalid JSON — ${error.message}` }));
    }
  };

  const resetActive = () => {
    setValues((previous) => ({
      ...previous,
      [active.id]: structuredClone(active.defaults),
    }));
    setJsonDrafts((previous) => {
      const next = { ...previous };
      for (const control of active.controls) {
        if (control.type === 'json') delete next[jsonKey(active.id, control.prop)];
      }
      return next;
    });
    setJsonErrors((previous) => {
      const next = { ...previous };
      for (const control of active.controls) {
        if (control.type === 'json') delete next[jsonKey(active.id, control.prop)];
      }
      return next;
    });
  };

  const randomizeTheme = () => {
    const pool = THEMES.filter((item) => item.slug !== themeSlug);
    setThemeSlug(pool[Math.floor(Math.random() * pool.length)]?.slug || THEMES[0].slug);
  };

  const renderControl = (control) => {
    const key = jsonKey(active.id, control.prop);
    const inputId = `playground-${active.id}-${control.prop}`;
    const value = props[control.prop];

    if (control.type === 'boolean') {
      return (
        <label className="playground-control playground-control--switch" key={control.prop} htmlFor={inputId}>
          <input
            id={inputId}
            type="checkbox"
            checked={Boolean(value)}
            onChange={(event) => setProp(control.prop, event.target.checked)}
          />
          <span>{control.label}</span>
          {control.help && <small>{control.help}</small>}
        </label>
      );
    }

    if (control.type === 'select') {
      return (
        <label className="playground-control" key={control.prop} htmlFor={inputId}>
          <span className="playground-control__label">{control.label}</span>
          <select
            id={inputId}
            value={String(value ?? '')}
            onChange={(event) => {
              const raw = event.target.value;
              const matched = control.options.find((option) => String(option) === raw);
              setProp(control.prop, matched !== undefined ? matched : raw);
            }}
          >
            {control.options.map((option) => (
              <option key={String(option)} value={String(option)}>
                {String(option) || 'None'}
              </option>
            ))}
          </select>
          {control.help && <small>{control.help}</small>}
        </label>
      );
    }

    if (control.type === 'json') {
      const raw = jsonDrafts[key] ?? JSON.stringify(value, null, 2);
      const error = jsonErrors[key];
      return (
        <label className="playground-control" key={control.prop} htmlFor={inputId}>
          <span className="playground-control__label">{control.label}</span>
          <textarea
            id={inputId}
            className="playground-control__json"
            rows={7}
            value={raw}
            spellCheck="false"
            onChange={(event) => updateJson(control, event.target.value)}
            aria-invalid={error ? 'true' : undefined}
          />
          {error ? (
            <small className="playground-control__error" role="alert">
              {error}
            </small>
          ) : (
            control.help && <small>{control.help}</small>
          )}
        </label>
      );
    }

    if (control.type === 'textarea') {
      return (
        <label className="playground-control" key={control.prop} htmlFor={inputId}>
          <span className="playground-control__label">{control.label}</span>
          <textarea
            id={inputId}
            rows={3}
            value={value ?? ''}
            onChange={(event) => setProp(control.prop, event.target.value)}
          />
          {control.help && <small>{control.help}</small>}
        </label>
      );
    }

    if (control.type === 'number') {
      return (
        <label className="playground-control" key={control.prop} htmlFor={inputId}>
          <span className="playground-control__label">{control.label}</span>
          <input
            id={inputId}
            type="number"
            value={value ?? ''}
            onChange={(event) => setProp(control.prop, Number(event.target.value))}
          />
          {control.help && <small>{control.help}</small>}
        </label>
      );
    }

    return (
      <label className="playground-control" key={control.prop} htmlFor={inputId}>
        <span className="playground-control__label">{control.label}</span>
        <input
          id={inputId}
          type="text"
          value={value ?? ''}
          onChange={(event) => setProp(control.prop, event.target.value)}
        />
        {control.help && <small>{control.help}</small>}
      </label>
    );
  };

  return (
    <main>
      <section>
        <header>
          <p>Component library · Metadata-driven playground</p>
          <h1>Build with every city</h1>
          <p>
            Reusable React components that take a <code>theme</code> prop. Every color, font, radius,
            shadow, texture and display treatment is derived from the same metadata that generates the
            standalone theme CSS. Change props in the playground, or switch the preview theme without
            touching the rest of the page.
          </p>
          <p>
            Use the library from <code>src/library/index.js</code>:
            <code>
              {' '}
              import {'{ ThemeProvider, Button, Table, Form }'} from &apos;./library&apos;;
            </code>
          </p>
        </header>

        <section className="playground-board" aria-label="Component playground">
          <header>
            <h2>Playground</h2>
            <p role="status">
              Previewing <mark>{active.name}</mark> in <mark>{themeInfo.name}</mark> · {themeInfo.region}
            </p>
          </header>

          <div className="playground-layout">
            <nav className="playground-components" aria-label="Component list">
              {COMPONENT_GROUPS.map((group) => {
                const entries = COMPONENT_CATALOG.filter((entry) => entry.group === group.id);
                return (
                  <div className="playground-group" key={group.id}>
                    <h3>{group.label}</h3>
                    <ul>
                      {entries.map((entry) => {
                        const selected = entry.id === active.id;
                        return (
                          <li key={entry.id}>
                            <button
                              type="button"
                              className={selected ? 'is-active' : undefined}
                              aria-pressed={selected}
                              onClick={() => setActiveId(entry.id)}
                            >
                              {entry.name}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </nav>

            <div className="playground-stage">
              <div className="playground-theme-bar">
                <label>
                  Preview theme
                  <select
                    value={themeSlug}
                    onChange={(event) => setThemeSlug(event.target.value)}
                    aria-label="Preview theme"
                  >
                    {REGIONS.map((region) => (
                      <optgroup label={region} key={region}>
                        {THEMES.filter((item) => item.region === region).map((item) => (
                          <option value={item.slug} key={item.slug}>
                            {item.name}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </label>
                <button type="button" onClick={randomizeTheme}>
                  Surprise me
                </button>
                <span className="playground-theme-name">
                  {themeInfo.name} · {themeInfo.region}
                </span>
                <span className="playground-swatches" aria-hidden="true">
                  {SWATCH_KEYS.map((key) => (
                    <span key={key} style={{ backgroundColor: themeInfo.palette[key] }} />
                  ))}
                </span>
              </div>

              <div className="playground-preview">
                <ThemeProvider theme={themeSlug} className="playground-canvas">
                  <div className="playground-preview-inner">
                    {active.render({ ...props, theme: themeSlug })}
                  </div>
                </ThemeProvider>
              </div>

              <p className="playground-tagline">{themeInfo.tagline}</p>
            </div>

            <aside className="playground-controls" aria-label={`${active.name} properties`}>
              <header>
                <h3>{active.name} props</h3>
                <p>{active.description}</p>
              </header>
              <div className="playground-control-list">{active.controls.map(renderControl)}</div>
              <footer>
                <button type="button" onClick={resetActive}>
                  Reset props
                </button>
              </footer>
            </aside>
          </div>
        </section>

        <section className="playground-code" aria-label="Generated code">
          <header>
            <h2>Copy the JSX</h2>
            <p>
              The snippet mirrors the controls above. Every component also accepts a <code>theme</code>{' '}
              slug (or full theme metadata object) so you can switch themes declaratively or from state.
            </p>
          </header>
          <div className="playground-code-grid">
            <article>
              <span>Generated · {active.name}</span>
              <h3>{themeInfo.name} example</h3>
              <pre>
                <code>{snippet}</code>
              </pre>
              <footer>
                <CopyButton text={snippet} label="Copy JSX" />
              </footer>
            </article>
            <article>
              <span>Programmatic theme</span>
              <h3>State-driven switching</h3>
              <pre>
                <code>{`import { useThemeState, Button, Card } from './library';

export default function Toolbar() {
  const { theme, setTheme, randomize, themes } = useThemeState('${themeSlug}');

  return (
    <Card theme={theme} title="Current theme">
      <select value={theme} onChange={(e) => setTheme(e.target.value)}>
        {themes.map((item) => (
          <option key={item.slug} value={item.slug}>{item.name}</option>
        ))}
      </select>
      <Button theme={theme} onClick={randomize}>Surprise me</Button>
    </Card>
  );
}`}</code>
              </pre>
            </article>
          </div>
        </section>

        <section className="playground-props" aria-label="Component props reference">
          <header>
            <h2>{active.name} props</h2>
            <p>
              Metadata drives both this reference and the playground controls. Every component accepts
              a <code>theme</code> prop plus standard element props.
            </p>
          </header>
          <table>
            <caption>
              {active.name} · {active.controls.length + 1} props documented
            </caption>
            <thead>
              <tr>
                <th scope="col">Prop</th>
                <th scope="col">Type</th>
                <th scope="col">Default</th>
                <th scope="col">What it does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>theme</code>
                </td>
                <td>theme slug | metadata</td>
                <td>
                  <code>san-francisco</code> or nearest provider
                </td>
                <td>Applies that theme&rsquo;s palette, type, shape, shadow and texture tokens.</td>
              </tr>
              {active.controls.map((control) => {
                const defaultValue = active.defaults[control.prop];
                const displayDefault =
                  typeof defaultValue === 'string'
                    ? `"${defaultValue}"`
                    : typeof defaultValue === 'object'
                      ? `${Array.isArray(defaultValue) ? 'Array' : 'Object'} (${JSON.stringify(defaultValue).length} chars)`
                      : String(defaultValue);
                return (
                  <tr key={control.prop}>
                    <td>
                      <code>{control.prop}</code>
                    </td>
                    <td>{control.type}</td>
                    <td>
                      <code>{displayDefault}</code>
                    </td>
                    <td>{control.help}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </section>
    </main>
  );
}
