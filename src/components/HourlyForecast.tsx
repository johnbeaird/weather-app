import type { HourlyWeather, Units } from '../types/weather'
import { formatHour, formatTemp } from '../utils/format'
import { getWeatherMeta } from '../utils/weatherCodes'
import { WeatherIcon } from './WeatherIcon'

interface Props {
  hourly: HourlyWeather
  timezone: string
  units: Units
  currentTime: string
}

export function HourlyForecast({ hourly, timezone, units, currentTime }: Props) {
  const start = hourly.time.findIndex((t) => t >= currentTime.slice(0, 13))
  const from = start >= 0 ? start : 0
  const slice = hourly.time.slice(from, from + 24).map((time, i) => {
    const idx = from + i
    return {
      time,
      temp: hourly.temperature_2m[idx],
      code: hourly.weather_code[idx],
      pop: hourly.precipitation_probability[idx],
      isDay: hourly.is_day[idx] === 1,
    }
  })

  return (
    <section className="panel glass" aria-label="Hourly forecast">
      <header className="panel-head">
        <h2>Hourly</h2>
        <span className="panel-sub">Next 24 hours</span>
      </header>
      <div className="hourly-scroll">
        {slice.map((h, i) => {
          const meta = getWeatherMeta(h.code, h.isDay)
          return (
            <div key={h.time} className="hour-chip">
              <span className="hour-label">{i === 0 ? 'Now' : formatHour(h.time, timezone)}</span>
              <WeatherIcon icon={meta.icon} size={26} />
              <span className="hour-temp">{formatTemp(h.temp, units)}</span>
              <span className={`hour-pop ${h.pop > 0 ? 'active' : ''}`}>
                {h.pop > 0 ? `${h.pop}%` : '—'}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
