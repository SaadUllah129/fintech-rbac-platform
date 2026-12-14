import { jwtDecode } from 'jwt-decode'

/**
 * Decode a JWT token and return its payload
 * @param {string} token - JWT token to decode
 * @returns {object|null} Decoded payload or null if invalid
 */
export const decodeToken = (token) => {
  try {
    return jwtDecode(token)
  } catch (error) {
    console.error('Error decoding token:', error)
    return null
  }
}

/**
 * Check if a token is expired
 * @param {string} token - JWT token to check
 * @returns {boolean} True if expired, false otherwise
 */
export const isTokenExpired = (token) => {
  const decoded = decodeToken(token)
  if (!decoded || !decoded.exp) return true
  
  // exp is in seconds, Date.now() is in milliseconds
  return decoded.exp * 1000 < Date.now()
}

/**
 * Get remaining time until token expires (in milliseconds)
 * @param {string} token - JWT token
 * @returns {number} Milliseconds until expiry, 0 if expired or invalid
 */
export const getTokenExpiryTime = (token) => {
  const decoded = decodeToken(token)
  if (!decoded || !decoded.exp) return 0
  
  const expiryTime = decoded.exp * 1000 - Date.now()
  return expiryTime > 0 ? expiryTime : 0
}

/**
 * Extract user email from JWT token
 * @param {string} token - JWT token
 * @returns {string|null} User email or null if not found
 */
export const getEmailFromToken = (token) => {
  const decoded = decodeToken(token)
  if (!decoded) return null
  
  // Try common claim names for email
  return decoded.email || decoded.sub || decoded.username || null
}
