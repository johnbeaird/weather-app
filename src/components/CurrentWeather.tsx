import type { CurrentWeather as Current, Place, Units } from '../types/weather'
import { formatClock, formatTemp } from '../utils/format'
import { getWeatherMeta } from '../utils/weatherCodes'
import { WeatherIcon } from './WeatherIcon'

interface Props {
  place: Place
  placeLabel: string
  current: Current
  timezone: string
  units: Units
  high: number
  low: number
}

export function CurrentWeatherCard({
  place,
  placeLabel,
  current,
  timezone,
  units,
  high,
  low,
}: Props) {
  const meta = getWeatherMeta(current.weather_code, current.is_day === 1)

  return (
    <section className="hero-card glass" aria-label="Current conditions">
      <div className="hero-top">
        <div>
          <p className="eyebrow">Now</p>
          <h1 className="place-name">{place.name}</h1>
          <p className="place-meta">{placeLabel.replace(`${place.name}, `, '')}</p>
          <p className="clock">{formatClock(current.time, timezone)}</p>
        </div>
        <div className="hero-icon-wrap" aria-hidden>
          <WeatherIcon icon={meta.icon} size={72} className="hero-icon" />
        </div>
      </div>

      <div className="hero-temp-row">
        <p className="temp-huge">{formatTemp(current.temperature_2m, units)}</p>
        <div className="temp-side">
          <p className="condition">{meta.label}</p>
          <p className="feels">
            Feels like {formatTemp(current.apparent_temperature, units)}
          </p>
          <p className="hi-lo">
            H {formatTemp(high, units)} · L {formatTemp(low, units)}
          </p>
        </div>
      </div>
    </section>
  )
}
