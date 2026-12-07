import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.jpg'

function Navbar() {
  return (
    <header className='navbar'>
      <NavLink to='/' className='logo'>
      <img src={logo} alt='' />
        Send2Latam
      </NavLink>
      <nav>
        <NavLink to='/' end>
          Inicio
        </NavLink>
        <NavLink to='/quienes-somos'>Quiénes somos</NavLink>
        <NavLink to='/mis-envios'>Mis envíos</NavLink>
      </nav>
    </header>
  )
}

export default Navbar
