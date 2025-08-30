import React from 'react'
import { useFavorites } from '../../hooks/useFavorites'
import SongCard from '../../components/SongCard/SongCard'

const Favorites = () => {
  const { favorites, toggleFavorite, isFavorite } = useFavorites()

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h2 style={{ marginBottom: '20px', fontSize: '1.8rem' }}>Tus canciones favoritas</h2>
      
      {favorites.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#b3b3b3' }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px', opacity: '0.5' }}>🎵</div>
          <h3 style={{ color: '#ffffff', marginBottom: '10px' }}>No tienes canciones favoritas aún</h3>
          <p>Agrega canciones a tus favoritos desde la página de inicio</p>
        </div>
      ) : (
        <div className="row">
          {favorites.map(song => (
            <div key={song.id} className="col">
              <SongCard 
                song={song} 
                onToggleFavorite={toggleFavorite}
                isFavorite={isFavorite(song.id)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites