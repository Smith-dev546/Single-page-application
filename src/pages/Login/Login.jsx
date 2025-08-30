import React from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm()
  
  const { login } = useAuth()
  const navigate = useNavigate()

  const onSubmit = (data) => {
    login({
      name: data.email.split('@')[0],
      email: data.email
    })
    navigate('/') // Redirige al home después del login
  }

  return (
    <div className="login-page">
      <div className="login-form">
        <div className="text-center mb-4">
          <h1 style={{ color: '#1DB954', fontSize: '2.5rem', marginBottom: '10px' }}>Kodigo Music</h1>
          <p className="text-secondary">Tu plataforma de música favorita</p>
        </div>
        
        <h2 className="text-center mb-3">Iniciar Sesión</h2>
        <p className="text-center text-secondary mb-4">Ingresa a tu cuenta</p>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label htmlFor="email" style={{ display: 'block', marginBottom: '5px' }}>
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              {...register('email', {
                required: 'El correo electrónico es requerido',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Correo electrónico inválido'
                }
              })}
              style={{
                width: '100%',
                padding: '12px',
                border: errors.email ? '1px solid #e74c3c' : '1px solid #333',
                borderRadius: '4px',
                backgroundColor: '#121212',
                color: '#fff'
              }}
              placeholder="tu@email.com"
            />
            {errors.email && (
              <span style={{ color: '#e74c3c', fontSize: '0.85rem', display: 'block', marginTop: '5px' }}>
                {errors.email.message}
              </span>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="password" style={{ display: 'block', marginBottom: '5px' }}>
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              {...register('password', {
                required: 'La contraseña es requerida',
                minLength: {
                  value: 6,
                  message: 'La contraseña debe tener al menos 6 caracteres'
                }
              })}
              style={{
                width: '100%',
                padding: '12px',
                border: errors.password ? '1px solid #e74c3c' : '1px solid #333',
                borderRadius: '4px',
                backgroundColor: '#121212',
                color: '#fff'
              }}
              placeholder="Tu contraseña"
            />
            {errors.password && (
              <span style={{ color: '#e74c3c', fontSize: '0.85rem', display: 'block', marginTop: '5px' }}>
                {errors.password.message}
              </span>
            )}
          </div>

          <button 
            type="submit" 
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#1DB954',
              color: '#000',
              border: 'none',
              borderRadius: '20px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginBottom: '1rem'
            }}
          >
            Iniciar Sesión
          </button>
        </form>

        <div className="text-center">
          <a href="#forgot" style={{ color: '#1DB954', textDecoration: 'none', display: 'block', marginBottom: '10px' }}>
            ¿Olvidaste tu contraseña?
          </a>
          <p className="text-secondary">
            ¿No tienes cuenta? <a href="#register" style={{ color: '#1DB954', textDecoration: 'none' }}>Regístrate</a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login