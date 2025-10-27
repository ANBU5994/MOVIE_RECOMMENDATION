import React from 'react'
import MovieCard from './MovieCard'

export default function Favorites({ items, onToggle, onOpen }) {
  if (!items || items.length === 0) return null

  return (
    <section className="favorites">
      <h2>Favorites</h2>
      <div className="grid">
        {items.map((m) => (
          <MovieCard key={m.imdbID} movie={m} isFavorite={true} onToggleFav={() => onToggle(m)} onOpen={() => onOpen(m)} />
        ))}
      </div>
    </section>
  )
}
