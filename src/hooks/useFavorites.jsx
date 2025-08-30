import { createContext, useContext, useState, useEffect } from 'react'

const FavoritesContext = createContext()

export const useFavorites = () => {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites debe ser usado dentro de un FavoritesProvider')
  }
  return context
}

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const storedFavorites = localStorage.getItem('kodigoMusicFavorites')
    if (storedFavorites) {
      setFavorites(JSON.parse(storedFavorites))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('kodigoMusicFavorites', JSON.stringify(favorites))
  }, [favorites])

  const toggleFavorite = (song) => {
    setFavorites(prevFavorites => {
      const isAlreadyFavorite = prevFavorites.some(fav => fav.id === song.id)
      
      if (isAlreadyFavorite) {
        return prevFavorites.filter(fav => fav.id !== song.id)
      } else {
        return [...prevFavorites, song]
      }
    })
  }

  const isFavorite = (songId) => {
    return favorites.some(song => song.id === songId)
  }

  const value = {
    favorites,
    toggleFavorite,
    isFavorite
  }

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}