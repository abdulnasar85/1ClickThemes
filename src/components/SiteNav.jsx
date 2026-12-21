import { SCENARIOS } from '../data/mock.js';

const REGION_GROUPS = [
  {
    title: 'Americas',
    regions: ['United States', 'Latin America'],
  },
  {
    title: 'Europe & Africa',
    regions: ['Europe', 'Africa'],
  },
  {
    title: 'Asia & Oceania',
    regions: ['Asia', 'Oceania'],
  },
];

export default function SiteNav({ page, activeScenario, mapFilter, onNavigate, onPickScenario, onPickRegion, onPickCity }) {
  const prevent = (action) => (event) => {
    event.preventDefault();
    action();
  };

  const isRegionActive = (region) =>
    page === 'map' && mapFilter.type === 'region' && mapFilter.value === region;

  const isCityActive = (city) =>
    page === 'map' && mapFilter.type === 'city' && mapFilter.value === city;

  return (
    <nav aria-label="Primary">
      <ul>
        <li>
          <a href="#home" onClick={prevent(() => onNavigate('home'))}>
            {page === 'home' ? <mark>Home</mark> : 'Home'}
          </a>
        </li>
        <li>
          <a href="#dashboard" onClick={prevent(() => onNavigate('dashboard'))}>
            {page === 'dashboard' ? <mark>Dashboard</mark> : 'Dashboard'}
          </a>
        </li>
        <li>
          <a href="#map" onClick={prevent(() => onNavigate('map'))}>
            {page === 'map' && mapFilter.type === 'all' ? <mark>Map</mark> : 'Map'}
          </a>
        </li>
        <li>
          <a href="#playground" onClick={prevent(() => onNavigate('playground'))}>
            {page === 'playground' ? <mark>Playground</mark> : 'Playground'}
          </a>
        </li>
        <li>
          <a href="#docs" onClick={prevent(() => onNavigate('docs'))}>
            {page === 'docs' ? <mark>Docs</mark> : 'Docs'}
          </a>
        </li>
        <li>
          <details>
            <summary>Regions</summary>
            <ul>
              {REGION_GROUPS.map((group) => (
                <li key={group.title}>
                  <details>
                    <summary>{group.title}</summary>
                    <ul>
                      {group.regions.map((region) => (
                        <li key={region}>
                          <a href="#map" onClick={prevent(() => onPickRegion(region))}>
                            {isRegionActive(region) ? <mark>{region}</mark> : region}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ))}
              <li>
                <a href="#map" onClick={prevent(() => onPickCity('Kyoto'))}>
                  {isCityActive('Kyoto') ? <mark>Kyoto spotlight</mark> : 'Kyoto spotlight'}
                </a>
              </li>
            </ul>
          </details>
        </li>
        <li>
          <details>
            <summary>Scenarios</summary>
            <ul>
              {SCENARIOS.map((scenario) => (
                <li key={scenario.slug}>
                  <a href="#dashboard" onClick={prevent(() => onPickScenario(scenario.slug))}>
                    {page === 'dashboard' && activeScenario === scenario.slug ? (
                      <mark>{scenario.title}</mark>
                    ) : (
                      scenario.title
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </li>
      </ul>
    </nav>
  );
}
