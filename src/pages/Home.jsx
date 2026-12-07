import { useState } from 'react'
import Calculator from '../components/Calculator'
import RateCard from '../components/RateCard'
import RateHistory from '../components/RateHistory'
import { useFetch } from '../hooks/useFetch'
import { API, COUNTRIES } from '../utils/currencies'

const QUOTES = COUNTRIES.map((country) => country.currency).join(',')

function Home() {
  const [currency, setCurrency] = useState('COP')
  const { data, loading, error } = useFetch(`${API}&quotes=${QUOTES}`)

  // { COP: 4000, MXN: 20, ... }
  const rates = Object.fromEntries(
    (data ?? []).map((item) => [item.quote, item.rate])
  )

  return (
    <section>
      <h1>Envía dinero a Latinoamérica</h1>
      <p>Mira cuánto cuesta antes de enviar.</p>

      <Calculator
        currency={currency}
        onCurrencyChange={setCurrency}
        rate={rates[currency]}
        loading={loading}
        error={error}
      />

      <RateHistory currency={currency} />

      <h2>Tasas de hoy</h2>
      <p>1 EUR equivale a:</p>
      <div className='rates'>
        {COUNTRIES.map((country) => (
          <RateCard
            key={country.currency}
            name={country.name}
            currency={country.currency}
            rate={rates[country.currency]}
            selected={country.currency === currency}
            onSelect={setCurrency}
          />
        ))}
      </div>
    </section>
  )
}

export default Home
