import type { GeoResult, Place, WeatherBundle } from '../types/weather'
import { placeLabel } from '../utils/format'

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

function toPlace(g: GeoResult): Place {
  return {
    id: String(g.id),
    name: g.name,
    region: g.admin1 ?? '',
    country: g.country ?? g.country_code ?? '',
    latitude: g.latitude,
    longitude: g.longitude,
    timezone: g.timezone,
  }
}

export async function searchPlaces(query: string, signal?: AbortSignal): Promise<Place[]> {
  const q = query.trim()
  if (q.length < 2) return []

  const url = new URL(GEO_URL)
  url.searchParams.set('name', q)
  url.searchParams.set('count', '8')
  url.searchParams.set('language', 'en')
  url.searchParams.set('format', 'json')

  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`Geocoding failed (${res.status})`)

  const data = (await res.json()) as { results?: GeoResult[] }
  return (data.results ?? []).map(toPlace)
}

export async function reverseGeocode(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<Place> {
  // Open-Meteo geocoding is forward-only; reverse via BigDataCloud free client API,
  // then fall back to a coordinate label if the network fails.
  try {
    const rev = new URL('https://api.bigdatacloud.net/data/reverse-geocode-client')
    rev.searchParams.set('latitude', String(latitude))
    rev.searchParams.set('longitude', String(longitude))
    rev.searchParams.set('localityLanguage', 'en')
    const res = await fetch(rev, { signal })
    if (res.ok) {
      const data = (await res.json()) as {
        city?: string
        locality?: string
        principalSubdivision?: string
        countryName?: string
      }
      const name = data.city || data.locality || 'Current location'
      return {
        id: `geo-${latitude.toFixed(3)}-${longitude.toFixed(3)}`,
        name,
        region: data.principalSubdivision ?? '',
        country: data.countryName ?? '',
        latitude,
        longitude,
      }
    }
  } catch {
    // ignore — coordinate fallback below
  }

  return {
    id: `geo-${latitude.toFixed(3)}-${longitude.toFixed(3)}`,
    name: 'Current location',
    region: `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`,
    country: '',
    latitude,
    longitude,
  }
}

export async function fetchWeather(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<WeatherBundle> {
  const url = new URL(FORECAST_URL)
  url.searchParams.set('latitude', String(latitude))
  url.searchParams.set('longitude', String(longitude))
  url.searchParams.set('timezone', 'auto')
  url.searchParams.set(
    'current',
    [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'cloud_cover',
      'pressure_msl',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
      'uv_index',
      'visibility',
    ].join(','),
  )
  url.searchParams.set(
    'hourly',
    ['temperature_2m', 'precipitation_probability', 'weather_code', 'is_day'].join(','),
  )
  url.searchParams.set(
    'daily',
    [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'precipitation_probability_max',
      'uv_index_max',
      'wind_speed_10m_max',
    ].join(','),
  )
  url.searchParams.set('forecast_days', '7')
  url.searchParams.set('wind_speed_unit', 'kmh')

  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`Forecast failed (${res.status})`)

  return (await res.json()) as WeatherBundle
}

export function displayPlace(place: Place): string {
  return placeLabel(place.name, place.region, place.country)
}
