import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './AuthContext'

// Demo sin servidor: NO es seguridad real.
// La clave no se guarda en texto, solo su huella (hash).
const hash = async (text) => {
  const data = new TextEncoder().encode(text)
  const buffer = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(buffer), (b) =>
    b.toString(16).padStart(2, '0')
  ).join('')
}

const read = (key) => JSON.parse(localStorage.getItem(key))

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read('s2l_session'))

  const startSession = useCallback(({ name, email }) => {
    localStorage.setItem('s2l_session', JSON.stringify({ name, email }))
    setUser({ name, email })
  }, [])

  const register = useCallback(
    async ({ name, email, password }) => {
      const account = { name, email, passwordHash: await hash(password) }
      localStorage.setItem('s2l_account', JSON.stringify(account))
      startSession(account)
    },
    [startSession]
  )

  const login = useCallback(
    async ({ email, password }) => {
      const account = read('s2l_account')
      const ok =
        account?.email === email &&
        account.passwordHash === (await hash(password))
      if (ok) startSession(account)
      return ok
    },
    [startSession]
  )

  const logout = useCallback(() => {
    localStorage.removeItem('s2l_session')
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, register, login, logout }),
    [user, register, login, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
