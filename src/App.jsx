import { useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { REGIONS, THEMES } from './data/themes.js';
import { RECORDS, SCENARIOS, filterRecords, scenarioSummary } from './data/mock.js';
import SiteNav from './components/SiteNav.jsx';
import Motif from './components/Motif.jsx';
import DataTable from './components/DataTable.jsx';
import WorldMap from './components/WorldMap.jsx';
import DocsPage from './components/DocsPage.jsx';
import PlaygroundPage from './components/PlaygroundPage.jsx';
import FitTitle from './components/FitTitle.jsx';
import { preloadThemeFonts, runThemeTransition, themeStylesheetHref } from './lib/themeTransition.js';
import { assetPath } from './lib/downloads.js';

const PAGE_HASHES = ['home', 'dashboard', 'map', 'playground', 'docs'];
const PAGE_TITLES = {
  home: 'Home',
  dashboard: 'Dashboard',
  map: 'Map',
  playground: 'Playground',
  docs: 'Docs & downloads',
};

function pageFromHash() {
  const hash = window.location.hash.replace('#', '');
  return PAGE_HASHES.includes(hash) ? hash : 'home';
}

function randomSlug(current) {
  const pool = THEMES.filter((theme) => theme.slug !== current);
  return pool[Math.floor(Math.random() * pool.length)].slug;
}

export default function App() {
  const [page, setPage] = useState(pageFromHash);
  const [selectedSlug, setSelectedSlug] = useState(() => {
    const saved = window.localStorage.getItem('one-click-theme');
    return THEMES.some((theme) => theme.slug === saved) ? saved : THEMES[0].slug;
  });
  const [appliedSlug, setAppliedSlug] = useState(selectedSlug);
  const [readySlug, setReadySlug] = useState(null);
  const [layout, setLayout] = useState(() =>
    window.localStorage.getItem('one-click-layout') === 'side' ? 'side' : 'top',
  );
  const [activeScenario, setActiveScenario] = useState(SCENARIOS[0].slug);
  const [mapFilter, setMapFilter] = useState({ type: 'all', value: '' });

  const theme = THEMES.find((item) => item.slug === appliedSlug) || THEMES[0];
  const themeIndex = THEMES.findIndex((item) => item.slug === theme.slug);
  const themeHref = themeStylesheetHref(theme.slug);

  useEffect(() => {
    if (selectedSlug === appliedSlug) return undefined;
    const slug = selectedSlug;
    const nextTheme = THEMES.find((item) => item.slug === slug);
    if (!nextTheme) return undefined;

    let cancelled = false;
    const preload = document.createElement('link');
    preload.rel = 'preload';
    preload.as = 'style';
    preload.href = themeStylesheetHref(slug);
    preload.dataset.oneClickThemePreload = slug;

    const apply = () => {
      if (cancelled) return;
      const commit = () => {
        if (cancelled) return;
        flushSync(() => {
          setAppliedSlug(slug);
          setReadySlug(slug);
        });
      };
      runThemeTransition(commit);
    };

    const ready = () => {
      if (cancelled) return;
      preloadThemeFonts(nextTheme).then(apply, apply);
    };

    preload.addEventListener('load', ready, { once: true });
    preload.addEventListener('error', ready, { once: true });
    document.head.appendChild(preload);

    return () => {
      cancelled = true;
      preload.remove();
    };
  }, [selectedSlug, appliedSlug]);

  useEffect(() => {
    window.localStorage.setItem('one-click-theme', selectedSlug);
  }, [selectedSlug]);

  useEffect(() => {
    document.title = `${theme.name} · ${PAGE_TITLES[page]} · 1 Click Themes Factory`;
  }, [theme.name, page]);

  useEffect(() => {
    window.localStorage.setItem('one-click-layout', layout);
  }, [layout]);

  useEffect(() => {
    const onPop = () => setPage(pageFromHash());
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
  }, []);

  const go = (next) => {
    setPage(next);
    if (window.location.hash !== `#${next}`) {
      window.history.pushState(null, '', `#${next}`);
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  const pickScenario = (slug) => {
    setActiveScenario(slug);
    go('dashboard');
  };

  const pickRegion = (region) => {
    setMapFilter({ type: 'region', value: region });
    go('map');
  };

  const pickCity = (city) => {
    setMapFilter({ type: 'city', value: city });
    go('map');
  };

  const resetMap = () => setMapFilter({ type: 'all', value: '' });

  const mapRows = useMemo(() => filterRecords(RECORDS, mapFilter), [mapFilter]);
  const mapFilterLabel =
    mapFilter.type === 'all'
      ? 'all locations'
      : mapFilter.type === 'city'
        ? mapFilter.value
        : `${mapFilter.value} region`;

  const active = SCENARIOS.find((scenario) => scenario.slug === activeScenario) || SCENARIOS[0];
  const activeSummary = scenarioSummary(active.slug);
  const dashboardRows = useMemo(
    () => RECORDS.filter((record) => record.scenario === active.slug),
    [active.slug],
  );

  const navProps = {
    page,
    activeScenario,
    mapFilter,
    onNavigate: go,
    onPickScenario: pickScenario,
    onPickRegion: pickRegion,
    onPickCity: pickCity,
  };

  const toggleLayout = () => setLayout((current) => (current === 'top' ? 'side' : 'top'));

  return (
    <>
      <link
        key={theme.slug}
        rel="stylesheet"
        href={themeHref}
        onLoad={() => setReadySlug(theme.slug)}
        onError={() => setReadySlug(theme.slug)}
      />

      <header>
        <a href="#home" onClick={(event) => { event.preventDefault(); go('home'); }}>
          1 Click Themes <span>Factory</span>
        </a>
        {layout === 'top' && <SiteNav {...navProps} />}
        <section>
          <label>
            Theme
            <select
              value={selectedSlug}
              onChange={(event) => setSelectedSlug(event.target.value)}
              aria-label="Choose a theme"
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
          <button type="button" onClick={() => setSelectedSlug(randomSlug(selectedSlug))}>
            Surprise me
          </button>
          <button type="button" onClick={toggleLayout}>
            {layout === 'top' ? 'Sidebar view' : 'Top menu'}
          </button>
        </section>
      </header>

      {layout === 'side' && (
        <aside>
          <h2>Browse</h2>
          <SiteNav {...navProps} />
          <p>
            {THEMES.length} themes · {REGIONS.length} regions
          </p>
        </aside>
      )}

      {page === 'home' && (
        <main>
          <section>
            <header>
              <p>
                {theme.region} · Theme {String(themeIndex + 1).padStart(2, '0')} of {THEMES.length}
              </p>
              <FitTitle active={readySlug === theme.slug} fitKey={`${theme.slug}-${layout}`}>
                {theme.name}
              </FitTitle>
              <p>{theme.tagline}</p>
              <p>
                <a href="#dashboard" onClick={(event) => { event.preventDefault(); go('dashboard'); }}>
                  Open dashboard
                </a>
                <a href="#map" onClick={(event) => { event.preventDefault(); go('map'); }}>
                  Explore the map
                </a>
                <a href="#docs" onClick={(event) => { event.preventDefault(); go('docs'); }}>
                  Download this theme
                </a>
              </p>
            </header>

            <figure>
              <Motif theme={theme} />
              <figcaption>
                <span>{theme.region}</span>
                <strong>{theme.motifLabel}</strong>
              </figcaption>
            </figure>

            <section>
              <header>
                <h2>Four ways to wander</h2>
                <p>Every card is live. Pick a path and the theme travels with you.</p>
              </header>
              <ul>
                <li>
                  <article>
                    <span>01 · Signals</span>
                    <h3>Signal dashboard</h3>
                    <p>Compare six scenarios through summary cards, then read the records underneath.</p>
                    <a href="#dashboard" onClick={(event) => { event.preventDefault(); go('dashboard'); }}>
                      Open dashboard
                    </a>
                  </article>
                </li>
                <li>
                  <article>
                    <span>02 · Geography</span>
                    <h3>World map</h3>
                    <p>Choose a city marker or a regional cluster to filter the live data table.</p>
                    <a href="#map" onClick={(event) => { event.preventDefault(); go('map'); }}>
                      Explore the map
                    </a>
                  </article>
                </li>
                <li>
                  <article>
                    <span>03 · Theme atlas</span>
                    <h3>Shuffle the scenery</h3>
                    <p>
                      Currently {theme.name} in {theme.region}. Jump to another of the {THEMES.length} city-born
                      themes.
                    </p>
                    <footer>
                      <button type="button" onClick={() => setSelectedSlug(randomSlug(selectedSlug))}>
                        Surprise me
                      </button>
                    </footer>
                  </article>
                </li>
                <li>
                  <article>
                    <span>04 · Navigation</span>
                    <h3>Switch your route</h3>
                    <p>
                      The same menu becomes a top bar or a multilevel sidebar, and it remembers your theme.
                    </p>
                    <footer>
                      <button type="button" onClick={toggleLayout}>
                        {layout === 'top' ? 'Try the sidebar' : 'Try the top menu'}
                      </button>
                    </footer>
                  </article>
                </li>
              </ul>
            </section>
          </section>
        </main>
      )}

      {page === 'dashboard' && (
        <main>
          <section>
            <header>
              <p>Dashboard · Live scenario board</p>
              <h1>Signals in motion</h1>
              <p>
                Choose a scenario card. The summary and the table below update together, while your theme
                stays exactly where you left it.
              </p>
            </header>

            <section>
              <header>
                <h2>Scenarios</h2>
                <p role="status">
                  Active scenario: <mark>{active.title}</mark>
                </p>
              </header>
              <ul>
                {SCENARIOS.map((scenario) => {
                  const summary = scenarioSummary(scenario.slug);
                  const selected = scenario.slug === active.slug;
                  return (
                    <li key={scenario.slug}>
                      <article>
                        <button
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setActiveScenario(scenario.slug)}
                        >
                          <span>
                            {scenario.code} · {scenario.short}
                          </span>
                          <strong>{scenario.title}</strong>
                          <b>{summary.value}</b>
                          <small>
                            {summary.change} · {summary.records} records
                          </small>
                          <em>{scenario.summary}</em>
                          {selected ? <mark>Active scenario</mark> : <small>Select scenario</small>}
                        </button>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </section>

            <DataTable
              rows={dashboardRows}
              title={`${active.title} records`}
              subtitle={`${active.note} Average change ${activeSummary.change} across ${dashboardRows.length} locations.`}
              caption={`${active.title} · ${active.metric} by location`}
            />
          </section>
        </main>
      )}

      {page === 'map' && (
        <main>
          <section>
            <header>
              <p>Map · Six regions, eighteen cities</p>
              <h1>Find your coordinates</h1>
              <p>
                Select a glowing city marker to isolate that destination, or a numbered cluster to widen the view
                to its region. The table below follows your choice.
              </p>
            </header>

            <WorldMap
              records={RECORDS}
              visibleCount={mapRows.length}
              filter={mapFilter}
              filterLabel={mapFilterLabel}
              onFilter={setMapFilter}
              onReset={resetMap}
            />

            <DataTable
              rows={mapRows}
              showScenario
              title="Records in view"
              subtitle={`Filtered by ${mapFilterLabel} · ${mapRows.length} of ${RECORDS.length} records. Choose another marker or cluster to change the table.`}
              caption={`${mapFilterLabel} · all scenarios`}
            />
          </section>
        </main>
      )}

      {page === 'playground' && <PlaygroundPage initialTheme={theme.slug} />}

      {page === 'docs' && <DocsPage theme={theme} onPreview={setSelectedSlug} onNavigate={go} />}

      <footer>
        <p>
          <strong>1 Click Themes Factory</strong> · {theme.name}, {theme.region}
        </p>
        <nav aria-label="Resources">
          <a href="#docs" onClick={(event) => { event.preventDefault(); go('docs'); }}>
            Docs &amp; downloads
          </a>
          <a href={assetPath('LICENSE.txt')} target="_blank" rel="noreferrer">
            MIT license
          </a>
        </nav>
        <p>
          {THEMES.length} city-born themes · semantic HTML · tag-only styling · MIT licensed.
        </p>
      </footer>
    </>
  );
}
