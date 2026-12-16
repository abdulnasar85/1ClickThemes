import { useLayoutEffect, useRef } from 'react';

/**
 * Fits a single-line hero title to the width of its parent.
 * The theme stylesheet provides the preferred size; this only scales down when
 * the rendered name would not fit in the space available to it.
 */
function fitToParent(el) {
  const parent = el.parentElement;
  if (!parent) return;

  // Measure against the theme's preferred size and a single unbroken line.
  el.style.fontSize = '';
  el.style.maxWidth = '100%';
  el.style.whiteSpace = 'nowrap';
  el.style.overflowWrap = 'normal';
  el.style.textWrap = 'nowrap';

  const base = Number.parseFloat(window.getComputedStyle(el).fontSize);
  const parentStyle = window.getComputedStyle(parent);
  const available =
    parent.clientWidth -
    (Number.parseFloat(parentStyle.paddingLeft) || 0) -
    (Number.parseFloat(parentStyle.paddingRight) || 0);
  if (!Number.isFinite(base) || base <= 0 || available <= 0) return;

  const measure = () => {
    const range = document.createRange();
    range.selectNodeContents(el);
    let width = 0;
    for (const rect of range.getClientRects()) {
      if (rect.width > width) width = rect.width;
    }
    range.detach?.();
    return width;
  };

  let size = base;
  let natural = measure();
  // Re-measure as we shrink: variable fonts with optical sizing can change
  // their relative glyph widths at smaller sizes, so one linear step can overshoot.
  for (let step = 0; step < 12 && natural > available; step += 1) {
    size = Math.floor((size * available) / natural * 0.995 * 100) / 100;
    if (size <= 0) return;
    el.style.fontSize = `${size}px`;
    natural = measure();
  }

  // Until every webfont has settled, allow the browser's normal wrapping as a
  // safety net. Once fonts are ready the title becomes a fitted single line;
  // the fonts loadingdone handler below re-fits synchronously after a swap.
  const settled = !document.fonts || document.fonts.status === 'loaded';
  if (!settled) {
    el.style.whiteSpace = '';
    el.style.overflowWrap = '';
    el.style.textWrap = '';
  }
}

export default function FitTitle({ children, fitKey, active = true, ...rest }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !active) return undefined;
    const parent = el.parentElement;
    let frame = 0;
    let lastWidth = -1;
    let disposed = false;

    const run = () => {
      frame = 0;
      if (!disposed) fitToParent(el);
    };

    const schedule = () => {
      if (disposed || frame) return;
      frame = window.requestAnimationFrame(run);
    };

    const runNow = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      if (!disposed) fitToParent(el);
    };

    runNow();

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            const width = parent.clientWidth;
            if (width !== lastWidth) {
              lastWidth = width;
              schedule();
            }
          })
        : null;
    if (observer) {
      lastWidth = parent.clientWidth;
      observer.observe(parent);
    }

    const onResize = () => schedule();
    window.addEventListener('resize', onResize);

    const fonts = document.fonts;
    const onFontsDone = () => runNow();
    fonts?.addEventListener?.('loadingdone', onFontsDone);
    fonts?.addEventListener?.('loadingerror', onFontsDone);
    fonts?.ready?.then(onFontsDone, () => {});

    return () => {
      disposed = true;
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('resize', onResize);
      fonts?.removeEventListener?.('loadingdone', onFontsDone);
      fonts?.removeEventListener?.('loadingerror', onFontsDone);
      el.style.fontSize = '';
      el.style.whiteSpace = '';
      el.style.overflowWrap = '';
      el.style.textWrap = '';
      el.style.maxWidth = '';
    };
  }, [active, children, fitKey]);

  return (
    <h1 ref={ref} {...rest}>
      {children}
    </h1>
  );
}
