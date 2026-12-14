import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ||
  process.env.REACT_APP_API_BASE_URL ||
  'http://localhost:8080'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Reference to auth context (set by AuthProvider)
let authContextRef = null

export const setAuthContextRef = (ref) => {
  authContextRef = ref
}

// Request interceptor to attach access token
api.interceptors.request.use(
  (config) => {
    // Skip if explicitly marked (for refresh requests)
    if (config.skipAuthInterceptor) {
      return config
    }
    
    const accessToken = authContextRef?.getAccessToken?.()
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle 401 errors and refresh token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    
    // Skip if this is already a retry or a refresh request
    if (
      originalRequest._retry ||
      originalRequest.skipAuthInterceptor ||
      error.response?.status !== 401
    ) {
      return Promise.reject(error)
    }
    
    originalRequest._retry = true
    
    try {
      // Attempt to refresh the token
      const newAccessToken = await authContextRef?.refreshAccessToken?.()
      
      if (newAccessToken) {
        // Update the authorization header and retry
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
        return api(originalRequest)
      }
    } catch (refreshError) {
      // Refresh failed, logout will be handled by refreshAccessToken
      return Promise.reject(refreshError)
    }
    
    // If we get here, logout
    authContextRef?.logout?.()
    return Promise.reject(error)
  }
)

export default api
