import type { WeatherTheme } from '../types/weather'

export interface WeatherMeta {
  label: string
  icon: WeatherIconKey
}

export type WeatherIconKey =
  | 'sun'
  | 'moon'
  | 'cloud-sun'
  | 'cloud-moon'
  | 'cloud'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'sleet'
  | 'thunder'
  | 'thunder-rain'

export function getWeatherMeta(code: number, isDay: boolean): WeatherMeta {
  if (code === 0) {
    return { label: isDay ? 'Clear sky' : 'Clear night', icon: isDay ? 'sun' : 'moon' }
  }
  if (code === 1) {
    return {
      label: isDay ? 'Mainly clear' : 'Mostly clear',
      icon: isDay ? 'cloud-sun' : 'cloud-moon',
    }
  }
  if (code === 2) {
    return {
      label: 'Partly cloudy',
      icon: isDay ? 'cloud-sun' : 'cloud-moon',
    }
  }
  if (code === 3) return { label: 'Overcast', icon: 'cloud' }
  if (code === 45 || code === 48) return { label: 'Fog', icon: 'fog' }
  if (code >= 51 && code <= 57) return { label: 'Drizzle', icon: 'drizzle' }
  if (code >= 61 && code <= 67) {
    return { label: code >= 66 ? 'Freezing rain' : 'Rain', icon: code >= 66 ? 'sleet' : 'rain' }
  }
  if (code >= 71 && code <= 77) return { label: 'Snow', icon: 'snow' }
  if (code >= 80 && code <= 82) return { label: 'Rain showers', icon: 'rain' }
  if (code === 85 || code === 86) return { label: 'Snow showers', icon: 'snow' }
  if (code === 95) return { label: 'Thunderstorm', icon: 'thunder' }
  if (code === 96 || code === 99) return { label: 'Thunderstorm with hail', icon: 'thunder-rain' }
  return { label: 'Unknown', icon: 'cloud' }
}

export function getTheme(code: number, isDay: boolean): WeatherTheme {
  const night = !isDay

  if (code === 0) {
    return night
      ? {
          sky: 'linear-gradient(160deg, #0a0e27 0%, #1a1440 40%, #0f172a 100%)',
          accent: '#a78bfa',
          glow: 'rgba(167, 139, 250, 0.35)',
          label: 'clear-night',
        }
      : {
          sky: 'linear-gradient(160deg, #1e90ff 0%, #56ccf2 45%, #89d4ff 100%)',
          accent: '#fbbf24',
          glow: 'rgba(251, 191, 36, 0.45)',
          label: 'clear-day',
        }
  }

  if (code <= 2) {
    return night
      ? {
          sky: 'linear-gradient(160deg, #0f172a 0%, #1e1b4b 50%, #172554 100%)',
          accent: '#93c5fd',
          glow: 'rgba(147, 197, 253, 0.3)',
          label: 'partly-night',
        }
      : {
          sky: 'linear-gradient(160deg, #3b82f6 0%, #60a5fa 40%, #93c5fd 100%)',
          accent: '#fde68a',
          glow: 'rgba(253, 230, 138, 0.35)',
          label: 'partly-day',
        }
  }

  if (code === 3 || code === 45 || code === 48) {
    return {
      sky: night
        ? 'linear-gradient(160deg, #111827 0%, #1f2937 50%, #374151 100%)'
        : 'linear-gradient(160deg, #64748b 0%, #94a3b8 50%, #cbd5e1 100%)',
      accent: '#e2e8f0',
      glow: 'rgba(226, 232, 240, 0.25)',
      label: 'overcast',
    }
  }

  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return {
      sky: night
        ? 'linear-gradient(160deg, #0c1929 0%, #1e3a5f 45%, #0f2744 100%)'
        : 'linear-gradient(160deg, #334155 0%, #475569 40%, #64748b 100%)',
      accent: '#7dd3fc',
      glow: 'rgba(125, 211, 252, 0.35)',
      label: 'rain',
    }
  }

  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return {
      sky: night
        ? 'linear-gradient(160deg, #0f172a 0%, #1e293b 50%, #334155 100%)'
        : 'linear-gradient(160deg, #94a3b8 0%, #cbd5e1 45%, #e2e8f0 100%)',
      accent: '#e0f2fe',
      glow: 'rgba(224, 242, 254, 0.4)',
      label: 'snow',
    }
  }

  if (code >= 95) {
    return {
      sky: 'linear-gradient(160deg, #1e1b4b 0%, #312e81 40%, #1e293b 100%)',
      accent: '#c4b5fd',
      glow: 'rgba(196, 181, 253, 0.4)',
      label: 'storm',
    }
  }

  return {
    sky: 'linear-gradient(160deg, #0f172a 0%, #1e293b 100%)',
    accent: '#93c5fd',
    glow: 'rgba(147, 197, 253, 0.3)',
    label: 'default',
  }
}

export function windDirection(degrees: number): string {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  const i = Math.round(degrees / 22.5) % 16
  return dirs[i]
}
