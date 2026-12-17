import { copyFile, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { THEMES, REGIONS } from '../src/data/themes.js';

const root = new URL('../', import.meta.url);
const extensionDir = new URL('extension/', root);
const sourceThemes = new URL('public/themes/', root);
const targetThemes = new URL('themes/', extensionDir);

await mkdir(targetThemes, { recursive: true });

const expected = new Set(THEMES.map((theme) => `${theme.slug}.min.css`));
for (const file of await readdir(targetThemes)) {
  if (file.endsWith('.min.css') && !expected.has(file)) {
    await rm(new URL(file, targetThemes));
  }
}

for (const theme of THEMES) {
  await copyFile(
    new URL(`${theme.slug}.min.css`, sourceThemes),
    new URL(`${theme.slug}.min.css`, targetThemes),
  );
}

const registry = THEMES.map((theme) => ({
  slug: theme.slug,
  name: theme.name,
  region: theme.region,
  tagline: theme.tagline,
  colors: [
    theme.palette.bg,
    theme.palette.surface,
    theme.palette.accent,
    theme.palette.accent2,
  ],
}));

const output = `/*! 1 Click Themes Factory — generated extension registry. Run \`npm run extension\` to refresh. */
var ONE_CLICK_REGIONS = ${JSON.stringify(REGIONS, null, 2)};
var ONE_CLICK_THEMES = ${JSON.stringify(registry, null, 2)};
`;

await writeFile(new URL('theme-data.js', extensionDir), output);
await copyFile(new URL('LICENSE', root), new URL('LICENSE.txt', extensionDir));

console.log(`Synced ${THEMES.length} themes into extension/ (${fileURLToPath(extensionDir)})`);
