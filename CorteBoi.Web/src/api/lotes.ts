import api from './axios'
import type { CriarLoteRequest, LoteResponse } from '../types'

export const getLotes = async (): Promise<LoteResponse[]> => {
  const { data } = await api.get<LoteResponse[]>('/api/lotes')
  return data
}

export const getLote = async (id: number): Promise<LoteResponse> => {
  const { data } = await api.get<LoteResponse>(`/api/lotes/${id}`)
  return data
}

export const criarLote = async (payload: CriarLoteRequest): Promise<LoteResponse> => {
  const { data } = await api.post<LoteResponse>('/api/lotes', payload)
  return data
}

export const deletarLote = async (id: number): Promise<void> => {
  await api.delete(`/api/lotes/${id}`)
}

