import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { COUNTRIES, formatNumber } from '../utils/currencies'
import { saveOrder } from '../utils/storage'

// Comisión inventada para la demo
const FEE = 1.99

function Calculator({ currency, onCurrencyChange, rate, loading, error }) {
  const [amount, setAmount] = useState('100')
  const { user } = useAuth()
  const navigate = useNavigate()

  const value = Number(amount)
  const valid = value > 0

const handleSubmit = (e) => {
  e.preventDefault()
  saveOrder({
    amount: value,
    total: value + FEE,
    received: value * rate,
    currency
  })
  navigate(user ? '/enviar' : '/registro')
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
        <select value={currency} onChange={(e) => onCurrencyChange(e.target.value)}>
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
            <p>Tipo de referencia: 1 EUR = {formatNumber(rate)} {currency}</p>
            <p>Comisión: {FEE.toLocaleString('es-ES')} EUR</p>
            <p>Total a pagar: {formatNumber(value + FEE)} EUR</p>
            <p className='result'>
              Reciben: {formatNumber(value * rate)} {currency}
            </p>
          </>
        )}
      </div>

      <button type='submit' disabled={!rate}>Enviar dinero</button>
    </form>
  )
}

export default Calculator
