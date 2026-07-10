import axios from 'axios'

// Base URL will point to the Spring Boot backend later
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000
})

api.interceptors.request.use((config) => {
  const auth = localStorage.getItem('crm-auth')
  if (auth) {
    const token = JSON.parse(auth)?.token
    if (token) config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('crm-auth')
    }
    return Promise.reject(error)
  }
)

export default api
