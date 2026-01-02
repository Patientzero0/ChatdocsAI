import { useState, useEffect } from 'react'
import { useMutation } from '@tanstack/react-query'
import authService from '../services/authservice'
import { toast } from 'react-hot-toast'

export const useAuth = () => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const currentUser = authService.getCurrentUser()
    if (currentUser) {
      setUser(currentUser)
      setIsAuthenticated(true)
    }
    setIsLoading(false)
  }, [])

  const loginMutation = useMutation({
    mutationFn: ({ email, password }) =>
      authService.login(email, password),
    onSuccess: (data) => {
      setUser(data.user)
      setIsAuthenticated(true)
      toast.success('Logged in successfully!')
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Login failed')
    },
  })

  const registerMutation = useMutation({
    mutationFn: ({ email, password, name }) =>
      authService.register(email, password, name),
    onSuccess: (data) => {
      setUser(data.user)
      setIsAuthenticated(true)
      toast.success('Account created successfully!')
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Registration failed')
    },
  })

  const logout = () => {
    authService.logout()
    setUser(null)
    setIsAuthenticated(false)
    toast.success('Logged out successfully!')
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    login: (vars, opts) => loginMutation.mutate(vars, opts),
    isLoggingIn: loginMutation.isLoading,
    register: (vars, opts) => registerMutation.mutate(vars, opts),
    isRegistering: registerMutation.isLoading,
    logout,
  }
}

export default useAuth