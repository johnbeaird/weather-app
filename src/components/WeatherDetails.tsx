import {
  Cloud,
  Droplets,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  Thermometer,
  Wind,
} from 'lucide-react'
import type { ReactNode } from 'react'
import type { CurrentWeather, DailyWeather, Units } from '../types/weather'
import {
  formatPressure,
  formatSpeed,
  formatSunTime,
  formatVisibility,
} from '../utils/format'
import { windDirection } from '../utils/weatherCodes'

interface Props {
  current: CurrentWeather
  daily: DailyWeather
  timezone: string
  units: Units
}

function Detail({
  icon,
  label,
  value,
  sub,
}: {
  icon: ReactNode
  label: string
  value: string
  sub?: string
}) {
  return (
    <div className="detail-card">
      <div className="detail-label">
        {icon}
        <span>{label}</span>
      </div>
      <p className="detail-value">{value}</p>
      {sub && <p className="detail-sub">{sub}</p>}
    </div>
  )
}

export function WeatherDetails({ current, daily, timezone, units }: Props) {
  const uv = current.uv_index
  const uvLabel =
    uv < 3 ? 'Low' : uv < 6 ? 'Moderate' : uv < 8 ? 'High' : uv < 11 ? 'Very high' : 'Extreme'

  return (
    <section className="panel glass" aria-label="Weather details">
      <header className="panel-head">
        <h2>Details</h2>
        <span className="panel-sub">Conditions right now</span>
      </header>
      <div className="details-grid">
        <Detail
          icon={<Wind size={14} />}
          label="Wind"
          value={formatSpeed(current.wind_speed_10m, units)}
          sub={`${windDirection(current.wind_direction_10m)} · Gusts ${formatSpeed(current.wind_gusts_10m, units)}`}
        />
        <Detail
          icon={<Droplets size={14} />}
          label="Humidity"
          value={`${Math.round(current.relative_humidity_2m)}%`}
          sub={`Precip ${current.precipitation.toFixed(1)} mm`}
        />
        <Detail
          icon={<Thermometer size={14} />}
          label="UV index"
          value={String(Math.round(uv * 10) / 10)}
          sub={uvLabel}
        />
        <Detail
          icon={<Gauge size={14} />}
          label="Pressure"
          value={formatPressure(current.pressure_msl, units)}
        />
        <Detail
          icon={<Eye size={14} />}
          label="Visibility"
          value={formatVisibility(current.visibility, units)}
        />
        <Detail
          icon={<Cloud size={14} />}
          label="Cloud cover"
          value={`${Math.round(current.cloud_cover)}%`}
        />
        <Detail
          icon={<Sunrise size={14} />}
          label="Sunrise"
          value={formatSunTime(daily.sunrise[0], timezone)}
        />
        <Detail
          icon={<Sunset size={14} />}
          label="Sunset"
          value={formatSunTime(daily.sunset[0], timezone)}
        />
      </div>
    </section>
  )
}
