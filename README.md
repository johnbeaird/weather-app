# Sky — Weather for Windows 11

A polished, accurate weather app with glassmorphism UI, dynamic day/night themes, city search, and geolocation.

![Stack](https://img.shields.io/badge/React-19-61dafb) ![Vite](https://img.shields.io/badge/Vite-8-646cff) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)

## Features

- **Accurate forecasts** via [Open-Meteo](https://open-meteo.com/) (no API key)
- **Current conditions**, **24-hour** and **7-day** outlook
- Wind, humidity, UV, pressure, visibility, cloud cover, sunrise/sunset
- City search with autocomplete + “use my location”
- °F / °C toggle (persisted in `localStorage`)
- Weather-aware animated backgrounds (clear, rain, snow, storm, night)

## Quick start (Windows 11)

```powershell
cd weather-app
pnpm install
pnpm dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

### Build for production

```powershell
pnpm build
pnpm preview
```

## Data sources

| Purpose | API |
|--------|-----|
| Forecast (current / hourly / daily) | `https://api.open-meteo.com/v1/forecast` |
| City search | `https://geocoding-api.open-meteo.com/v1/search` |
| Reverse geocode (optional) | BigDataCloud client reverse geocode |

No secrets are required for local development. Preferences stay on-device.

## Project layout

```
src/
  components/   UI panels (search, current, hourly, daily, details)
  hooks/        useWeather — load, search, units, geolocation
  services/     Open-Meteo + geocoding clients
  types/        Shared TypeScript models
  utils/        WMO weather codes, formatting, themes
```

## License

MIT
