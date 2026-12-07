import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useExchangeRate } from '../hooks/useExchangeRate'

const COUNTRIES = [
  { name: 'Colombia', currency: 'COP' },
  { name: 'México', currency: 'MXN' },
  { name: 'Perú', currency: 'PEN' },
  { name: 'Argentina', currency: 'ARS' },
  { name: 'Brasil', currency: 'BRL' },
  { name: 'Chile', currency: 'CLP' },
  { name: 'República Dominicana', currency: 'DOP' }
]

const FEE = 1.99

function Calculator() {
  const [amount, setAmount] = useState('100')
  const [currency, setCurrency] = useState('COP')
  const { rate, loading, error } = useExchangeRate(currency)
  const { user } = useAuth()
  const navigate = useNavigate()

  const value = Number(amount)
  const valid = value > 0

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate(user ? '/mis-envios' : '/registro')
  }

  return (
    <form className='card' onSubmit={handleSubmit}>
      <label className='field'>
        ¿Cuánto quieres enviar? (EUR)
        <input
          type='number'
          min='1'
          step='0.01'
          required
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </label>

      <label className='field'>
        ¿A dónde?
        <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
          {COUNTRIES.map((country) => (
            <option key={country.currency} value={country.currency}>
              {country.name} ({country.currency})
            </option>
          ))}
        </select>
      </label>

      <div className='summary' aria-live='polite'>
        {loading && <p>Consultando el tipo de cambio...</p>}
        {error && <p className='error'>No pudimos obtener el tipo de cambio.</p>}
        {rate && valid && (
          <>
            <p>Tipo de referencia: 1 EUR = {rate.toLocaleString('es-ES')} {currency}</p>
            <p>Comisión: {FEE.toLocaleString('es-ES')} EUR</p>
            <p>Total a pagar: {(value + FEE).toLocaleString('es-ES', { maximumFractionDigits: 2 })} EUR</p>
            <p className='result'>
              Reciben: {(value * rate).toLocaleString('es-ES', { maximumFractionDigits: 2 })} {currency}
            </p>
          </>
        )}
      </div>

      <button type='submit'>Enviar dinero</button>
    </form>
  )
}

export default Calculator
