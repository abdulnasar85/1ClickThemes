/*! 1 Click Themes Factory plugin v1.0.0 | MIT License | 117 city-born themes */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else if (typeof define === 'function' && define.amd) define(factory);
  else root.OneClickThemes = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var VERSION = '1.0.0';
  var THEMES = [{"slug":"san-francisco","name":"San Francisco","region":"United States"},{"slug":"new-york","name":"New York","region":"United States"},{"slug":"los-angeles","name":"Los Angeles","region":"United States"},{"slug":"new-orleans","name":"New Orleans","region":"United States"},{"slug":"yosemite","name":"Yosemite","region":"United States"},{"slug":"brooklyn","name":"Brooklyn","region":"United States"},{"slug":"chicago","name":"Chicago","region":"United States"},{"slug":"santa-fe","name":"Santa Fe","region":"United States"},{"slug":"joshua-tree","name":"Joshua Tree","region":"United States"},{"slug":"nashville","name":"Nashville","region":"United States"},{"slug":"seattle","name":"Seattle","region":"United States"},{"slug":"miami","name":"Miami","region":"United States"},{"slug":"monument-valley","name":"Monument Valley","region":"United States"},{"slug":"havana","name":"Havana","region":"Latin America"},{"slug":"rio-de-janeiro","name":"Rio de Janeiro","region":"Latin America"},{"slug":"oaxaca","name":"Oaxaca","region":"Latin America"},{"slug":"cartagena","name":"Cartagena","region":"Latin America"},{"slug":"cusco","name":"Cusco","region":"Latin America"},{"slug":"torres-del-paine","name":"Torres del Paine","region":"Latin America"},{"slug":"valparaiso","name":"Valparaíso","region":"Latin America"},{"slug":"buenos-aires","name":"Buenos Aires","region":"Latin America"},{"slug":"tulum","name":"Tulum","region":"Latin America"},{"slug":"atacama","name":"Atacama","region":"Latin America"},{"slug":"lisbon","name":"Lisbon","region":"Europe"},{"slug":"barcelona","name":"Barcelona","region":"Europe"},{"slug":"venice","name":"Venice","region":"Europe"},{"slug":"copenhagen","name":"Copenhagen","region":"Europe"},{"slug":"reykjavik","name":"Reykjavik","region":"Europe"},{"slug":"edinburgh","name":"Edinburgh","region":"Europe"},{"slug":"prague","name":"Prague","region":"Europe"},{"slug":"santorini","name":"Santorini","region":"Europe"},{"slug":"amsterdam","name":"Amsterdam","region":"Europe"},{"slug":"athens","name":"Athens","region":"Europe"},{"slug":"rome","name":"Rome","region":"Europe"},{"slug":"marrakech","name":"Marrakech","region":"Africa"},{"slug":"cape-town","name":"Cape Town","region":"Africa"},{"slug":"cairo","name":"Cairo","region":"Africa"},{"slug":"zanzibar","name":"Zanzibar","region":"Africa"},{"slug":"nairobi","name":"Nairobi","region":"Africa"},{"slug":"lagos","name":"Lagos","region":"Africa"},{"slug":"dakar","name":"Dakar","region":"Africa"},{"slug":"addis-ababa","name":"Addis Ababa","region":"Africa"},{"slug":"tunis","name":"Tunis","region":"Africa"},{"slug":"serengeti","name":"Serengeti","region":"Africa"},{"slug":"kyoto","name":"Kyoto","region":"Asia"},{"slug":"tokyo","name":"Tokyo","region":"Asia"},{"slug":"seoul","name":"Seoul","region":"Asia"},{"slug":"bangkok","name":"Bangkok","region":"Asia"},{"slug":"singapore","name":"Singapore","region":"Asia"},{"slug":"jaipur","name":"Jaipur","region":"Asia"},{"slug":"istanbul","name":"Istanbul","region":"Asia"},{"slug":"petra","name":"Petra","region":"Asia"},{"slug":"hoi-an","name":"Hoi An","region":"Asia"},{"slug":"bali","name":"Bali","region":"Asia"},{"slug":"sydney","name":"Sydney","region":"Oceania"},{"slug":"melbourne","name":"Melbourne","region":"Oceania"},{"slug":"auckland","name":"Auckland","region":"Oceania"},{"slug":"queenstown","name":"Queenstown","region":"Oceania"},{"slug":"uluru","name":"Uluru","region":"Oceania"},{"slug":"great-barrier-reef","name":"Great Barrier Reef","region":"Oceania"},{"slug":"tasmania","name":"Tasmania","region":"Oceania"},{"slug":"fiji","name":"Fiji","region":"Oceania"},{"slug":"bora-bora","name":"Bora Bora","region":"Oceania"},{"slug":"milford-sound","name":"Milford Sound","region":"Oceania"},{"slug":"chennai","name":"Chennai","region":"Asia"},{"slug":"coimbatore","name":"Coimbatore","region":"Asia"},{"slug":"delhi","name":"Delhi","region":"Asia"},{"slug":"mumbai","name":"Mumbai","region":"Asia"},{"slug":"varanasi","name":"Varanasi","region":"Asia"},{"slug":"karachi","name":"Karachi","region":"Asia"},{"slug":"lahore","name":"Lahore","region":"Asia"},{"slug":"dhaka","name":"Dhaka","region":"Asia"},{"slug":"colombo","name":"Colombo","region":"Asia"},{"slug":"kathmandu","name":"Kathmandu","region":"Asia"},{"slug":"thimphu","name":"Thimphu","region":"Asia"},{"slug":"male","name":"Malé","region":"Asia"},{"slug":"dubai","name":"Dubai","region":"Asia"},{"slug":"doha","name":"Doha","region":"Asia"},{"slug":"riyadh","name":"Riyadh","region":"Asia"},{"slug":"muscat","name":"Muscat","region":"Asia"},{"slug":"amman","name":"Amman","region":"Asia"},{"slug":"beirut","name":"Beirut","region":"Asia"},{"slug":"jerusalem","name":"Jerusalem","region":"Asia"},{"slug":"baghdad","name":"Baghdad","region":"Asia"},{"slug":"kuwait-city","name":"Kuwait City","region":"Asia"},{"slug":"manama","name":"Manama","region":"Asia"},{"slug":"mecca","name":"Mecca","region":"Asia"},{"slug":"medina","name":"Medina","region":"Asia"},{"slug":"gaza-city","name":"Gaza City","region":"Asia"},{"slug":"casablanca","name":"Casablanca","region":"Africa"},{"slug":"algiers","name":"Algiers","region":"Africa"},{"slug":"beijing","name":"Beijing","region":"Asia"},{"slug":"shanghai","name":"Shanghai","region":"Asia"},{"slug":"xian","name":"Xi'an","region":"Asia"},{"slug":"chengdu","name":"Chengdu","region":"Asia"},{"slug":"hong-kong","name":"Hong Kong","region":"Asia"},{"slug":"hanoi","name":"Hanoi","region":"Asia"},{"slug":"ho-chi-minh-city","name":"Ho Chi Minh City","region":"Asia"},{"slug":"phnom-penh","name":"Phnom Penh","region":"Asia"},{"slug":"vientiane","name":"Vientiane","region":"Asia"},{"slug":"yangon","name":"Yangon","region":"Asia"},{"slug":"kuala-lumpur","name":"Kuala Lumpur","region":"Asia"},{"slug":"jakarta","name":"Jakarta","region":"Asia"},{"slug":"manila","name":"Manila","region":"Asia"},{"slug":"samarkand","name":"Samarkand","region":"Asia"},{"slug":"almaty","name":"Almaty","region":"Asia"},{"slug":"bishkek","name":"Bishkek","region":"Asia"},{"slug":"dushanbe","name":"Dushanbe","region":"Asia"},{"slug":"accra","name":"Accra","region":"Africa"},{"slug":"abidjan","name":"Abidjan","region":"Africa"},{"slug":"kinshasa","name":"Kinshasa","region":"Africa"},{"slug":"windhoek","name":"Windhoek","region":"Africa"},{"slug":"antananarivo","name":"Antananarivo","region":"Africa"},{"slug":"tbilisi","name":"Tbilisi","region":"Europe"},{"slug":"mexico-city","name":"Mexico City","region":"Latin America"},{"slug":"lima","name":"Lima","region":"Latin America"},{"slug":"bogota","name":"Bogotá","region":"Latin America"}];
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
      scriptBase = src.replace(/plugin\/[^/?#]+(?:[?#].*)?$/, '');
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
