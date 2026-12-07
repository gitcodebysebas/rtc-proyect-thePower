import { useEffect, useState } from 'react'

export const useExchangeRate = (currency) => {
  const [result, setResult] = useState({ currency: null })

  useEffect(() => {
    const controller = new AbortController()

    fetch(`https://api.frankfurter.dev/v2/rate/eur/${currency}`, {
      signal: controller.signal
    })
      .then((res) => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then((data) => setResult({ currency, rate: data.rate }))
      .catch((err) => {
        if (err.name !== 'AbortError') setResult({ currency, error: true })
      })

    return () => controller.abort()
  }, [currency])

  const loading = result.currency !== currency

  return {
    rate: loading ? null : result.rate,
    error: !loading && result.error,
    loading
  }
}
