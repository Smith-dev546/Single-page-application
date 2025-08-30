import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navigation = () => {
  const location = useLocation()

  return (
    <nav className="bottom-nav">
      <Link 
        to="/" 
        className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
      >
        <span>🏠</span>
        <span>Inicio</span>
      </Link>
      <Link 
        to="/favorites" 
        className={`nav-item ${location.pathname === '/favorites' ? 'active' : ''}`}
      >
        <span>❤️</span>
        <span>Favoritos</span>
      </Link>
    </nav>
  )
}

export default Navigation