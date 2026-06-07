import axios from 'axios'
import { storage } from './storage'

// Defaults to the same-origin "/api" path, which is proxied to the backend
// (Vite dev proxy / Vercel rewrite) to sidestep CORS.
const baseURL = import.meta.env.VITE_API_BASE_URL ?? '/api'

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
})

// Attach the bearer token to every request.
api.interceptors.request.use((config) => {
  const token = storage.getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// On 401, clear the session and bounce to login (handled outside React tree).
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      const onLogin = window.location.pathname.startsWith('/login')
      storage.clear()
      if (!onLogin) {
        window.location.assign('/login')
      }
    }
    return Promise.reject(error)
  },
)

/**
 * Unwrap the API envelope. Real API: { status, message, data }.
 * Doc shape: { success, data }. Either way we return `data`.
 */
export function unwrap<T>(payload: { data: T }): T {
  return payload.data
}
