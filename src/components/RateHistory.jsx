import { memo, useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import { API } from '../utils/currencies'
import LineChart from './LineChart'

const daysAgo = (days) =>
  new Date(Date.now() - days * 86400000).toISOString().slice(0, 10)

function RateHistory({ currency }) {
  const [from] = useState(() => daysAgo(30))
  const { data, loading, error } = useFetch(
    `${API}&quotes=${currency}&from=${from}`
  )

  if (loading) return <p>Cargando los últimos 30 días...</p>
  if (error || !data || data.length < 2) {
    return <p className='error'>No pudimos cargar el histórico.</p>
  }

  // Esta única petición alimenta el indicador y el gráfico
  const change = (data[data.length - 1].rate / data[0].rate - 1) * 100
  const flat = Math.abs(change) < 0.05
  const up = change > 0

  return (
    <div className='card'>
      <h2>Últimos 30 días</h2>
      <p className={flat ? 'trend' : up ? 'trend up' : 'trend down'}>
        {flat
          ? `→ El cambio a ${currency} está casi igual que hace 30 días`
          : `${up ? '▲' : '▼'} Hoy reciben un ${Math.abs(change).toFixed(1).replace('.', ',')} % ${up ? 'más' : 'menos'} que hace 30 días`}
      </p>
      <LineChart key={currency} points={data} currency={currency} />
    </div>
  )
}

export default memo(RateHistory)
