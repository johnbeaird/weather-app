export interface GeoResult {
  id: number
  name: string
  latitude: number
  longitude: number
  elevation?: number
  country_code?: string
  timezone?: string
  admin1?: string
  country?: string
}

export interface CurrentWeather {
  time: string
  temperature_2m: number
  relative_humidity_2m: number
  apparent_temperature: number
  is_day: number
  precipitation: number
  weather_code: number
  cloud_cover: number
  pressure_msl: number
  wind_speed_10m: number
  wind_direction_10m: number
  wind_gusts_10m: number
  uv_index: number
  visibility: number
}

export interface HourlyWeather {
  time: string[]
  temperature_2m: number[]
  precipitation_probability: number[]
  weather_code: number[]
  is_day: number[]
}

export interface DailyWeather {
  time: string[]
  weather_code: number[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
  sunrise: string[]
  sunset: string[]
  precipitation_probability_max: number[]
  uv_index_max: number[]
  wind_speed_10m_max: number[]
}

export interface WeatherBundle {
  latitude: number
  longitude: number
  timezone: string
  current: CurrentWeather
  hourly: HourlyWeather
  daily: DailyWeather
}

export interface Place {
  id: string
  name: string
  region: string
  country: string
  latitude: number
  longitude: number
  timezone?: string
}

export type Units = 'metric' | 'imperial'

export interface WeatherTheme {
  sky: string
  accent: string
  glow: string
  label: string
}
