# Sky — Weather for Windows 11

A polished, accurate weather app with glassmorphism UI, dynamic day/night themes, city search, geolocation, and **installable PWA** support for Start menu / taskbar.

![Stack](https://img.shields.io/badge/React-19-61dafb) ![Vite](https://img.shields.io/badge/Vite-8-646cff) ![PWA](https://img.shields.io/badge/PWA-ready-5a0fc8)

## Features

- **Accurate forecasts** via [Open-Meteo](https://open-meteo.com/) (no API key)
- **Current conditions**, **24-hour** and **7-day** outlook
- Wind, humidity, UV, pressure, visibility, cloud cover, sunrise/sunset
- City search with autocomplete + “use my location”
- °F / °C toggle (persisted in `localStorage`)
- Weather-aware animated backgrounds (clear, rain, snow, storm, night)
- **Progressive Web App** — install to Windows 11 Start & taskbar, offline shell + cached forecasts

## Quick start (Windows 11)

```powershell
cd weather-app
pnpm install
pnpm dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

> **Note:** The install prompt and service worker are enabled on the **production** build (`pnpm build` + `pnpm preview` or a hosted deploy). Dev mode skips the SW so hot reload stays clean.

### Build for production

```powershell
pnpm build
pnpm preview
```

Then open the preview URL (e.g. `http://127.0.0.1:4173`).

## Install on Windows 11 (Edge)

1. Run a production serve: `pnpm build && pnpm preview` (or deploy the `dist/` folder).
2. Open the site in **Microsoft Edge**.
3. Use the in-app **Install** banner, or:
   - Address bar → **App available** / puzzle icon → **Install**, or  
   - Menu `⋯` → **Apps** → **Install this site as an app**
4. Optionally pin to **Start** and **taskbar**.

The app opens in its own window (`display: standalone`).

## Data sources

| Purpose | API |
|--------|-----|
| Forecast (current / hourly / daily) | `https://api.open-meteo.com/v1/forecast` |
| City search | `https://geocoding-api.open-meteo.com/v1/search` |
| Reverse geocode (optional) | BigDataCloud client reverse geocode |

No secrets are required for local development. Preferences stay on-device.

Offline: the app shell is cached; recent Open-Meteo responses are kept with a short NetworkFirst TTL so a brief disconnect can still show the last loaded forecast.

## Project layout

```
src/
  components/   UI panels (search, current, hourly, daily, details, install)
  hooks/        useWeather, useInstallPrompt
  services/     Open-Meteo + geocoding clients
  types/        Shared TypeScript models
  utils/        WMO weather codes, formatting, themes
public/         favicon, PWA icons (192 / 512)
```

## License

MIT
