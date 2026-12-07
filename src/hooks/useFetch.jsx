import { useEffect, useState } from 'react'

export const useFetch = (url) => {
  const [result, setResult] = useState({ url: null })

  useEffect(() => {
    const controller = new AbortController()

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then((data) => setResult({ url, data }))
      .catch((err) => {
        if (err.name !== 'AbortError') setResult({ url, error: true })
      })

    return () => controller.abort()
  }, [url])

  const loading = result.url !== url

  return {
    data: loading ? undefined : result.data,
    error: !loading && result.error,
    loading
  }
}
