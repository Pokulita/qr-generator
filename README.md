# QR Generator

Create QR codes from text or URLs, customize their appearance, and download
them as PNG files. QR generation and export run in the browser; this project
does not have a backend.

## Features

- Generate QR codes for text and URLs, with capacity validation.
- Preview the generated code and download it as a PNG.
- Customize QR and background colors, output resolution, and background
  transparency.
- Use a responsive interface on desktop and mobile.

## Technology

- Vanilla HTML, CSS, and JavaScript.
- [Vite](https://vite.dev/) for development and production builds.
- [`qrcode`](https://www.npmjs.com/package/qrcode) for QR generation.
- The runtime QR library and its bundled path-finding dependency are MIT
  licensed; their notices are in [public/third-party-licenses.txt](public/third-party-licenses.txt).

## Requirements

Install Node.js 20.19 or newer, or 22.12 or newer, and npm.

## Install and run locally

From the project directory, install the locked dependencies and start Vite:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`. In other
shells, use `npm` instead of `npm.cmd`.

## Build and preview

Build the static production site, then serve that build locally:

```powershell
npm.cmd run build
npm.cmd run preview
```

Vite writes the production files to `dist/`. The preview URL uses the
`/qr-generator/` path, matching GitHub Pages.

## Deployment

The [GitHub Actions workflow](.github/workflows/deploy.yml) runs on pushes to
`main`. It installs dependencies, builds the site, and deploys `dist/` to
GitHub Pages. In repository settings, set **Settings > Pages > Build and
deployment > Source** to **GitHub Actions**.

Live site: <https://pokulita.github.io/qr-generator/>.

## Privacy

QR content is processed locally in the current browser page. The app does not
send entered content to a remote service, store it between page loads, or use
analytics or advertising. GitHub Pages may process ordinary website request
metadata, but the app does not include QR content in those requests.

## Offline support

This version has no PWA manifest, service worker, or offline cache. An internet
connection is required to load or reopen the site. Installation and offline
use are not supported.

## Browser support and limitations

The app has been checked in Chromium and manually on a phone. Standalone Chrome
and Edge, and macOS Chrome and Safari, were not separately verified. The phone
browser and OS version were not recorded. QR payload capacity depends on the
content; the app reports when content is too long.
