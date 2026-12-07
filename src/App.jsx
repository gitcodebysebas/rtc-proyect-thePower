import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Transfers from './pages/Transfers'
import Register from './pages/Register'
import Login from './pages/Login'
import Send from './pages/Send'
import './App.css'

function App() {
  return (
    <div className='App'>
      <Navbar />
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/quienes-somos' element={<About />} />
          <Route path='/mis-envios' element={<Transfers />} />
          <Route path='/registro' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/enviar' element={<Send />} />
          <Route path='*' element={<Home />} />
        </Routes>
      </main>
      <footer>Proyecto demo: no se envía dinero real.</footer>
    </div>
  )
}

export default App
