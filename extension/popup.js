const THEMES = ONE_CLICK_THEMES;
const REGIONS = ONE_CLICK_REGIONS;
const THEME_BY_SLUG = new Map(THEMES.map((theme) => [theme.slug, theme]));

const els = {
  statusDot: document.querySelector('#status-dot'),
  statusLabel: document.querySelector('#status-label'),
  statusNote: document.querySelector('#status-note'),
  toggle: document.querySelector('#toggle'),
  activeSwatches: document.querySelector('#active-swatches'),
  activeName: document.querySelector('#active-name'),
  activeMeta: document.querySelector('#active-meta'),
  search: document.querySelector('#search'),
  list: document.querySelector('#theme-list'),
  randomize: document.querySelector('#randomize'),
  shortcut: document.querySelector('#shortcut'),
  error: document.querySelector('#error'),
};

let state = { enabled: false, theme: THEMES[0].slug };
let query = '';
let busy = false;

function send(message) {
  return chrome.runtime.sendMessage(message).then((response) => {
    if (!response?.ok) throw new Error(response?.error || 'The extension could not update the theme.');
    return response.state;
  });
}

function currentTheme() {
  return THEME_BY_SLUG.get(state.theme) || THEMES[0];
}

function makeSwatches(colors, className = 'swatches') {
  const wrap = document.createElement('span');
  wrap.className = className;
  wrap.setAttribute('aria-hidden', 'true');
  for (const color of colors) {
    const chip = document.createElement('span');
    chip.style.backgroundColor = color;
    wrap.append(chip);
  }
  return wrap;
}

function showError(message) {
  els.error.textContent = message;
  els.error.hidden = false;
}

function clearError() {
  els.error.textContent = '';
  els.error.hidden = true;
}

function setBusy(next) {
  busy = next;
  document.body.classList.toggle('is-busy', busy);
  els.list.setAttribute('aria-busy', String(busy));
}

function matches(theme, term) {
  if (!term) return true;
  return `${theme.name} ${theme.region} ${theme.tagline}`.toLowerCase().includes(term);
}

function renderList() {
  const term = query.trim().toLowerCase();
  const fragment = document.createDocumentFragment();

  for (const region of REGIONS) {
    const themes = THEMES.filter((theme) => theme.region === region && matches(theme, term));
    if (!themes.length) continue;

    const group = document.createElement('section');
    group.className = 'region-group';

    const heading = document.createElement('h3');
    heading.textContent = region;
    group.append(heading);

    const items = document.createElement('div');
    items.className = 'region-items';

    for (const theme of themes) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'theme-item';
      button.dataset.slug = theme.slug;
      button.setAttribute('aria-pressed', String(theme.slug === state.theme));
      if (theme.slug === state.theme) button.classList.add('is-active');

      const copy = document.createElement('span');
      copy.className = 'theme-copy';

      const name = document.createElement('strong');
      name.textContent = theme.name;

      const tagline = document.createElement('small');
      tagline.textContent = theme.tagline;

      copy.append(name, tagline);

      const check = document.createElement('span');
      check.className = 'check';
      check.textContent = '✓';
      check.setAttribute('aria-hidden', 'true');

      button.append(makeSwatches(theme.colors), copy, check);
      button.addEventListener('click', () => chooseTheme(theme.slug));
      items.append(button);
    }

    group.append(items);
    fragment.append(group);
  }

  if (!fragment.childElementCount) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No themes match that search.';
    fragment.append(empty);
  }

  els.list.replaceChildren(fragment);
}

function render() {
  const theme = currentTheme();

  els.statusLabel.textContent = state.enabled ? 'On' : 'Off';
  els.statusNote.textContent = state.enabled
    ? 'Applied to every normal web page.'
    : 'Choose a theme to turn it on.';
  els.statusDot.classList.toggle('is-on', state.enabled);
  els.toggle.classList.toggle('is-on', state.enabled);
  els.toggle.setAttribute('aria-checked', String(state.enabled));

  els.activeName.textContent = theme.name;
  els.activeMeta.textContent = `${theme.region} — ${theme.tagline}`;
  els.activeSwatches.className = 'swatches swatches-large';
  els.activeSwatches.replaceChildren();
  for (const color of theme.colors) {
    const chip = document.createElement('span');
    chip.style.backgroundColor = color;
    els.activeSwatches.append(chip);
  }

  renderList();
}

async function chooseTheme(slug) {
  if (busy) return;
  clearError();
  setBusy(true);
  try {
    state = await send({ type: 'set-theme', slug });
    render();
  } catch (error) {
    showError(error.message);
  } finally {
    setBusy(false);
  }
}

async function toggleEnabled() {
  if (busy) return;
  clearError();
  setBusy(true);
  try {
    state = await send({ type: 'set-enabled', enabled: !state.enabled });
    render();
  } catch (error) {
    showError(error.message);
  } finally {
    setBusy(false);
  }
}

async function randomize() {
  if (busy) return;
  clearError();
  setBusy(true);
  try {
    state = await send({ type: 'randomize' });
    render();
  } catch (error) {
    showError(error.message);
  } finally {
    setBusy(false);
  }
}

els.toggle.addEventListener('click', toggleEnabled);
els.randomize.addEventListener('click', randomize);
els.search.addEventListener('input', () => {
  query = els.search.value;
  renderList();
});

if (/Mac|iPhone|iPad/i.test(navigator.platform)) {
  els.shortcut.textContent = '⌘ ⇧ Y to toggle';
}

send({ type: 'get-state' })
  .then((next) => {
    state = next;
    render();
  })
  .catch((error) => {
    render();
    showError(error.message);
  });
