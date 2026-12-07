import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function Transfers() {
  const { user, logout } = useAuth()

  if (!user) {
    return (
      <section>
        <h1>Mis envíos</h1>
        <p>Inicia sesión para ver tus envíos.</p>
        <div className='actions'>
          <Link to='/login' className='button'>Iniciar sesión</Link>
          <Link to='/registro' className='button secondary'>Crear cuenta</Link>
        </div>
      </section>
    )
  }

  return (
    <section>
      <h1>Mis envíos</h1>
      <p>Hola, {user.name}. Aún no tienes envíos.</p>
      <button type='button' onClick={logout}>Cerrar sesión</button>
    </section>
  )
}

export default Transfers
