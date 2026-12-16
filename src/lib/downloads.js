import { createZip } from './zip.js';

const rawBase = import.meta.env.BASE_URL || '/';
const BASE = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

const PLUGIN_FILES = ['plugin/one-click-themes.js', 'plugin/one-click-themes-react.js'];
const cache = new Map();

export function assetPath(path) {
  return `${BASE}${String(path).replace(/^\/+/, '')}`;
}

export function absoluteUrl(path) {
  return `${window.location.origin}${assetPath(path)}`;
}

export function siteRootUrl() {
  return `${window.location.origin}${BASE}`;
}

export function themeCssPath(slug, minified = true) {
  return assetPath(`themes/${slug}${minified ? '.min' : ''}.css`);
}

export function embedSnippet(slug) {
  return `<link rel="stylesheet" href="${absoluteUrl(`themes/${slug}.min.css`)}">`;
}

async function fetchText(path) {
  const url = assetPath(path);
  if (!cache.has(url)) {
    const request = fetch(url).then((response) => {
      if (!response.ok) throw new Error(`Could not load ${path} (${response.status})`);
      return response.text();
    });
    cache.set(url, request);
    request.catch(() => cache.delete(url));
  }
  return cache.get(url);
}

function triggerDownload(filename, blob) {
  const href = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(href), 2000);
}

async function pluginFiles() {
  const [plugin, reactPlugin, license] = await Promise.all([
    fetchText(PLUGIN_FILES[0]),
    fetchText(PLUGIN_FILES[1]),
    fetchText('LICENSE.txt'),
  ]);
  return { plugin, reactPlugin, license };
}

/** Compressed CSS for one theme, both plugins and the MIT license. */
export async function downloadThemePack(slug) {
  const [css, files] = await Promise.all([fetchText(`themes/${slug}.min.css`), pluginFiles()]);
  const blob = createZip([
    { name: `${slug}.min.css`, data: css },
    { name: 'one-click-themes.js', data: files.plugin },
    { name: 'one-click-themes-react.js', data: files.reactPlugin },
    { name: 'LICENSE.txt', data: files.license },
  ]);
  triggerDownload(`${slug}-theme-pack.zip`, blob);
}

/** Both plugins and the MIT license, without any theme CSS. */
export async function downloadPluginPack() {
  const files = await pluginFiles();
  const blob = createZip([
    { name: 'one-click-themes.js', data: files.plugin },
    { name: 'one-click-themes-react.js', data: files.reactPlugin },
    { name: 'LICENSE.txt', data: files.license },
  ]);
  triggerDownload('one-click-themes-plugins.zip', blob);
}

/** Every compressed theme stylesheet, both plugins and the MIT license. */
export async function downloadAllThemesPack(themes) {
  const [files, ...sheets] = await Promise.all([
    pluginFiles(),
    ...themes.map((theme) => fetchText(`themes/${theme.slug}.min.css`)),
  ]);
  const zipFiles = themes.map((theme, index) => ({
    name: `themes/${theme.slug}.min.css`,
    data: sheets[index],
  }));
  zipFiles.push(
    { name: 'plugin/one-click-themes.js', data: files.plugin },
    { name: 'plugin/one-click-themes-react.js', data: files.reactPlugin },
    { name: 'LICENSE.txt', data: files.license },
  );
  triggerDownload('one-click-themes-all.zip', createZip(zipFiles));
}
