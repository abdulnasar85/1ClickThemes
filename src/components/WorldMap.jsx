import { LOCATIONS, MAP_CLUSTERS, projectPoint } from '../data/mock.js';

const LABEL_OFFSETS = {
  'New Orleans': [0, 26],
  Yosemite: [0, -14],
  Brooklyn: [0, -14],
  Havana: [34, 16],
  'Torres del Paine': [-26, 20],
  Oaxaca: [-38, 16],
  Lisbon: [0, -14],
  Reykjavik: [0, -14],
  Venice: [0, -14],
  Marrakech: [-40, 8],
  'Cape Town': [0, 24],
  Zanzibar: [44, 8],
  Kyoto: [0, -14],
  Jaipur: [-36, 10],
  Petra: [34, -6],
  Sydney: [0, 24],
  Queenstown: [-48, 18],
  Uluru: [-38, -4],
};

const LAND = [
  'M 28 74 L 78 58 L 128 64 L 168 54 L 212 70 L 246 62 L 286 78 L 330 74 L 352 96 L 336 118 L 310 122 L 300 140 L 282 148 L 268 170 L 252 176 L 244 198 L 224 202 L 212 186 L 198 196 L 186 180 L 170 168 L 158 148 L 138 140 L 124 120 L 100 112 L 82 94 L 54 92 Z',
  'M 350 38 L 398 30 L 420 52 L 408 84 L 380 96 L 356 80 Z',
  'M 244 198 Q 262 224 286 232 L 300 246 L 292 254 L 272 238 L 252 218 Z',
  'M 296 246 L 330 240 L 360 258 L 378 288 L 370 320 L 356 356 L 344 398 L 330 428 L 318 408 L 304 362 L 292 318 L 286 278 Z',
  'M 470 118 L 488 96 L 512 88 L 540 78 L 574 82 L 600 96 L 590 112 L 568 116 L 552 130 L 534 134 L 516 148 L 494 142 L 480 132 Z',
  'M 530 52 L 558 46 L 580 60 L 576 84 L 552 80 L 536 70 Z',
  'M 462 104 L 476 94 L 482 110 L 470 122 Z',
  'M 486 176 L 522 166 L 560 172 L 592 166 L 612 182 L 606 212 L 618 238 L 610 272 L 590 304 L 574 334 L 558 350 L 548 332 L 532 300 L 520 268 L 502 244 L 492 216 L 480 196 Z',
  'M 608 296 L 620 288 L 624 312 L 612 330 L 604 316 Z',
  'M 590 96 L 620 76 L 660 62 L 704 66 L 744 54 L 790 62 L 830 58 L 866 76 L 890 88 L 906 112 L 890 128 L 868 134 L 852 154 L 824 162 L 804 182 L 782 196 L 760 186 L 742 172 L 720 180 L 700 166 L 680 172 L 664 152 L 640 144 L 620 128 L 600 116 Z',
  'M 710 180 L 742 186 L 750 214 L 734 238 L 718 214 Z',
  'M 790 230 L 820 220 L 850 224 L 870 238 L 850 246 L 816 244 L 796 250 Z',
  'M 838 252 L 860 248 L 872 262 L 850 266 Z',
  'M 870 140 L 884 126 L 892 144 L 878 160 Z',
  'M 842 318 L 874 302 L 908 306 L 932 322 L 940 346 L 924 366 L 896 374 L 868 362 L 846 346 Z',
  'M 956 360 L 966 352 L 970 372 L 958 384 Z',
  'M 944 340 L 952 334 L 954 348 L 946 352 Z',
  'M 872 262 L 900 256 L 916 266 L 898 276 L 878 274 Z',
  'M 80 472 L 180 462 L 320 474 L 460 464 L 620 474 L 760 462 L 900 474 L 930 500 L 60 500 Z',
];

export default function WorldMap({ records, visibleCount, filter, filterLabel, onFilter, onReset }) {
  const regionCounts = records.reduce((counts, record) => {
    counts[record.region] = (counts[record.region] || 0) + 1;
    return counts;
  }, {});

  const sameFilter = (type, value) => filter.type === type && filter.value === value;

  const select = (next) => {
    if (sameFilter(next.type, next.value)) {
      onReset();
    } else {
      onFilter(next);
    }
  };

  const keySelect = (event, next) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      select(next);
    }
  };

  return (
    <figure>
      <svg
        viewBox="0 0 1000 500"
        role="group"
        aria-label="Interactive world map. Choose a region cluster or a city marker to filter the table below."
      >
        <title>Interactive world map</title>
        <rect x="0" y="0" width="1000" height="500" rx="26" fill="var(--map-water)" />
        <g fill="none" stroke="var(--map-grid)" strokeWidth="1" opacity="0.55">
          <path d="M 0 83.3 H 1000 M 0 166.7 H 1000 M 0 250 H 1000 M 0 333.3 H 1000 M 0 416.7 H 1000" />
          <path d="M 166.7 0 V 500 M 333.3 0 V 500 M 500 0 V 500 M 666.7 0 V 500 M 833.3 0 V 500" />
        </g>
        <g fill="var(--map-land)" stroke="var(--map-stroke)" strokeWidth="1.8" strokeLinejoin="round">
          {LAND.map((d, index) => (
            <path key={index} d={d} />
          ))}
        </g>
        <g fill="var(--map-land-2)" opacity="0.5">
          <ellipse cx="300" cy="190" rx="10" ry="5" />
          <ellipse cx="322" cy="202" rx="7" ry="4" />
          <ellipse cx="338" cy="208" rx="10" ry="4" />
          <ellipse cx="912" cy="288" rx="7" ry="3" />
          <ellipse cx="934" cy="298" rx="6" ry="3" />
          <ellipse cx="790" cy="264" rx="8" ry="3" />
          <ellipse cx="500" cy="64" rx="12" ry="5" />
        </g>

        <g>
          {MAP_CLUSTERS.map((cluster) => {
            const point = projectPoint(cluster.lat, cluster.lon);
            const active = sameFilter('region', cluster.region);
            const count = regionCounts[cluster.region] || 0;
            return (
              <g
                key={cluster.region}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                aria-label={`${cluster.label} region cluster, ${count} records. Filter table by ${cluster.label}.`}
                onClick={() => select({ type: 'region', value: cluster.region })}
                onKeyDown={(event) => keySelect(event, { type: 'region', value: cluster.region })}
              >
                <title>{`${cluster.label} cluster — ${count} records`}</title>
                <circle cx={point.x} cy={point.y} r="34" fill="var(--accent)" opacity="0.12" />
                {active && (
                  <circle cx={point.x} cy={point.y} r="38" fill="none" stroke="var(--accent)" strokeWidth="3" />
                )}
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="26"
                  fill="var(--accent)"
                  stroke="var(--bg)"
                  strokeWidth="3"
                />
                <circle cx={point.x - 8} cy={point.y - 9} r="8" fill="var(--on-accent)" opacity="0.16" />
                <text
                  x={point.x}
                  y={point.y + 5}
                  textAnchor="middle"
                  fill="var(--on-accent)"
                  fontFamily="var(--font-accent)"
                  fontSize="15"
                  fontWeight="700"
                >
                  {count}
                </text>
                <text
                  x={point.x}
                  y={point.y + 45}
                  textAnchor="middle"
                  fill="var(--text)"
                  fontFamily="var(--font-accent)"
                  fontSize="10.5"
                  fontWeight="600"
                  letterSpacing="1.2"
                >
                  {cluster.short}
                </text>
              </g>
            );
          })}
        </g>

        <g>
          {LOCATIONS.map((location) => {
            const point = projectPoint(location.lat, location.lon);
            const active = sameFilter('city', location.city);
            const [dx, dy] = LABEL_OFFSETS[location.city] || [0, -14];
            return (
              <g
                key={location.city}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                aria-label={`${location.city}, ${location.region}. Filter table by ${location.city}.`}
                onClick={() => select({ type: 'city', value: location.city })}
                onKeyDown={(event) => keySelect(event, { type: 'city', value: location.city })}
              >
                <title>{`${location.city}, ${location.region}`}</title>
                {active && (
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="16"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="3"
                  />
                )}
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={active ? 8.5 : 6}
                  fill={active ? 'var(--accent)' : 'var(--accent-2)'}
                  stroke="var(--bg)"
                  strokeWidth="2.5"
                />
                <text
                  x={point.x + dx}
                  y={point.y + dy}
                  textAnchor="middle"
                  fill="var(--text)"
                  fontFamily="var(--font-accent)"
                  fontSize="10.5"
                  fontWeight={active ? '700' : '500'}
                  opacity={active ? '1' : '0.82'}
                >
                  {location.city}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
      <figcaption>
        <span>
          Showing <strong>{filterLabel}</strong> · {visibleCount} of {records.length} records
        </span>
        <nav aria-label="Map filters">
          <button type="button" onClick={onReset}>
            All locations
          </button>
        </nav>
      </figcaption>
    </figure>
  );
}
