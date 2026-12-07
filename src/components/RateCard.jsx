import { memo } from 'react'
import { formatNumber } from '../utils/currencies'

// memo: solo se vuelve a pintar la tarjeta cuyas props cambian
function RateCard({ name, currency, rate, selected, onSelect }) {
  return (
    <button
      type='button'
      className='rate-card'
      aria-pressed={selected}
      onClick={() => onSelect(currency)}
    >
      <span>{name}</span>
      <strong>
        {rate ? formatNumber(rate) : '—'} {currency}
      </strong>
    </button>
  )
}

export default memo(RateCard)
