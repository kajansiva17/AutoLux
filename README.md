# AutoLux

**Experience the Extraordinary.** AutoLux is a premium, client-side automotive showroom built as a production-minded portfolio application for the Sri Lankan market.

It includes a 16-vehicle demonstration catalogue, responsive search and filters, detailed vehicle pages, persistent favourites and comparison, three supported procedural 3D configurations, reducing-balance finance calculations, ownership and EV charging tools, and local request preparation.

> AutoLux is an independent portfolio demonstration. It is not affiliated with any listed manufacturer. Prices and specifications are illustrative, not quotations.

## Screenshots

![AutoLux desktop experience](docs/screenshots/home-chromium.png)

The responsive mobile capture is available at [`docs/screenshots/home-mobile.png`](docs/screenshots/home-mobile.png).

## Stack

React 18, TypeScript, Vite, React Router HashRouter, Zustand, Three.js / React Three Fiber, Recharts, Lucide, Vitest, Testing Library, and Playwright.

## Local development

```powershell
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:5173/`.

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run preview
npm.cmd run test:e2e
```

## Architecture

Structured catalogue data in `src/data` feeds reusable presentation components and page-level features. Calculation logic is isolated in `src/services`; Zustand persists preferences and demo activity to browser local storage. The app has no backend, registration, payment flow, database, API key, or tracking script.

## 3D implementation

The studio uses original procedural Three.js geometry with discrete paint, glass, tyre, wheel, light, and interior materials. Changing exterior paint therefore affects only body panels. BMW i4, BMW M4 Competition, and Audi RS7 entries expose the configurator. The models are representative proportions rather than exact manufacturer assets.

## Finance formula

Payments use the standard reducing-balance amortisation formula. Zero-interest loans are handled explicitly, and the last payment closes the calculated balance. Results are illustrative and are not finance offers.

## Deployment

The Vite base path reads `VITE_BASE_PATH`. GitHub Actions builds with `/<repository>/`, uploads `dist`, and deploys through GitHub Pages. In repository settings, choose **GitHub Actions** as the Pages source.

Expected URL: `https://USERNAME.github.io/AutoLux/`

See [`docs/`](docs/) for design, testing, deployment, and asset notes.

## License

Source code and original AutoLux visual assets are provided under the MIT License. Vehicle photographs retain their [individual credited licenses](docs/ASSET_LICENSES.md). Manufacturer names remain property of their respective owners.
