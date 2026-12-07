import { useState } from 'react'
import { formatDate, formatNumber } from '../utils/currencies'

const WIDTH = 400
const HEIGHT = 140
const PAD = 8

function LineChart({ points, currency }) {
  const [active, setActive] = useState(null)

  const rates = points.map((point) => point.rate)
  const min = Math.min(...rates)
  const max = Math.max(...rates)

  const x = (i) => PAD + (i * (WIDTH - PAD * 2)) / (points.length - 1)
  const y = (rate) =>
    max === min
      ? HEIGHT / 2
      : HEIGHT - PAD - ((rate - min) / (max - min)) * (HEIGHT - PAD * 2)

  const handleMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const position = ((e.clientX - box.left) / box.width) * WIDTH
    const index = Math.round(
      ((position - PAD) / (WIDTH - PAD * 2)) * (points.length - 1)
    )
    setActive(Math.min(points.length - 1, Math.max(0, index)))
  }

  const point = points[active ?? points.length - 1]

  return (
    <div className='chart'>
      <p>
        {formatDate(point.date)}: <strong>{formatNumber(point.rate)} {currency}</strong>
      </p>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role='img'
        aria-label={`Evolución de 1 euro en ${currency} en los últimos 30 días`}
        onPointerMove={handleMove}
        onPointerDown={handleMove}
        onPointerLeave={() => setActive(null)}
      >
        <polyline points={points.map((p, i) => `${x(i)},${y(p.rate)}`).join(' ')} />
        {active !== null && <line x1={x(active)} x2={x(active)} y1='0' y2={HEIGHT} />}
        <circle cx={x(active ?? points.length - 1)} cy={y(point.rate)} r='5' />
      </svg>
      <p className='chart-axis'>
        <span>{formatDate(points[0].date)}</span>
        <span>{formatDate(points[points.length - 1].date)}</span>
      </p>
      <p className='chart-range'>
        Mínimo {formatNumber(min)} · Máximo {formatNumber(max)}
      </p>
    </div>
  )
}

export default LineChart
