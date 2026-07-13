import { useCallback, useEffect, useRef, useState } from 'react'
import { displayPlace, fetchWeather, reverseGeocode, searchPlaces } from '../services/weatherApi'
import type { Place, Units, WeatherBundle } from '../types/weather'

const STORAGE_KEY = 'sky-weather-prefs'

interface Prefs {
  units: Units
  lastPlace?: Place
}

function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { units: 'imperial' }
    return JSON.parse(raw) as Prefs
  } catch {
    return { units: 'imperial' }
  }
}

function savePrefs(prefs: Prefs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
}

export function useWeather() {
  const [units, setUnitsState] = useState<Units>(() => loadPrefs().units)
  const [place, setPlace] = useState<Place | null>(() => loadPrefs().lastPlace ?? null)
  const [weather, setWeather] = useState<WeatherBundle | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [suggestions, setSuggestions] = useState<Place[]>([])
  const [searching, setSearching] = useState(false)
  const abortRef = useRef<AbortController | null>(null)
  const searchAbortRef = useRef<AbortController | null>(null)

  const setUnits = useCallback((next: Units) => {
    setUnitsState(next)
    const prefs = loadPrefs()
    savePrefs({ ...prefs, units: next })
  }, [])

  const loadForPlace = useCallback(async (next: Place) => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    setLoading(true)
    setError(null)
    setPlace(next)
    savePrefs({ units: loadPrefs().units, lastPlace: next })

    try {
      const data = await fetchWeather(next.latitude, next.longitude, controller.signal)
      if (!controller.signal.aborted) {
        setWeather(data)
        setLoading(false)
      }
    } catch (err) {
      if ((err as Error).name === 'AbortError') return
      setError(err instanceof Error ? err.message : 'Could not load weather')
      setLoading(false)
    }
  }, [])

  const locate = useCallback(async () => {
    setLoading(true)
    setError(null)

    if (!navigator.geolocation) {
      setError('Geolocation is not supported in this browser.')
      setLoading(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const p = await reverseGeocode(pos.coords.latitude, pos.coords.longitude)
          await loadForPlace(p)
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Location lookup failed')
          setLoading(false)
        }
      },
      (geoErr) => {
        setError(
          geoErr.code === geoErr.PERMISSION_DENIED
            ? 'Location permission denied. Search for a city instead.'
            : 'Could not get your location. Search for a city instead.',
        )
        setLoading(false)
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 },
    )
  }, [loadForPlace])

  const search = useCallback(async (query: string) => {
    searchAbortRef.current?.abort()
    if (query.trim().length < 2) {
      setSuggestions([])
      setSearching(false)
      return
    }
    const controller = new AbortController()
    searchAbortRef.current = controller
    setSearching(true)
    try {
      const results = await searchPlaces(query, controller.signal)
      if (!controller.signal.aborted) {
        setSuggestions(results)
        setSearching(false)
      }
    } catch (err) {
      if ((err as Error).name === 'AbortError') return
      setSuggestions([])
      setSearching(false)
    }
  }, [])

  const selectPlace = useCallback(
    (p: Place) => {
      setSuggestions([])
      void loadForPlace(p)
    },
    [loadForPlace],
  )

  // Initial load: last place or geolocation, else default Austin
  useEffect(() => {
    const prefs = loadPrefs()
    if (prefs.lastPlace) {
      void loadForPlace(prefs.lastPlace)
      return
    }
    void locate()
  }, [loadForPlace, locate])

  const refresh = useCallback(() => {
    if (place) void loadForPlace(place)
    else void locate()
  }, [place, loadForPlace, locate])

  return {
    units,
    setUnits,
    place,
    placeLabel: place ? displayPlace(place) : '',
    weather,
    loading,
    error,
    suggestions,
    searching,
    search,
    selectPlace,
    locate,
    refresh,
  }
}
