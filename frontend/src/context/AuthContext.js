import React, { createContext, useContext } from 'react'
import useAuth from '../hooks/useAuth'

const AuthContext = createContext(null)

// named export for provider
export function AuthProvider({ children }) {
  const auth = useAuth()
  // use createElement to avoid JSX in a .js file
  return React.createElement(AuthContext.Provider, { value: auth }, children)
}

// named export for hook used across the app
export function useAuthContext() {
  const context = useContext(AuthContext)
  if (context == null) {
    throw new Error('useAuthContext must be used within AuthProvider')
  }
  return context
}

// keep default export for compatibility
export default AuthContext