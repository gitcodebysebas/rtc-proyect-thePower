import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { formatNumber } from '../utils/currencies'
import { getTransfers } from '../utils/storage'

function Transfers() {
  const { user, logout } = useAuth()

  if (!user) {
    return (
      <section>
        <h2>Mis envíos</h2>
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
      <h2>Mis envíos</h2>
      <p>Hola, {user.name}.</p>
      {getTransfers(user.email).length === 0 && <p>Aún no tienes envíos.</p>}
      {getTransfers(user.email).map((item) => (
        <article className='card' key={item.id}>
          <strong>{item.fullName}</strong>
          <p>
            {formatNumber(item.amount)} EUR → {formatNumber(item.received)} {item.currency}
          </p>
        </article>
      ))}
      <button type='button' onClick={logout}>Cerrar sesión</button>
    </section>
  )
}

export default Transfers
