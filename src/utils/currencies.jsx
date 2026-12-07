export const API = 'https://api.frankfurter.dev/v2/rates?base=EUR'

export const COUNTRIES = [
  { name: 'Colombia', currency: 'COP' },
  { name: 'México', currency: 'MXN' },
  { name: 'Perú', currency: 'PEN' },
  { name: 'Argentina', currency: 'ARS' },
  { name: 'Brasil', currency: 'BRL' },
  { name: 'Chile', currency: 'CLP' },
  { name: 'República Dominicana', currency: 'DOP' }
]

export const formatNumber = (number) =>
  number.toLocaleString('es-ES', { maximumFractionDigits: 2 })

export const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short'
  })
