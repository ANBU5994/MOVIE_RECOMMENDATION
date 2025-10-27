    import React, { useEffect, useState } from 'react'
import SearchBar from './components/SearchBar'
import MovieCard from './components/MovieCard'
import Favorites from './components/Favorites'
import MovieModal from './components/MovieModal'

export default function App() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [favorites, setFavorites] = useState([])
  const [selected, setSelected] = useState(null)
  const [info, setInfo] = useState('')
  // API key hardcoded for quick testing per user request.
  // WARNING: embedding API keys in source is insecure for production.
  const API_KEY = 'deba549f'

  useEffect(() => {
    const raw = localStorage.getItem('mf_favs')
    if (raw) setFavorites(JSON.parse(raw))
  }, [])

  useEffect(() => {
    localStorage.setItem('mf_favs', JSON.stringify(favorites))
  }, [favorites])

  async function handleSearch(q) {
    if (!q) return
    setLoading(true)
    setQuery(q)
    setInfo('')
  const key = API_KEY
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${key}&s=${encodeURIComponent(q)}&type=movie`
      )
      const data = await res.json()
      if (data.Response === 'False') {
        setMovies([])
        setInfo('No movies found for "' + q + '"')
        setLoading(false)
        return
      }
      // Use the search results directly (one API call) to make UI faster.
      const results = data.Search.slice(0, 8)
      setMovies(results)
      setInfo('')
    } catch (e) {
      console.error(e)
      setInfo('Error fetching movies')
    } finally {
      setLoading(false)
    }
  }

  // Fetch full details for a single movie when user opens it (on-demand)
  async function openMovie(imdbID) {
  if (!imdbID) return
  const key = API_KEY
    setInfo('Loading details...')
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${key}&i=${imdbID}&plot=full`
      )
      const data = await res.json()
      if (data.Response === 'False') {
        setInfo('Could not load movie details')
        return
      }
      setSelected(data)
      setInfo('')
    } catch (e) {
      console.error(e)
      setInfo('Error loading details')
    }
  }

  function toggleFavorite(movie) {
    const exists = favorites.find((m) => m.imdbID === movie.imdbID)
    if (exists) setFavorites(favorites.filter((m) => m.imdbID !== movie.imdbID))
    else setFavorites([movie, ...favorites])
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Movie Finder</h1>
        <p className="subtitle">Search movies via OMDb and save favorites</p>
      </header>

      <main>
        <SearchBar onSearch={handleSearch} loading={loading} />

        <section className="results">
          {loading ? (
            <div className="spinner" aria-hidden="true"></div>
          ) : info ? (
            <div className="info-message">{info}</div>
          ) : (
            <div className="grid">
              {movies.map((m) => (
                <MovieCard
                  key={m.imdbID}
                  movie={m}
                  isFavorite={!!favorites.find((f) => f.imdbID === m.imdbID)}
                  onToggleFav={() => toggleFavorite(m)}
                  onOpen={openMovie}
                />
              ))}
            </div>
          )}
        </section>

        <Favorites
          items={favorites}
          onToggle={toggleFavorite}
          onOpen={openMovie}
        />
      </main>

      {selected && (
        <MovieModal movie={selected} onClose={() => setSelected(null)} />
      )}

      <footer className="footer">Simple demo app • OMDb data</footer>
    </div>
  )
}
