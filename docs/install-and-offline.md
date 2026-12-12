# Install and offline

The web build is a Progressive Web App. A parent opens the Gintora web page once, then installs it. After that it works with no internet.

## Files (repo root)
| File | Purpose |
|---|---|
| `index.html` | The whole app (built with `PWA=1 python3 src/build.py`) |
| `manifest.webmanifest` | Name, icons, colours, standalone display |
| `sw.js` | Saves Gintora's own files on the device. No analytics, no third-party requests |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | Home-screen icons |

## Publish
1. Serve the repo root over **HTTPS** (GitHub Pages works). Service workers do not run on plain http, except on localhost.
2. Open the page once online. Parents see "Saved for offline use" under Grown-ups, Settings.
3. Android Chrome and desktop Chrome/Edge: Install button appears there. iPhone and iPad: Share, then Add to Home Screen.

## Release an update
1. Change `VERSION` in `sw.js` (for example `gintora-v6`).
2. Rebuild and publish. Devices pick up the new copy next time they are online.
3. Parents see "Update ready: restart Gintora" in Grown-ups, Settings. Children never see an update prompt.

## Privacy
Only same-origin files are cached. Progress stays in the device's local storage. Nothing leaves the device.

## Checks that already pass
`tests/run25.py` serves the PWA build on localhost, checks the manifest, confirms the service worker takes control, fills the cache, goes offline, reloads, and confirms the app still works.

## Not included yet
- Native app wrappers (Capacitor for iOS and Android) and store listings.
- Pre-caching of recorded voice packs. When recordings exist, add the clip folder to `FILES` in `sw.js`, or load it as a separate optional pack.
