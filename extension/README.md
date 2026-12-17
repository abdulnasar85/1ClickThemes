# 1 Click Themes — Chrome extension

A Manifest V3 Chrome extension that applies any bundled 1 Click Theme to **any website** and toggles themes on or off from the toolbar.

## Install (unpacked)

1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and choose this `extension/` folder.
3. Pin **1 Click Themes** from the extensions menu, then open the popup on any normal web page.

Or build a distributable archive with `npm run extension:zip` and unpack `dist-extension/one-click-themes-extension.zip` before loading it. The same archive can be uploaded to the Chrome Web Store.

## Use

- **Choose a theme** from the searchable, region-grouped library. Picking a theme turns the extension **On** and applies it to every open web tab, then to new pages as they load.
- **Toggle** the switch (or press `Ctrl+Shift+Y` / `⌘⇧Y`) to turn the selected theme off and restore every page, or back on again.
- **Surprise me** picks a random theme and turns it on.
- The selected theme and on/off state are saved in `chrome.storage.sync`, so they survive navigation, tab reloads, browser restarts, and Chrome profile sync.

The popup itself is the extension UI and always keeps its own dark chrome, so it stays readable no matter which theme is selected.

## How it works

- The popup (`popup.html`, `popup.css`, `popup.js`) renders the theme library from the generated `theme-data.js` and sends messages to the service worker (`background.js`).
- The service worker stores `{ enabled, theme }` in `chrome.storage.sync`. When on, it injects `themes/<slug>.min.css` into every matching tab with `chrome.scripting.insertCSS` (`origin: 'AUTHOR'`) and also places the same stylesheet in a `<style>` element as a fallback; turning off or switching themes removes both.
- `chrome.tabs.onUpdated` re-applies the active theme after navigations and reloads. The extension only touches `http:`, `https:`, and `file:` tabs.
- All theme CSS is bundled locally, so no network request is needed to switch themes and no remote code is executed.

## Permissions

| Permission | Why |
| --- | --- |
| `storage` | Remember the selected theme and on/off state in `chrome.storage.sync`. |
| `scripting` | Insert and remove the bundled theme stylesheet on tabs. |
| `<all_urls>` | Allow themes on whichever website you are viewing. |

Chrome blocks extensions from scripting special pages (such as `chrome://` pages, the Chrome Web Store, and other extensions' pages); those tabs are skipped automatically. To theme local `file://` pages, enable **Allow access to file URLs** in the extension's details page.

## Good to know

- Themes are **tag-only** by design: they style semantic HTML (`header`, `nav`, `main`, `section`, `article`, `table`, `footer`, etc.) and palette tokens on `html`. Bare semantic pages transform completely; pages built from class-styled `<div>`s keep much of their own layout and styling while still receiving the palette, typography, and any semantic elements.
- Some sites set their own CSS custom properties or high-specificity `!important` rules that can win over an injected theme.
- The extension ships the same minified stylesheets as `public/themes/`; regenerate them with `npm run themes` (which also refreshes the extension) after editing `src/data/themes.js`.

## Development

```bash
npm run extension       # sync themes, theme-data.js, and LICENSE.txt from the generator
npm run extension:zip   # sync, then package dist-extension/one-click-themes-extension.zip
```

The extension folder contains no build step or dependencies: edit `popup.*`, `background.js`, or `manifest.json` directly, then reload the extension in `chrome://extensions`.

```
extension/
├── manifest.json
├── background.js         # service worker: state, injection, navigation, commands
├── popup.html / popup.css / popup.js
├── theme-data.js         # generated registry (slug, name, region, tagline, colors)
├── LICENSE.txt           # generated MIT license copy
├── icons/                # toolbar/store icons (16, 32, 48, 128 px)
└── themes/               # generated: bundled minified stylesheets
```
