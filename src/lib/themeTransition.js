const cleanFamily = (value) => value.replace(/^['"]|['"]$/g, '').trim();

const firstFamily = (stack) => cleanFamily(String(stack || '').split(',')[0] || '');

function nearestWeight(family, desired) {
  if (typeof document === 'undefined' || !document.fonts) return desired;
  const weights = [
    ...new Set(
      [...document.fonts]
        .filter((face) => cleanFamily(face.family) === family && face.style === 'normal')
        .map((face) => Number(face.weight))
        .filter(Number.isFinite),
    ),
  ];
  if (weights.length === 0) return desired;
  return weights.reduce(
    (best, weight) => (Math.abs(weight - desired) < Math.abs(best - desired) ? weight : best),
    weights[0],
  );
}

/**
 * Warm the theme's display, body and accent webfonts while the old theme is
 * still visible, so the swap does not reflow titles or flash fallback glyphs.
 * Resolves when the fonts are ready or after a short safety timeout.
 */
export function preloadThemeFonts(theme, timeout = 900) {
  if (typeof document === 'undefined' || !document.fonts || !theme) return Promise.resolve();

  const sample = `${theme.name} The quick brown fox jumps 0123456789`;
  const roles = [
    [theme.fonts.display, [theme.style.weight]],
    [theme.fonts.body, [400, 500, 600, 700]],
    [theme.fonts.accent, [400, 500, 600]],
  ];
  const seen = new Set();
  const jobs = [];

  for (const [stack, weights] of roles) {
    const family = firstFamily(stack);
    if (!family) continue;
    for (const requested of weights) {
      const weight = nearestWeight(family, Number(requested) || 400);
      const key = `${weight} ${family}`;
      if (seen.has(key)) continue;
      seen.add(key);
      jobs.push(document.fonts.load(`${weight} 16px "${family}"`, sample).catch(() => []));
    }
  }
  if (jobs.length === 0) return Promise.resolve();

  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(finish, timeout);
    Promise.all(jobs).then(finish, finish);
  });
}

/**
 * Cross-fades the swap with the View Transitions API when available, or
 * commits the update directly for reduced-motion users and older browsers.
 */
export function runThemeTransition(commit) {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typeof document === 'undefined' || typeof document.startViewTransition !== 'function' || reduce) {
    commit();
    return;
  }
  try {
    const transition = document.startViewTransition(commit);
    transition.finished?.catch?.(() => {});
  } catch {
    commit();
  }
}

export function themeStylesheetHref(slug) {
  return `${import.meta.env.BASE_URL}themes/${slug}.css`;
}
