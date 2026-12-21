import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { REGIONS, THEMES } from '../data/themes.js';
import { themeVariables } from '../lib/themeTokens.js';

export const DEFAULT_THEME_SLUG = THEMES[0].slug;
export const DEFAULT_THEME = THEMES[0];

const THEME_BY_SLUG = new Map(THEMES.map((theme) => [theme.slug, theme]));
const ThemeContext = createContext(null);

/** Accepts a slug, a theme metadata object, or nothing. */
export function resolveTheme(input) {
  if (!input) return null;
  if (typeof input === 'string') return THEME_BY_SLUG.get(input) || null;
  if (typeof input === 'object' && input.slug) return THEME_BY_SLUG.get(input.slug) || null;
  return null;
}

/**
 * Resolve a theme prop against the nearest ThemeProvider. Returning the
 * computed CSS variables means any component can be themed on its own:
 *
 *   <Table theme="kyoto" ... />
 *   <ThemeProvider theme={theme}><Button /></ThemeProvider>
 */
export function useTheme(theme) {
  const context = useContext(ThemeContext);
  const explicit = resolveTheme(theme);
  const themeInfo = explicit || context?.themeInfo || DEFAULT_THEME;

  const tokens = useMemo(() => {
    if (!explicit && context) return context.tokens;
    return themeVariables(themeInfo);
  }, [explicit, context, themeInfo]);

  return useMemo(
    () => ({
      theme: themeInfo.slug,
      themeInfo,
      tokens,
      themes: THEMES,
      regions: REGIONS,
    }),
    [themeInfo, tokens],
  );
}

/** Context bridge used by every library component so children inherit an override. */
export function ThemeBoundary({ value, children }) {
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** Controlled/uncontrolled theme state for programmatic switching. */
export function useThemeState(initial = DEFAULT_THEME_SLUG) {
  const [theme, setThemeState] = useState(() => resolveTheme(initial)?.slug || DEFAULT_THEME_SLUG);
  const themeInfo = resolveTheme(theme) || DEFAULT_THEME;
  const tokens = useMemo(() => themeVariables(themeInfo), [themeInfo]);

  const setTheme = useCallback((next) => {
    const candidate = typeof next === 'function' ? next(theme) : next;
    const resolved = resolveTheme(candidate);
    if (resolved) setThemeState(resolved.slug);
    return resolved?.slug ?? theme;
  }, [theme]);

  const randomize = useCallback(() => {
    const pool = THEMES.filter((item) => item.slug !== theme);
    const next = pool[Math.floor(Math.random() * pool.length)] || DEFAULT_THEME;
    setThemeState(next.slug);
    return next.slug;
  }, [theme]);

  return { theme, themeInfo, tokens, setTheme, randomize, themes: THEMES, regions: REGIONS };
}

/**
 * Wraps a page or preview canvas in a theme. Paints the theme background,
 * texture and glow, and makes the same theme available to nested components.
 */
export function ThemeProvider({
  theme = DEFAULT_THEME_SLUG,
  as: Tag = 'div',
  className = '',
  style,
  children,
  ...rest
}) {
  const value = useTheme(theme);
  return (
    <ThemeBoundary value={value}>
      <Tag
        className={['oct-theme', className].filter(Boolean).join(' ')}
        data-oct-theme={value.theme}
        style={{ ...value.tokens, ...style }}
        {...rest}
      >
        {children}
      </Tag>
    </ThemeBoundary>
  );
}

export function cx(...parts) {
  return parts.filter(Boolean).join(' ');
}
