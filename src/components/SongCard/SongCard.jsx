import React, { useState } from 'react'

const SongCard = ({ song, onToggleFavorite, isFavorite }) => {
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlay = (e) => {
    e.stopPropagation()
    setIsPlaying(!isPlaying)
    console.log('Reproduciendo:', song.title)
  }

  const handleFavoriteClick = (e) => {
    e.stopPropagation()
    onToggleFavorite(song)
  }

  return (
    <div className="song-card">
      <div className="song-image-container">
        <img 
          src={song.image} 
          className="song-image" 
          alt={song.title}
        />
        <button 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
        >
          <span className="heart-icon">{isFavorite ? '❤️' : '🤍'}</span>
        </button>
        <button 
          className={`play-button ${isPlaying ? 'playing' : ''}`}
          onClick={handlePlay}
        >
          <span className="play-icon">{isPlaying ? '⏸' : '▶'}</span>
        </button>
      </div>
      <div className="song-info">
        <h3 className="song-title">{song.title}</h3>
        <p className="song-artist">{song.artist}</p>
      </div>
    </div>
  )
}

export default SongCard