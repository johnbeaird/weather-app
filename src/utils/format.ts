import type { Units } from '../types/weather'

export function formatTemp(celsius: number, units: Units): string {
  const value = units === 'imperial' ? celsius * (9 / 5) + 32 : celsius
  return `${Math.round(value)}°`
}

export function formatSpeed(kmh: number, units: Units): string {
  if (units === 'imperial') {
    return `${Math.round(kmh * 0.621371)} mph`
  }
  return `${Math.round(kmh)} km/h`
}

export function formatVisibility(meters: number, units: Units): string {
  if (units === 'imperial') {
    const miles = meters / 1609.344
    return miles >= 10 ? `${Math.round(miles)} mi` : `${miles.toFixed(1)} mi`
  }
  const km = meters / 1000
  return km >= 10 ? `${Math.round(km)} km` : `${km.toFixed(1)} km`
}

export function formatPressure(hpa: number, units: Units): string {
  if (units === 'imperial') {
    return `${(hpa * 0.02953).toFixed(2)} inHg`
  }
  return `${Math.round(hpa)} hPa`
}

export function formatHour(iso: string, timezone: string): string {
  return new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    timeZone: timezone,
  }).format(new Date(iso))
}

export function formatWeekday(iso: string, timezone: string, style: 'short' | 'long' = 'short'): string {
  return new Intl.DateTimeFormat(undefined, {
    weekday: style,
    timeZone: timezone,
  }).format(new Date(iso + 'T12:00:00'))
}

export function formatClock(iso: string, timezone: string): string {
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: timezone,
  }).format(new Date(iso))
}

export function formatSunTime(iso: string, timezone: string): string {
  return new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: timezone,
  }).format(new Date(iso))
}

export function placeLabel(name: string, region?: string, country?: string): string {
  return [name, region, country].filter(Boolean).join(', ')
}
