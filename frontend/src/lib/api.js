import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

let isRefreshing = false
let queuedRequests = []

const flushQueue = (error, token = null) => {
  queuedRequests.forEach((promise) => {
    if (error) {
      promise.reject(error)
    } else {
      promise.resolve(token)
    }
  })
  queuedRequests = []
}

api.interceptors.request.use((request) => {
  const token = window.localStorage.getItem('finboma_access')
  if (token) {
    request.headers.Authorization = `Bearer ${token}`
  }
  return request
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    const status = error?.response?.status

    if (status !== 401 || originalRequest?._retry) {
      return Promise.reject(error)
    }

    const refresh = window.localStorage.getItem('finboma_refresh')
    if (!refresh) {
      window.localStorage.removeItem('finboma_access')
      return Promise.reject(error)
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        queuedRequests.push({ resolve, reject })
      }).then((token) => {
        originalRequest.headers.Authorization = `Bearer ${token}`
        return api(originalRequest)
      })
    }

    originalRequest._retry = true
    isRefreshing = true

    try {
      const { data } = await axios.post(`${baseURL}/api/v1/auth/refresh/`, { refresh })
      const newAccess = data?.access
      if (!newAccess) {
        throw new Error('No access token returned from refresh endpoint.')
      }
      window.localStorage.setItem('finboma_access', newAccess)
      flushQueue(null, newAccess)
      originalRequest.headers.Authorization = `Bearer ${newAccess}`
      return api(originalRequest)
    } catch (refreshError) {
      flushQueue(refreshError, null)
      window.localStorage.removeItem('finboma_access')
      window.localStorage.removeItem('finboma_refresh')
      return Promise.reject(refreshError)
    } finally {
      isRefreshing = false
    }
  }
)

export default api
