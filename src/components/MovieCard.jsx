import React from 'react'

export default function MovieCard({ movie, onToggleFav, isFavorite, onOpen }) {
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : '/placeholder.svg'

  // onOpen will be called with the imdbID so App can fetch details on demand
  const open = () => onOpen && onOpen(movie.imdbID)

  return (
    <article className="card">
      <div className="poster" onClick={open}>
        <img src={poster} alt={`${movie.Title} poster`} />
      </div>
      <div className="card-body">
        <h3>{movie.Title}</h3>
        <p className="muted">{movie.Year} • {movie.Genre || '—'}</p>
        <div className="card-actions">
          <button onClick={onToggleFav} className={isFavorite ? 'fav active' : 'fav'}>
            {isFavorite ? '★ Favorite' : '☆ Add'}
          </button>
          <button onClick={open} className="details">Details</button>
        </div>
      </div>
    </article>
  )
}
