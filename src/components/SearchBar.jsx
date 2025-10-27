import React, { useState, useEffect, useRef } from 'react'

export default function SearchBar({ onSearch, loading }) {
  const [q, setQ] = useState('')
  const timer = useRef(null)

  function submit(e) {
    e && e.preventDefault()
    if (!q.trim()) return
    if (timer.current) {
      clearTimeout(timer.current)
      timer.current = null
    }
    onSearch(q.trim())
  }

  // debounce typed input to avoid many API calls
  useEffect(() => {
    if (!q.trim()) return
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      onSearch(q.trim())
      timer.current = null
    }, 600)
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q])

  return (
    <form className="search" onSubmit={submit} onKeyDown={(e)=>{ if(e.key==='Enter'){submit(e)} }}>
      <input
        aria-label="Search movies"
        placeholder="Search movies (e.g. Batman)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  )
}
