import api from './axios'
import type { CorteResponse } from '../types'

export const atualizarLucro = async (id: number, lucroPercent: number): Promise<CorteResponse> => {
  const { data } = await api.patch<CorteResponse>(`/api/cortes/${id}/lucro`, { lucroPercent })
  return data
}

