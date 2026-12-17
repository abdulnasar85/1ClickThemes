/*! 1 Click Themes Factory React plugin v1.0.0 | MIT License | 117 city-born themes */
import { useCallback, useEffect, useState } from 'react';

export const THEMES = [
  {
    "slug": "san-francisco",
    "name": "San Francisco",
    "region": "United States"
  },
  {
    "slug": "new-york",
    "name": "New York",
    "region": "United States"
  },
  {
    "slug": "los-angeles",
    "name": "Los Angeles",
    "region": "United States"
  },
  {
    "slug": "new-orleans",
    "name": "New Orleans",
    "region": "United States"
  },
  {
    "slug": "yosemite",
    "name": "Yosemite",
    "region": "United States"
  },
  {
    "slug": "brooklyn",
    "name": "Brooklyn",
    "region": "United States"
  },
  {
    "slug": "chicago",
    "name": "Chicago",
    "region": "United States"
  },
  {
    "slug": "santa-fe",
    "name": "Santa Fe",
    "region": "United States"
  },
  {
    "slug": "joshua-tree",
    "name": "Joshua Tree",
    "region": "United States"
  },
  {
    "slug": "nashville",
    "name": "Nashville",
    "region": "United States"
  },
  {
    "slug": "seattle",
    "name": "Seattle",
    "region": "United States"
  },
  {
    "slug": "miami",
    "name": "Miami",
    "region": "United States"
  },
  {
    "slug": "monument-valley",
    "name": "Monument Valley",
    "region": "United States"
  },
  {
    "slug": "havana",
    "name": "Havana",
    "region": "Latin America"
  },
  {
    "slug": "rio-de-janeiro",
    "name": "Rio de Janeiro",
    "region": "Latin America"
  },
  {
    "slug": "oaxaca",
    "name": "Oaxaca",
    "region": "Latin America"
  },
  {
    "slug": "cartagena",
    "name": "Cartagena",
    "region": "Latin America"
  },
  {
    "slug": "cusco",
    "name": "Cusco",
    "region": "Latin America"
  },
  {
    "slug": "torres-del-paine",
    "name": "Torres del Paine",
    "region": "Latin America"
  },
  {
    "slug": "valparaiso",
    "name": "Valparaíso",
    "region": "Latin America"
  },
  {
    "slug": "buenos-aires",
    "name": "Buenos Aires",
    "region": "Latin America"
  },
  {
    "slug": "tulum",
    "name": "Tulum",
    "region": "Latin America"
  },
  {
    "slug": "atacama",
    "name": "Atacama",
    "region": "Latin America"
  },
  {
    "slug": "lisbon",
    "name": "Lisbon",
    "region": "Europe"
  },
  {
    "slug": "barcelona",
    "name": "Barcelona",
    "region": "Europe"
  },
  {
    "slug": "venice",
    "name": "Venice",
    "region": "Europe"
  },
  {
    "slug": "copenhagen",
    "name": "Copenhagen",
    "region": "Europe"
  },
  {
    "slug": "reykjavik",
    "name": "Reykjavik",
    "region": "Europe"
  },
  {
    "slug": "edinburgh",
    "name": "Edinburgh",
    "region": "Europe"
  },
  {
    "slug": "prague",
    "name": "Prague",
    "region": "Europe"
  },
  {
    "slug": "santorini",
    "name": "Santorini",
    "region": "Europe"
  },
  {
    "slug": "amsterdam",
    "name": "Amsterdam",
    "region": "Europe"
  },
  {
    "slug": "athens",
    "name": "Athens",
    "region": "Europe"
  },
  {
    "slug": "rome",
    "name": "Rome",
    "region": "Europe"
  },
  {
    "slug": "marrakech",
    "name": "Marrakech",
    "region": "Africa"
  },
  {
    "slug": "cape-town",
    "name": "Cape Town",
    "region": "Africa"
  },
  {
    "slug": "cairo",
    "name": "Cairo",
    "region": "Africa"
  },
  {
    "slug": "zanzibar",
    "name": "Zanzibar",
    "region": "Africa"
  },
  {
    "slug": "nairobi",
    "name": "Nairobi",
    "region": "Africa"
  },
  {
    "slug": "lagos",
    "name": "Lagos",
    "region": "Africa"
  },
  {
    "slug": "dakar",
    "name": "Dakar",
    "region": "Africa"
  },
  {
    "slug": "addis-ababa",
    "name": "Addis Ababa",
    "region": "Africa"
  },
  {
    "slug": "tunis",
    "name": "Tunis",
    "region": "Africa"
  },
  {
    "slug": "serengeti",
    "name": "Serengeti",
    "region": "Africa"
  },
  {
    "slug": "kyoto",
    "name": "Kyoto",
    "region": "Asia"
  },
  {
    "slug": "tokyo",
    "name": "Tokyo",
    "region": "Asia"
  },
  {
    "slug": "seoul",
    "name": "Seoul",
    "region": "Asia"
  },
  {
    "slug": "bangkok",
    "name": "Bangkok",
    "region": "Asia"
  },
  {
    "slug": "singapore",
    "name": "Singapore",
    "region": "Asia"
  },
  {
    "slug": "jaipur",
    "name": "Jaipur",
    "region": "Asia"
  },
  {
    "slug": "istanbul",
    "name": "Istanbul",
    "region": "Asia"
  },
  {
    "slug": "petra",
    "name": "Petra",
    "region": "Asia"
  },
  {
    "slug": "hoi-an",
    "name": "Hoi An",
    "region": "Asia"
  },
  {
    "slug": "bali",
    "name": "Bali",
    "region": "Asia"
  },
  {
    "slug": "sydney",
    "name": "Sydney",
    "region": "Oceania"
  },
  {
    "slug": "melbourne",
    "name": "Melbourne",
    "region": "Oceania"
  },
  {
    "slug": "auckland",
    "name": "Auckland",
    "region": "Oceania"
  },
  {
    "slug": "queenstown",
    "name": "Queenstown",
    "region": "Oceania"
  },
  {
    "slug": "uluru",
    "name": "Uluru",
    "region": "Oceania"
  },
  {
    "slug": "great-barrier-reef",
    "name": "Great Barrier Reef",
    "region": "Oceania"
  },
  {
    "slug": "tasmania",
    "name": "Tasmania",
    "region": "Oceania"
  },
  {
    "slug": "fiji",
    "name": "Fiji",
    "region": "Oceania"
  },
  {
    "slug": "bora-bora",
    "name": "Bora Bora",
    "region": "Oceania"
  },
  {
    "slug": "milford-sound",
    "name": "Milford Sound",
    "region": "Oceania"
  },
  {
    "slug": "chennai",
    "name": "Chennai",
    "region": "Asia"
  },
  {
    "slug": "coimbatore",
    "name": "Coimbatore",
    "region": "Asia"
  },
  {
    "slug": "delhi",
    "name": "Delhi",
    "region": "Asia"
  },
  {
    "slug": "mumbai",
    "name": "Mumbai",
    "region": "Asia"
  },
  {
    "slug": "varanasi",
    "name": "Varanasi",
    "region": "Asia"
  },
  {
    "slug": "karachi",
    "name": "Karachi",
    "region": "Asia"
  },
  {
    "slug": "lahore",
    "name": "Lahore",
    "region": "Asia"
  },
  {
    "slug": "dhaka",
    "name": "Dhaka",
    "region": "Asia"
  },
  {
    "slug": "colombo",
    "name": "Colombo",
    "region": "Asia"
  },
  {
    "slug": "kathmandu",
    "name": "Kathmandu",
    "region": "Asia"
  },
  {
    "slug": "thimphu",
    "name": "Thimphu",
    "region": "Asia"
  },
  {
    "slug": "male",
    "name": "Malé",
    "region": "Asia"
  },
  {
    "slug": "dubai",
    "name": "Dubai",
    "region": "Asia"
  },
  {
    "slug": "doha",
    "name": "Doha",
    "region": "Asia"
  },
  {
    "slug": "riyadh",
    "name": "Riyadh",
    "region": "Asia"
  },
  {
    "slug": "muscat",
    "name": "Muscat",
    "region": "Asia"
  },
  {
    "slug": "amman",
    "name": "Amman",
    "region": "Asia"
  },
  {
    "slug": "beirut",
    "name": "Beirut",
    "region": "Asia"
  },
  {
    "slug": "jerusalem",
    "name": "Jerusalem",
    "region": "Asia"
  },
  {
    "slug": "baghdad",
    "name": "Baghdad",
    "region": "Asia"
  },
  {
    "slug": "kuwait-city",
    "name": "Kuwait City",
    "region": "Asia"
  },
  {
    "slug": "manama",
    "name": "Manama",
    "region": "Asia"
  },
  {
    "slug": "mecca",
    "name": "Mecca",
    "region": "Asia"
  },
  {
    "slug": "medina",
    "name": "Medina",
    "region": "Asia"
  },
  {
    "slug": "gaza-city",
    "name": "Gaza City",
    "region": "Asia"
  },
  {
    "slug": "casablanca",
    "name": "Casablanca",
    "region": "Africa"
  },
  {
    "slug": "algiers",
    "name": "Algiers",
    "region": "Africa"
  },
  {
    "slug": "beijing",
    "name": "Beijing",
    "region": "Asia"
  },
  {
    "slug": "shanghai",
    "name": "Shanghai",
    "region": "Asia"
  },
  {
    "slug": "xian",
    "name": "Xi'an",
    "region": "Asia"
  },
  {
    "slug": "chengdu",
    "name": "Chengdu",
    "region": "Asia"
  },
  {
    "slug": "hong-kong",
    "name": "Hong Kong",
    "region": "Asia"
  },
  {
    "slug": "hanoi",
    "name": "Hanoi",
    "region": "Asia"
  },
  {
    "slug": "ho-chi-minh-city",
    "name": "Ho Chi Minh City",
    "region": "Asia"
  },
  {
    "slug": "phnom-penh",
    "name": "Phnom Penh",
    "region": "Asia"
  },
  {
    "slug": "vientiane",
    "name": "Vientiane",
    "region": "Asia"
  },
  {
    "slug": "yangon",
    "name": "Yangon",
    "region": "Asia"
  },
  {
    "slug": "kuala-lumpur",
    "name": "Kuala Lumpur",
    "region": "Asia"
  },
  {
    "slug": "jakarta",
    "name": "Jakarta",
    "region": "Asia"
  },
  {
    "slug": "manila",
    "name": "Manila",
    "region": "Asia"
  },
  {
    "slug": "samarkand",
    "name": "Samarkand",
    "region": "Asia"
  },
  {
    "slug": "almaty",
    "name": "Almaty",
    "region": "Asia"
  },
  {
    "slug": "bishkek",
    "name": "Bishkek",
    "region": "Asia"
  },
  {
    "slug": "dushanbe",
    "name": "Dushanbe",
    "region": "Asia"
  },
  {
    "slug": "accra",
    "name": "Accra",
    "region": "Africa"
  },
  {
    "slug": "abidjan",
    "name": "Abidjan",
    "region": "Africa"
  },
  {
    "slug": "kinshasa",
    "name": "Kinshasa",
    "region": "Africa"
  },
  {
    "slug": "windhoek",
    "name": "Windhoek",
    "region": "Africa"
  },
  {
    "slug": "antananarivo",
    "name": "Antananarivo",
    "region": "Africa"
  },
  {
    "slug": "tbilisi",
    "name": "Tbilisi",
    "region": "Europe"
  },
  {
    "slug": "mexico-city",
    "name": "Mexico City",
    "region": "Latin America"
  },
  {
    "slug": "lima",
    "name": "Lima",
    "region": "Latin America"
  },
  {
    "slug": "bogota",
    "name": "Bogotá",
    "region": "Latin America"
  }
];

export const REGIONS = ["United States","Latin America","Europe","Africa","Asia","Oceania"];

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
