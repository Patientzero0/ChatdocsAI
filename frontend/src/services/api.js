import axios from 'axios'
import { toast } from 'react-hot-toast'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080' // changed to 8080

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach token if present
api.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem('authToken')
      if (token) {
        config.headers = config.headers || {}
        config.headers.Authorization = `Bearer ${token}`
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.warn('Failed to attach auth token', e)
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Handle common response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status
    const msg = error?.response?.data?.message

    if (status === 401) {
      try {
        localStorage.removeItem('authToken')
        localStorage.removeItem('user')
      } catch (e) {
        // ignore
      }
      toast.error(msg || 'Session expired. Please sign in again.')
      // redirect to auth page
      window.location.href = '/auth'
    } else if (status === 403) {
      toast.error(msg || 'You do not have permission to perform this action.')
    } else if (status === 500) {
      toast.error('Server error. Please try again later.')
    } else if (msg) {
      toast.error(msg)
    }

    return Promise.reject(error)
  }
)

export default api
