import { Download, RefreshCw } from 'lucide-react'
import type { CSSProperties } from 'react'
import { CurrentWeatherCard } from './components/CurrentWeather'
import { DailyForecast } from './components/DailyForecast'
import { HourlyForecast } from './components/HourlyForecast'
import { InstallPrompt } from './components/InstallPrompt'
import { SearchBar } from './components/SearchBar'
import { WeatherDetails } from './components/WeatherDetails'
import { useInstallPrompt } from './hooks/useInstallPrompt'
import { useWeather } from './hooks/useWeather'
import { getTheme } from './utils/weatherCodes'

export default function App() {
  const {
    units,
    setUnits,
    place,
    placeLabel,
    weather,
    loading,
    error,
    suggestions,
    searching,
    search,
    selectPlace,
    locate,
    refresh,
  } = useWeather()
  const { canInstall, install, dismiss: dismissInstall } = useInstallPrompt()

  const isDay = weather?.current.is_day === 1
  const theme = weather
    ? getTheme(weather.current.weather_code, isDay)
    : {
        sky: 'linear-gradient(160deg, #0b1220 0%, #152238 50%, #0f172a 100%)',
        accent: '#93c5fd',
        glow: 'rgba(147, 197, 253, 0.25)',
        label: 'loading',
      }

  return (
    <div
      className="app"
      style={
        {
          background: theme.sky,
          ['--accent' as string]: theme.accent,
          ['--glow' as string]: theme.glow,
        } as CSSProperties
      }
    >
      <div className="bg-orbs" aria-hidden>
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>

      <div className="shell">
        <header className="topbar">
          <div className="brand">
            <span className="brand-mark" aria-hidden />
            <div>
              <p className="brand-name">Sky</p>
              <p className="brand-tag">Accurate local weather</p>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="unit-toggle" role="group" aria-label="Temperature units">
              <button
                type="button"
                className={units === 'imperial' ? 'active' : ''}
                onClick={() => setUnits('imperial')}
              >
                °F
              </button>
              <button
                type="button"
                className={units === 'metric' ? 'active' : ''}
                onClick={() => setUnits('metric')}
              >
                °C
              </button>
            </div>
            {canInstall && (
              <button
                type="button"
                className="icon-btn glass-btn"
                aria-label="Install Sky as an app"
                title="Install app"
                onClick={() => void install()}
              >
                <Download size={18} />
              </button>
            )}
            <button
              type="button"
              className="icon-btn glass-btn"
              aria-label="Refresh weather"
              onClick={refresh}
              disabled={loading}
            >
              <RefreshCw size={18} className={loading ? 'spin' : ''} />
            </button>
          </div>
        </header>

        <InstallPrompt
          visible={canInstall}
          onInstall={() => void install()}
          onDismiss={dismissInstall}
        />

        <SearchBar
          suggestions={suggestions}
          searching={searching}
          onSearch={search}
          onSelect={selectPlace}
          onLocate={locate}
        />

        {error && (
          <div className="banner error glass" role="alert">
            <p>{error}</p>
            <button type="button" onClick={locate}>
              Try my location
            </button>
          </div>
        )}

        {loading && !weather && (
          <div className="skeleton-stack" aria-busy="true" aria-label="Loading weather">
            <div className="skel hero" />
            <div className="skel panel" />
            <div className="skel panel" />
          </div>
        )}

        {weather && place && (
          <main className={`content ${loading ? 'dim' : ''}`}>
            <CurrentWeatherCard
              place={place}
              placeLabel={placeLabel}
              current={weather.current}
              timezone={weather.timezone}
              units={units}
              high={weather.daily.temperature_2m_max[0]}
              low={weather.daily.temperature_2m_min[0]}
            />
            <HourlyForecast
              hourly={weather.hourly}
              timezone={weather.timezone}
              units={units}
              currentTime={weather.current.time}
            />
            <div className="split">
              <DailyForecast daily={weather.daily} timezone={weather.timezone} units={units} />
              <WeatherDetails
                current={weather.current}
                daily={weather.daily}
                timezone={weather.timezone}
                units={units}
              />
            </div>
            <footer className="footer">
              <p>
                Data from{' '}
                <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
                  Open-Meteo
                </a>{' '}
                · No API key required · Cached preferences stay on this device
              </p>
            </footer>
          </main>
        )}
      </div>
    </div>
  )
}
