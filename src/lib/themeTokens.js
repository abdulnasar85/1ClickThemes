/**
 * Shared theme-token math.
 *
 * The theme generator and the React component library both use these helpers so
 * a component rendered with `theme="kyoto"` gets exactly the palette, shape,
 * texture and shadow values used by the generated `kyoto.min.css` stylesheet.
 */

export function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

export const rgba = (hex, alpha) => {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export function luminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const channel = (value) => {
    const v = value / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function textureFor(texture, p, light) {
  const textA = light ? 0.12 : 0.14;
  const accentA = light ? 0.1 : 0.12;
  const accent2A = light ? 0.09 : 0.1;
  const starA = light ? 0.28 : 0.55;
  switch (texture) {
    case 'dots':
      return {
        image: `radial-gradient(circle at 1px 1px, ${rgba(p.text, textA)} 1px, transparent 1.7px)`,
        size: '22px 22px',
      };
    case 'grid':
      return {
        image: `linear-gradient(${rgba(p.text, light ? 0.065 : 0.07)} 1px, transparent 1px), linear-gradient(90deg, ${rgba(p.text, light ? 0.065 : 0.07)} 1px, transparent 1px)`,
        size: '46px 46px',
      };
    case 'contour':
      return {
        image: `repeating-radial-gradient(circle at 84% 10%, transparent 0 28px, ${rgba(p.accent, accentA)} 29px 30px, transparent 31px 58px)`,
        size: 'auto',
      };
    case 'stars':
      return {
        image: `radial-gradient(circle at 20% 30%, ${rgba(p.text, starA)} 0 1.2px, transparent 1.8px), radial-gradient(circle at 72% 14%, ${rgba(p.text, starA)} 0 1px, transparent 1.6px), radial-gradient(circle at 44% 74%, ${rgba(p.accent2, starA)} 0 1.3px, transparent 2px), radial-gradient(circle at 86% 62%, ${rgba(p.text, starA * 0.7)} 0 1px, transparent 1.6px), radial-gradient(circle at 8% 88%, ${rgba(p.text, starA * 0.6)} 0 1.1px, transparent 1.7px)`,
        size: '280px 280px',
      };
    case 'stripes':
      return {
        image: `repeating-linear-gradient(135deg, transparent 0 19px, ${rgba(p.accent, accentA)} 20px 21px)`,
        size: 'auto',
      };
    case 'waves':
      return {
        image: `repeating-radial-gradient(circle at 50% 118%, transparent 0 38px, ${rgba(p.accent, accentA)} 39px 40px, transparent 41px 78px)`,
        size: 'auto',
      };
    default:
      return { image: 'none', size: 'auto' };
  }
}

/** Returns every computed token the generated theme CSS uses. */
export function themeTokens(theme) {
  const p = theme.palette;
  const s = theme.style;
  const light = luminance(p.bg) > 0.42;
  const pattern = textureFor(s.texture, p, light);
  const glow = light
    ? `radial-gradient(55rem 38rem at 8% -8%, ${rgba(p.accent, 0.12)}, transparent 60%), radial-gradient(46rem 32rem at 100% 12%, ${rgba(p.accent2, 0.11)}, transparent 58%)`
    : `radial-gradient(55rem 38rem at 8% -8%, ${rgba(p.accent, 0.18)}, transparent 60%), radial-gradient(46rem 32rem at 100% 12%, ${rgba(p.accent2, 0.13)}, transparent 58%)`;

  const softShadow =
    s.shadow === 'hard'
      ? `7px 7px 0 ${rgba(p.accent, light ? 0.3 : 0.38)}`
      : s.shadow === 'glow'
        ? `0 0 36px ${rgba(p.accent, light ? 0.22 : 0.28)}`
        : s.shadow === 'none'
          ? 'none'
          : light
            ? '0 18px 42px rgba(40, 28, 16, .13)'
            : '0 20px 48px rgba(0, 0, 0, .34)';
  const hardShadow = s.shadow === 'none' ? 'none' : `6px 6px 0 ${rgba(p.accent, light ? 0.42 : 0.5)}`;

  return { light, pattern, glow, softShadow, hardShadow };
}

/**
 * CSS custom properties for a themed component subtree. Components consume the
 * `--oct-*` namespace so they never collide with the tag-only theme stylesheets.
 */
export function themeVariables(theme) {
  const p = theme.palette;
  const s = theme.style;
  const t = themeTokens(theme);
  const borderParts = s.border.split(' ');
  return {
    '--oct-bg': p.bg,
    '--oct-surface': p.surface,
    '--oct-surface-2': p.surface2,
    '--oct-text': p.text,
    '--oct-muted': p.muted,
    '--oct-accent': p.accent,
    '--oct-accent-2': p.accent2,
    '--oct-line': p.line,
    '--oct-on-accent': p.onAccent,
    '--oct-font-display': theme.fonts.display,
    '--oct-font-body': theme.fonts.body,
    '--oct-font-accent': theme.fonts.accent,
    '--oct-display-weight': String(s.weight),
    '--oct-display-case': s.display,
    '--oct-display-tracking': s.tracking,
    '--oct-radius': s.radius,
    '--oct-radius-sm': s.r2,
    '--oct-border-width': borderParts[0],
    '--oct-border-style': borderParts.slice(1).join(' ') || 'solid',
    '--oct-shadow-soft': t.softShadow,
    '--oct-shadow-hard': t.hardShadow,
    '--oct-pattern': t.pattern.image,
    '--oct-pattern-size': t.pattern.size,
    '--oct-glow': t.glow,
    '--oct-color-scheme': t.light ? 'light' : 'dark',
    '--oct-success': t.light ? '#237a4e' : '#6ee7a8',
    '--oct-success-tint': t.light ? '#2f9e68' : '#34d399',
    '--oct-warning': t.light ? '#8a5a00' : '#fbbf24',
    '--oct-warning-tint': t.light ? '#d99a1c' : '#f59e0b',
    '--oct-danger': t.light ? '#b42318' : '#ff8b7a',
    '--oct-danger-tint': t.light ? '#c0392b' : '#f87171',
  };
}
