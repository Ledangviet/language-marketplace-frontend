// src/shared/api/axios.ts
import axios from 'axios'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, // ví dụ: http://localhost:5000/api
  withCredentials: true, // Send cookies with requests
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add a request interceptor to include the access token in the headers
api.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor: handle 401 errors and refresh token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      try {
        // Call the refresh token endpoint to get a new access token
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        )
        // After refreshing the token, retry the original request
        return api(originalRequest)
      } catch (refreshError) {
        // If refresh fails → redirect to login
        window.location.href = '/auth/login'
      }
    }

    return Promise.reject(error)
  }
)

export default api
