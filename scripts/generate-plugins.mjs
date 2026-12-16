import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { REGIONS, THEMES } from '../src/data/themes.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, '..', 'public', 'plugin');
const VERSION = '1.0.0';

const registry = THEMES.map(({ slug, name, region }) => ({ slug, name, region }));

const vanilla = `/*! 1 Click Themes Factory plugin v${VERSION} | MIT License | ${THEMES.length} city-born themes */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else if (typeof define === 'function' && define.amd) define(factory);
  else root.OneClickThemes = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var VERSION = '${VERSION}';
  var THEMES = ${JSON.stringify(registry)};
  var DEFAULT_THEME = THEMES[0].slug;
  var state = {
    slug: null,
    baseUrl: null,
    storageKey: 'one-click-theme',
    persist: true,
    link: null,
    listeners: [],
    storageBound: false
  };

  var scriptBase = '';
  try {
    if (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) {
      var src = document.currentScript.src;
      scriptBase = src.replace(/plugin\\/[^/?#]+(?:[?#].*)?$/, '');
      if (scriptBase === src) scriptBase = '';
    }
  } catch (error) {
    scriptBase = '';
  }

  function findTheme(slug) {
    for (var i = 0; i < THEMES.length; i += 1) {
      if (THEMES[i].slug === slug) return THEMES[i];
    }
    return null;
  }

  function normalizeBase(baseUrl) {
    var base = baseUrl || scriptBase || '/';
    if (base.charAt(base.length - 1) !== '/') base += '/';
    return base;
  }

  function readSaved() {
    if (!state.persist) return null;
    try {
      var value = window.localStorage.getItem(state.storageKey);
      return value && findTheme(value) ? value : null;
    } catch (error) {
      return null;
    }
  }

  function writeSaved(slug) {
    if (!state.persist) return;
    try {
      window.localStorage.setItem(state.storageKey, slug);
    } catch (error) {
      /* storage can be unavailable in private or sandboxed contexts */
    }
  }

  function linkFor(slug) {
    var safe = findTheme(slug) ? slug : DEFAULT_THEME;
    return normalizeBase(state.baseUrl) + 'themes/' + safe + '.min.css';
  }

  function applyLink(slug) {
    if (typeof document === 'undefined') return null;
    if (!state.link) {
      state.link = document.querySelector('link[data-one-click-theme]');
      if (!state.link) {
        state.link = document.createElement('link');
        state.link.rel = 'stylesheet';
        state.link.setAttribute('data-one-click-theme', '');
        (document.head || document.documentElement).appendChild(state.link);
      }
    }
    var href = linkFor(slug);
    if (state.link.getAttribute('href') !== href) state.link.setAttribute('href', href);
    return state.link;
  }

  function notify(slug) {
    var info = findTheme(slug);
    for (var i = 0; i < state.listeners.length; i += 1) {
      try {
        state.listeners[i](slug, info);
      } catch (error) {
        /* keep other listeners running */
      }
    }
  }

  function bindStorage() {
    if (state.storageBound || typeof window === 'undefined') return;
    state.storageBound = true;
    window.addEventListener('storage', function (event) {
      if (event.key !== state.storageKey || !event.newValue) return;
      if (!findTheme(event.newValue) || event.newValue === state.slug) return;
      state.slug = event.newValue;
      applyLink(state.slug);
      notify(state.slug);
    });
  }

  function setTheme(slug) {
    if (!findTheme(slug)) {
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('[OneClickThemes] Unknown theme: ' + slug);
      }
      return null;
    }
    state.slug = slug;
    applyLink(slug);
    writeSaved(slug);
    notify(slug);
    return slug;
  }

  function init(options) {
    options = options || {};
    state.baseUrl = normalizeBase(options.baseUrl || state.baseUrl || scriptBase || '/');
    state.storageKey = options.storageKey || 'one-click-theme';
    state.persist = options.persist !== false;
    var respectSaved = options.respectSaved !== false;
    var saved = respectSaved ? readSaved() : null;
    var requested = options.theme && findTheme(options.theme) ? options.theme : null;
    var slug = saved || requested || state.slug || DEFAULT_THEME;
    state.slug = slug;
    applyLink(slug);
    writeSaved(slug);
    bindStorage();
    return api;
  }

  var api = {
    version: VERSION,
    themes: THEMES,
    init: init,
    setTheme: setTheme,
    getTheme: function () {
      return state.slug;
    },
    getThemeInfo: function () {
      return findTheme(state.slug);
    },
    url: function (slug) {
      return linkFor(slug);
    },
    random: function () {
      var pool = [];
      for (var i = 0; i < THEMES.length; i += 1) {
        if (THEMES[i].slug !== state.slug) pool.push(THEMES[i].slug);
      }
      return setTheme(pool[Math.floor(Math.random() * pool.length)]);
    },
    onChange: function (listener) {
      if (typeof listener !== 'function') return function () {};
      state.listeners.push(listener);
      return function () {
        var index = state.listeners.indexOf(listener);
        if (index !== -1) state.listeners.splice(index, 1);
      };
    }
  };

  return api;
});
`;

const react = `/*! 1 Click Themes Factory React plugin v${VERSION} | MIT License | ${THEMES.length} city-born themes */
import { useCallback, useEffect, useState } from 'react';

export const THEMES = ${JSON.stringify(registry, null, 2)};

export const REGIONS = ${JSON.stringify(REGIONS)};

export const DEFAULT_THEME = THEMES[0].slug;

const DEFAULT_STORAGE_KEY = 'one-click-theme';

export function isTheme(slug) {
  return THEMES.some((theme) => theme.slug === slug);
}

export function normalizeBaseUrl(baseUrl) {
  const base = baseUrl || '/';
  return base.endsWith('/') ? base : base + '/';
}

export function themeHref(slug, baseUrl = '/') {
  const safe = isTheme(slug) ? slug : DEFAULT_THEME;
  return normalizeBaseUrl(baseUrl) + 'themes/' + safe + '.min.css';
}

function readSaved(storageKey) {
  try {
    const value = window.localStorage.getItem(storageKey);
    return value && isTheme(value) ? value : null;
  } catch (error) {
    return null;
  }
}

/**
 * Loads a 1 Click Themes stylesheet, keeps it in sync with state and persists
 * the visitor's choice in localStorage. Returns { theme, themeInfo, setTheme,
 * randomize, themes }.
 */
export function useOneClickTheme(initialTheme = DEFAULT_THEME, options = {}) {
  const {
    baseUrl = '/',
    storageKey = DEFAULT_STORAGE_KEY,
    persist = true,
    respectSaved = true,
  } = options;

  const [theme, setThemeState] = useState(() => {
    if (typeof window === 'undefined') return isTheme(initialTheme) ? initialTheme : DEFAULT_THEME;
    const saved = persist && respectSaved ? readSaved(storageKey) : null;
    return saved || (isTheme(initialTheme) ? initialTheme : DEFAULT_THEME);
  });

  useEffect(() => {
    if (!persist) return;
    try {
      window.localStorage.setItem(storageKey, theme);
    } catch (error) {
      /* storage can be unavailable in private or sandboxed contexts */
    }
  }, [theme, persist, storageKey]);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    let link = document.querySelector('link[data-one-click-theme]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.setAttribute('data-one-click-theme', '');
      document.head.appendChild(link);
    }
    link.setAttribute('href', themeHref(theme, baseUrl));
    return undefined;
  }, [theme, baseUrl]);

  const setTheme = useCallback((next) => {
    if (isTheme(next)) setThemeState(next);
    return next;
  }, []);

  const randomize = useCallback(() => {
    setThemeState((current) => {
      const pool = THEMES.filter((item) => item.slug !== current);
      return pool[Math.floor(Math.random() * pool.length)].slug;
    });
  }, []);

  const themeInfo = THEMES.find((item) => item.slug === theme) || THEMES[0];

  return { theme, themeInfo, setTheme, randomize, themes: THEMES };
}

export default useOneClickTheme;
`;

await mkdir(OUT_DIR, { recursive: true });
await writeFile(join(OUT_DIR, 'one-click-themes.js'), vanilla, 'utf8');
await writeFile(join(OUT_DIR, 'one-click-themes-react.js'), react, 'utf8');
console.log(
  `Generated plugin files in public/plugin (one-click-themes.js ${(vanilla.length / 1024).toFixed(1)} KB, react ${(react.length / 1024).toFixed(1)} KB)`,
);
