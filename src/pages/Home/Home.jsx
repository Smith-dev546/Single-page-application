import React from 'react'
import { useFavorites } from '../../hooks/useFavorites'
import SongCard from '../../components/SongCard/SongCard'
import { getSongs } from '../../data/songs'

const Home = () => {
  const { toggleFavorite, isFavorite } = useFavorites()
  const songs = getSongs()

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <section className="hero-section">
        <h1 className="hero-title">Descubre nueva música</h1>
        <p className="hero-subtitle">Millones de canciones. Explora ahora.</p>
      </section>

      <section className="featured-songs">
        <h2 style={{ marginBottom: '20px', fontSize: '1.8rem', color: '#ffffff' }}>Canciones populares</h2>
        <div className="songs-grid">
          {songs.map(song => (
            <SongCard 
              key={song.id} 
              song={song} 
              onToggleFavorite={toggleFavorite}
              isFavorite={isFavorite(song.id)}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home