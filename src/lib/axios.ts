/**
 * Axios Instance Configuration
 * Centralized HTTP client with interceptors
 */

import axios, { type AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'
import { API_URL } from '@/constants/common-const'

// Create axios instance with default config
export const axiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor - Add auth tokens, logging, etc.
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // You can add auth tokens here
    // const token = localStorage.getItem('token')
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`
    // }

    // Log requests in development
    if (import.meta.env.DEV) {
      console.log('🚀 API Request:', config.method?.toUpperCase(), config.url)
    }

    return config
  },
  (error: AxiosError) => {
    console.error('❌ Request Error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor - Handle errors globally
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log responses in development
    if (import.meta.env.DEV) {
      console.log('✅ API Response:', response.config.url, response.status)
    }
    return response
  },
  (error: AxiosError) => {
    // Handle common errors
    if (error.response) {
      // Server responded with error status
      const status = error.response.status
      const message = error.response.data

      switch (status) {
        case 401:
          console.error('🔒 Unauthorized - Please login')
          // Redirect to login or refresh token
          break
        case 403:
          console.error('🚫 Forbidden - Access denied')
          break
        case 404:
          console.error('🔍 Not Found')
          break
        case 500:
          console.error('💥 Server Error')
          break
        default:
          console.error(`❌ Error ${status}:`, message)
      }
    } else if (error.request) {
      // Request made but no response
      console.error('📡 Network Error - No response received')
    } else {
      // Something else happened
      console.error('❌ Error:', error.message)
    }

    return Promise.reject(error)
  }
)

export default axiosInstance
