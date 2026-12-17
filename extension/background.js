importScripts('theme-data.js');

const STORAGE_KEY = 'one-click-theme-extension';
const DEFAULTS = Object.freeze({
  enabled: false,
  theme: ONE_CLICK_THEMES[0].slug,
});
const THEME_BY_SLUG = new Map(ONE_CLICK_THEMES.map((theme) => [theme.slug, theme]));
const STYLE_ID = 'one-click-theme-extension-style';
const CSS_CACHE = new Map();

function normalizeState(raw) {
  const state = { ...DEFAULTS, ...(raw || {}) };
  if (!THEME_BY_SLUG.has(state.theme)) state.theme = DEFAULTS.theme;
  state.enabled = Boolean(state.enabled);
  return state;
}

async function readState() {
  const stored = await chrome.storage.sync.get(STORAGE_KEY);
  return normalizeState(stored[STORAGE_KEY]);
}

async function writeState(next) {
  const state = normalizeState(next);
  await chrome.storage.sync.set({ [STORAGE_KEY]: state });
  return state;
}

function isWebPage(url = '') {
  return /^https?:\/\//i.test(url) || /^file:\/\//i.test(url);
}

function cssFiles(slug) {
  return [`themes/${slug}.min.css`];
}

async function loadThemeCss(slug) {
  if (!CSS_CACHE.has(slug)) {
    const response = await fetch(chrome.runtime.getURL(`themes/${slug}.min.css`));
    if (!response.ok) throw new Error(`Could not load ${slug}.`);
    CSS_CACHE.set(slug, await response.text());
  }
  return CSS_CACHE.get(slug);
}

async function removeTheme(tabId, slug) {
  try {
    await chrome.scripting.removeCSS({
      target: { tabId },
      files: cssFiles(slug),
      origin: 'AUTHOR',
    });
  } catch {
    // Chrome pages, the Web Store, and discarded tabs cannot be styled.
  }

  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      func: (styleId) => document.getElementById(styleId)?.remove(),
      args: [STYLE_ID],
    });
  } catch {
    // The fallback stylesheet may already be gone with the page.
  }
}

async function insertTheme(tabId, slug) {
  try {
    await chrome.scripting.insertCSS({
      target: { tabId },
      files: cssFiles(slug),
      origin: 'AUTHOR',
    });
  } catch {
    // Ignore restricted pages; the popup remains usable elsewhere.
  }

  try {
    const css = await loadThemeCss(slug);
    await chrome.scripting.executeScript({
      target: { tabId },
      func: (styleId, themeCss) => {
        let style = document.getElementById(styleId);
        if (!style) {
          style = document.createElement('style');
          style.id = styleId;
          (document.head || document.documentElement).append(style);
        }
        style.textContent = themeCss;
      },
      args: [STYLE_ID, css],
    });
  } catch {
    // Some pages block injected style elements; insertCSS above is the fallback.
  }
}

async function forEachWebTab(callback) {
  const tabs = await chrome.tabs.query({});
  await Promise.all(
    tabs
      .filter((tab) => Number.isInteger(tab.id) && isWebPage(tab.url))
      .map((tab) => callback(tab.id)),
  );
}

async function removeFromTabs(slug) {
  await forEachWebTab((tabId) => removeTheme(tabId, slug));
}

async function applyToTabs(slug) {
  await forEachWebTab((tabId) => insertTheme(tabId, slug));
}

async function applyState(patch) {
  const previous = await readState();
  const next = await writeState({ ...previous, ...patch });

  if (next.enabled) {
    if (!previous.enabled || previous.theme !== next.theme) {
      await removeFromTabs(previous.theme);
      await applyToTabs(next.theme);
    }
  } else {
    await removeFromTabs(previous.theme);
    if (next.theme !== previous.theme) await removeFromTabs(next.theme);
  }

  return next;
}

function pickRandomTheme(currentSlug) {
  const choices = ONE_CLICK_THEMES.filter((theme) => theme.slug !== currentSlug);
  return choices[Math.floor(Math.random() * choices.length)] || ONE_CLICK_THEMES[0];
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  (async () => {
    switch (message?.type) {
      case 'get-state':
        return readState();
      case 'set-theme': {
        if (!THEME_BY_SLUG.has(message.slug)) {
          throw new Error('Unknown theme.');
        }
        return applyState({ theme: message.slug, enabled: true });
      }
      case 'set-enabled':
        return applyState({ enabled: Boolean(message.enabled) });
      case 'toggle': {
        const state = await readState();
        return applyState({ enabled: !state.enabled });
      }
      case 'randomize': {
        const state = await readState();
        return applyState({
          theme: pickRandomTheme(state.theme).slug,
          enabled: true,
        });
      }
      default:
        throw new Error('Unknown extension request.');
    }
  })()
    .then((state) => sendResponse({ ok: true, state }))
    .catch((error) => sendResponse({ ok: false, error: error.message }));

  return true;
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status !== 'complete' || !isWebPage(tab.url)) return;
  readState()
    .then((state) => {
      if (state.enabled) insertTheme(tabId, state.theme);
    })
    .catch(() => {});
});

chrome.commands.onCommand.addListener((command) => {
  if (command !== 'toggle-themes') return;
  readState()
    .then((state) => applyState({ enabled: !state.enabled }))
    .catch(() => {});
});

chrome.runtime.onInstalled.addListener(() => {
  readState()
    .then((state) => {
      if (state.enabled) return applyToTabs(state.theme);
      return undefined;
    })
    .catch(() => {});
});

chrome.runtime.onStartup.addListener(() => {
  readState()
    .then((state) => {
      if (state.enabled) return applyToTabs(state.theme);
      return undefined;
    })
    .catch(() => {});
});
