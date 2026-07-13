import type { DailyWeather, Units } from '../types/weather'
import { formatTemp, formatWeekday } from '../utils/format'
import { getWeatherMeta } from '../utils/weatherCodes'
import { WeatherIcon } from './WeatherIcon'

interface Props {
  daily: DailyWeather
  timezone: string
  units: Units
}

export function DailyForecast({ daily, timezone, units }: Props) {
  const temps = [...daily.temperature_2m_min, ...daily.temperature_2m_max]
  const minAll = Math.min(...temps)
  const maxAll = Math.max(...temps)
  const span = Math.max(maxAll - minAll, 1)

  return (
    <section className="panel glass" aria-label="7-day forecast">
      <header className="panel-head">
        <h2>7-day</h2>
        <span className="panel-sub">High · Low · Rain chance</span>
      </header>
      <ul className="daily-list">
        {daily.time.map((day, i) => {
          const meta = getWeatherMeta(daily.weather_code[i], true)
          const lo = daily.temperature_2m_min[i]
          const hi = daily.temperature_2m_max[i]
          const left = ((lo - minAll) / span) * 100
          const width = ((hi - lo) / span) * 100
          return (
            <li key={day} className="daily-row">
              <span className="daily-day">
                {i === 0 ? 'Today' : formatWeekday(day, timezone, 'short')}
              </span>
              <span className="daily-icon" title={meta.label}>
                <WeatherIcon icon={meta.icon} size={22} />
              </span>
              <span className="daily-pop">
                {daily.precipitation_probability_max[i] > 0
                  ? `${daily.precipitation_probability_max[i]}%`
                  : ''}
              </span>
              <span className="daily-lo">{formatTemp(lo, units)}</span>
              <div className="temp-bar-track" aria-hidden>
                <div
                  className="temp-bar-fill"
                  style={{ marginLeft: `${left}%`, width: `${Math.max(width, 8)}%` }}
                />
              </div>
              <span className="daily-hi">{formatTemp(hi, units)}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
