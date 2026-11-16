import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:5267',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('corteboi_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Token vencido ou inválido: limpa a sessão e volta para o login.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const naTelaDeLogin = window.location.pathname === '/login'
    if (error?.response?.status === 401 && !naTelaDeLogin) {
      localStorage.removeItem('corteboi_token')
      localStorage.removeItem('corteboi_auth')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export default api
