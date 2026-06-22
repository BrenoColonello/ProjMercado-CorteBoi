import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CorteResponse, LoteResponse } from '../types'

interface AppStore {
  lotes: LoteResponse[]
  loteAtivo: LoteResponse | null
  setLotes: (lotes: LoteResponse[]) => void
  adicionarLote: (lote: LoteResponse) => void
  setLoteAtivo: (lote: LoteResponse) => void
  atualizarLucroCorte: (corteId: number, novoCorte: CorteResponse) => void
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      lotes: [],
      loteAtivo: null,
      setLotes: (lotes) =>
        set((state) => ({
          lotes,
          loteAtivo: state.loteAtivo ? lotes.find((l) => l.id === state.loteAtivo?.id) ?? lotes[0] ?? null : lotes[0] ?? null,
        })),
      adicionarLote: (lote) => set((state) => ({ lotes: [lote, ...state.lotes], loteAtivo: lote })),
      setLoteAtivo: (lote) => set({ loteAtivo: lote }),
      atualizarLucroCorte: (corteId, novoCorte) =>
        set((state) => {
          const atualizar = (lote: LoteResponse): LoteResponse => ({
            ...lote,
            cortes: lote.cortes.map((corte) => (corte.id === corteId ? novoCorte : corte)),
          })

          return {
            lotes: state.lotes.map(atualizar),
            loteAtivo: state.loteAtivo ? atualizar(state.loteAtivo) : null,
          }
        }),
    }),
    {
      name: 'corteboi_app',
      partialize: (state) => ({ lotes: state.lotes, loteAtivo: state.loteAtivo }),
    },
  ),
)

