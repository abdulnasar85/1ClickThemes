export const SCENARIOS = [
  {
    slug: 'visitor-flow',
    code: '01',
    title: 'Visitor flow',
    short: 'Arrivals',
    metric: 'Arrivals',
    unit: 'k visits',
    summary: 'Where people arrive, linger, and spend their first afternoon.',
    note: 'Arrival volume and dwell time across the network.',
    format: (n) => `${Math.round(n * 1.8)}k`,
  },
  {
    slug: 'night-economy',
    code: '02',
    title: 'Night economy',
    short: 'Late spend',
    metric: 'Late-night spend',
    unit: '$',
    summary: 'After-dark footfall and the venues keeping the lights on.',
    note: 'Late-night spending and venue occupancy after 21:00.',
    format: (n) => `$${Math.round(n * 3.4)}k`,
  },
  {
    slug: 'local-makers',
    code: '03',
    title: 'Local makers',
    short: 'Maker sales',
    metric: 'Maker sales',
    unit: '$',
    summary: 'Independent studios, craft markets, and small-batch revenue.',
    note: 'Independent maker revenue and workshop bookings.',
    format: (n) => `$${Math.round(n * 2.1)}k`,
  },
  {
    slug: 'green-routes',
    code: '04',
    title: 'Green routes',
    short: 'Low-carbon trips',
    metric: 'Low-carbon trips',
    unit: '%',
    summary: 'Transit, cycling, and walking share across each destination.',
    note: 'Share of trips made by transit, bike, or on foot.',
    format: (n) => `${Math.round(n)}%`,
  },
  {
    slug: 'heritage-pulse',
    code: '05',
    title: 'Heritage pulse',
    short: 'Heritage visits',
    metric: 'Heritage visits',
    unit: 'k visits',
    summary: 'Cultural sites, guided walks, and conservation attention.',
    note: 'Visits to heritage sites and cultural programming.',
    format: (n) => `${Math.round(n * 1.35)}k`,
  },
  {
    slug: 'digital-nomads',
    code: '06',
    title: 'Digital nomads',
    short: 'Long stays',
    metric: 'Long-stay bookings',
    unit: 'nights',
    summary: 'Month-long stays, coworking desks, and neighborhood rhythm.',
    note: 'Bookings of 28 nights or more and coworking demand.',
    format: (n) => `${Math.round(n * 0.7)}k`,
  },
];

export const LOCATIONS = [
  { city: 'New Orleans', region: 'United States', lat: 29.95, lon: -90.07 },
  { city: 'Yosemite', region: 'United States', lat: 37.86, lon: -119.54 },
  { city: 'Brooklyn', region: 'United States', lat: 40.68, lon: -73.94 },
  { city: 'Havana', region: 'Latin America', lat: 23.11, lon: -82.37 },
  { city: 'Torres del Paine', region: 'Latin America', lat: -50.94, lon: -73.41 },
  { city: 'Oaxaca', region: 'Latin America', lat: 17.07, lon: -96.73 },
  { city: 'Lisbon', region: 'Europe', lat: 38.72, lon: -9.14 },
  { city: 'Reykjavik', region: 'Europe', lat: 64.15, lon: -21.94 },
  { city: 'Venice', region: 'Europe', lat: 45.44, lon: 12.32 },
  { city: 'Marrakech', region: 'Africa', lat: 31.63, lon: -7.99 },
  { city: 'Cape Town', region: 'Africa', lat: -33.92, lon: 18.42 },
  { city: 'Zanzibar', region: 'Africa', lat: -6.16, lon: 39.2 },
  { city: 'Kyoto', region: 'Asia', lat: 35.01, lon: 135.77 },
  { city: 'Jaipur', region: 'Asia', lat: 26.91, lon: 75.79 },
  { city: 'Petra', region: 'Asia', lat: 30.33, lon: 35.44 },
  { city: 'Sydney', region: 'Oceania', lat: -33.87, lon: 151.21 },
  { city: 'Queenstown', region: 'Oceania', lat: -45.03, lon: 168.66 },
  { city: 'Uluru', region: 'Oceania', lat: -25.34, lon: 131.04 },
];

export const MAP_CLUSTERS = [
  { region: 'United States', label: 'United States', lat: 52, lon: -98, short: 'US' },
  { region: 'Latin America', label: 'Latin America', lat: -12, lon: -52, short: 'LATAM' },
  { region: 'Europe', label: 'Europe', lat: 57, lon: 32, short: 'EUR' },
  { region: 'Africa', label: 'Africa', lat: 8, lon: 10, short: 'AFR' },
  { region: 'Asia', label: 'Asia', lat: 36, lon: 104, short: 'ASIA' },
  { region: 'Oceania', label: 'Oceania', lat: -9, lon: 148, short: 'OCE' },
];

const statusFor = (change) => {
  if (change >= 5.2) return 'Accelerating';
  if (change >= 0.8) return 'Steady';
  if (change >= -1.5) return 'Softening';
  return 'Needs care';
};

const changeFor = (scenarioIndex, locationIndex) => {
  const raw = ((scenarioIndex * 17 + locationIndex * 29) % 91) / 10 - 2.2;
  return Math.round(raw * 10) / 10;
};

export const RECORDS = SCENARIOS.flatMap((scenario, scenarioIndex) =>
  LOCATIONS.map((location, locationIndex) => {
    const base = 38 + ((scenarioIndex * 23 + locationIndex * 17) % 47);
    const change = changeFor(scenarioIndex, locationIndex);
    const trend = change >= 0 ? 'up' : 'down';
    return {
      key: `${scenario.slug}-${location.city.toLowerCase().replaceAll(' ', '-')}`,
      scenario: scenario.slug,
      scenarioTitle: scenario.title,
      city: location.city,
      region: location.region,
      lat: location.lat,
      lon: location.lon,
      signal: scenario.metric,
      raw: base,
      value: scenario.format(base),
      change: `${change >= 0 ? '+' : ''}${change.toFixed(1)}%`,
      changeNumber: change,
      trend,
      status: statusFor(change),
    };
  }),
);

export const scenarioSummary = (scenarioSlug) => {
  const rows = RECORDS.filter((record) => record.scenario === scenarioSlug);
  const average = rows.reduce((total, record) => total + record.raw, 0) / rows.length;
  const change =
    rows.reduce((total, record) => total + record.changeNumber, 0) / rows.length;
  const scenario = SCENARIOS.find((item) => item.slug === scenarioSlug);
  return {
    value: scenario.format(average),
    change: `${change >= 0 ? '+' : ''}${change.toFixed(1)}%`,
    records: rows.length,
    trend: change >= 0 ? 'up' : 'down',
  };
};

export const projectPoint = (lat, lon) => ({
  x: ((lon + 180) / 360) * 1000,
  y: ((90 - lat) / 180) * 500,
});

export const filterRecords = (records, filter) => {
  if (!filter || filter.type === 'all') return records;
  if (filter.type === 'city') {
    return records.filter((record) => record.city === filter.value);
  }
  if (filter.type === 'region') {
    return records.filter((record) => record.region === filter.value);
  }
  return records;
};
