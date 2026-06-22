import api from './axios'

export interface LoginRequest {
  email: string
  senha: string
}

export interface RegisterRequest {
  nome: string
  email: string
  senha: string
}

export interface LoginResponse {
  token: string
  nome: string
  email: string
}

export const login = async (payload: LoginRequest): Promise<LoginResponse> => {
  const { data } = await api.post<LoginResponse>('/api/auth/login', payload)
  return data
}

export const register = async (payload: RegisterRequest): Promise<void> => {
  await api.post('/api/auth/register', payload)
}

