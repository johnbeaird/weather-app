import { Loader2, MapPin, Search, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { Place } from '../types/weather'
import { displayPlace } from '../services/weatherApi'

interface Props {
  suggestions: Place[]
  searching: boolean
  onSearch: (q: string) => void
  onSelect: (p: Place) => void
  onLocate: () => void
}

export function SearchBar({ suggestions, searching, onSearch, onSelect, onLocate }: Props) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const listId = useId()
  const wrapRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<number | null>(null)

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  useEffect(() => {
    if (debounceRef.current) window.clearTimeout(debounceRef.current)
    debounceRef.current = window.setTimeout(() => onSearch(query), 220)
    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current)
    }
  }, [query, onSearch])

  return (
    <div className="search" ref={wrapRef}>
      <div className="search-field">
        <Search size={18} className="search-icon" aria-hidden />
        <input
          type="search"
          value={query}
          placeholder="Search city or place…"
          aria-label="Search city"
          aria-autocomplete="list"
          aria-controls={listId}
          aria-expanded={open && suggestions.length > 0}
          autoComplete="off"
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false)
              ;(e.target as HTMLInputElement).blur()
            }
            if (e.key === 'Enter' && suggestions[0]) {
              onSelect(suggestions[0])
              setQuery('')
              setOpen(false)
            }
          }}
        />
        {query && (
          <button
            type="button"
            className="icon-btn ghost"
            aria-label="Clear search"
            onClick={() => {
              setQuery('')
              onSearch('')
            }}
          >
            <X size={16} />
          </button>
        )}
        {searching ? (
          <Loader2 size={16} className="spin muted" aria-hidden />
        ) : (
          <button type="button" className="icon-btn" aria-label="Use my location" onClick={onLocate}>
            <MapPin size={18} />
          </button>
        )}
      </div>

      {open && suggestions.length > 0 && (
        <ul id={listId} className="suggestions" role="listbox">
          {suggestions.map((p) => (
            <li key={p.id} role="option">
              <button
                type="button"
                onClick={() => {
                  onSelect(p)
                  setQuery('')
                  setOpen(false)
                }}
              >
                <MapPin size={14} aria-hidden />
                <span>{displayPlace(p)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
