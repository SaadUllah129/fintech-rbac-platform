import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTokenExpiryTime, getEmailFromToken, isTokenExpired, decodeToken } from '../utils/tokenUtils'
import api, { setAuthContextRef } from '../api/axios'

const AuthContext = createContext(null)

// Refresh token 60 seconds before expiry
const REFRESH_BUFFER_MS = 60 * 1000

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(null)
  const [refreshToken, setRefreshToken] = useState(() => {
    // Try to restore refresh token from sessionStorage on initial load
    // NOTE: In a real app, refreshToken should be stored in an httpOnly cookie set by the backend.
    // We use sessionStorage as a fallback since httpOnly cookies require backend support.
    return sessionStorage.getItem('refreshToken')
  })
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const refreshTimerRef = useRef(null)
  const navigate = useNavigate()

  // Clear the refresh timer
  const clearRefreshTimer = useCallback(() => {
    if (refreshTimerRef.current) {
      clearTimeout(refreshTimerRef.current)
      refreshTimerRef.current = null
    }
  }, [])

  // Logout function
  const logout = useCallback(() => {
    clearRefreshTimer()
    setAccessToken(null)
    setRefreshToken(null)
    setUser(null)
    sessionStorage.removeItem('refreshToken')
    navigate('/login')
  }, [clearRefreshTimer, navigate])

  // Refresh the access token
  const refreshAccessToken = useCallback(async () => {
    if (!refreshToken) {
      logout()
      return null
    }

    try {
      const response = await api.post(`/api/auth/refresh?refreshToken=${refreshToken}`, null, {
        skipAuthInterceptor: true
      })
      
      const { accessToken: newAccessToken, refreshToken: newRefreshToken } = response.data
      
      setAccessToken(newAccessToken)
      if (newRefreshToken) {
        setRefreshToken(newRefreshToken)
        sessionStorage.setItem('refreshToken', newRefreshToken)
      }
      
      // Update user info from new token
      const email = getEmailFromToken(newAccessToken)
      if (email) {
        setUser({ email })
      }
      
      return newAccessToken
    } catch (error) {
      console.error('Token refresh failed:', error)
      logout()
      return null
    }
  }, [refreshToken, logout])

  // Schedule proactive token refresh
  const scheduleTokenRefresh = useCallback((token) => {
    clearRefreshTimer()
    
    const expiryTime = getTokenExpiryTime(token)
    if (expiryTime <= 0) return
    
    // Refresh 60 seconds before expiry
    const refreshTime = Math.max(expiryTime - REFRESH_BUFFER_MS, 0)
    
    refreshTimerRef.current = setTimeout(() => {
      refreshAccessToken()
    }, refreshTime)
  }, [clearRefreshTimer, refreshAccessToken])

  // Login function
  const login = useCallback((newAccessToken, newRefreshToken) => {
    setAccessToken(newAccessToken)
    setRefreshToken(newRefreshToken)
    
    // Store refresh token in sessionStorage as fallback
    // NOTE: In production, this should be an httpOnly cookie set by the backend
    sessionStorage.setItem('refreshToken', newRefreshToken)
    
    // Extract user info from token
    const email = getEmailFromToken(newAccessToken)
    if (email) {
      setUser({ email })
    }
    
    // Schedule proactive refresh
    scheduleTokenRefresh(newAccessToken)
  }, [scheduleTokenRefresh])

  // Initialize auth state on mount
  useEffect(() => {
    const initAuth = async () => {
      if (refreshToken && !accessToken) {
        // Try to get a new access token using the stored refresh token
        await refreshAccessToken()
      }
      setIsLoading(false)
    }
    
    initAuth()
  }, []) // Only run on mount

  // Schedule token refresh when access token changes
  useEffect(() => {
    if (accessToken) {
      scheduleTokenRefresh(accessToken)
    }
    return () => clearRefreshTimer()
  }, [accessToken, scheduleTokenRefresh, clearRefreshTimer])

  // Set up the auth context ref for axios interceptors
  useEffect(() => {
    setAuthContextRef({
      getAccessToken: () => accessToken,
      refreshAccessToken,
      logout
    })
  }, [accessToken, refreshAccessToken, logout])

  const isAuthenticated = !!accessToken && !isTokenExpired(accessToken)

  const value = {
    accessToken,
    refreshToken,
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    refreshAccessToken
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
