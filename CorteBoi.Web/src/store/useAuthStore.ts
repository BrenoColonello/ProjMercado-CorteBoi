import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Usuario {
  nome: string
  email: string
}

interface AuthStore {
  token: string | null
  usuario: Usuario | null
  login: (token: string, usuario: Usuario) => void
  logout: () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      token: null,
      usuario: null,
      login: (token, usuario) => {
        localStorage.setItem('corteboi_token', token)
        set({ token, usuario })
      },
      logout: () => {
        localStorage.removeItem('corteboi_token')
        set({ token: null, usuario: null })
      },
    }),
    {
      name: 'corteboi_auth',
      partialize: (state) => ({ token: state.token, usuario: state.usuario }),
      onRehydrateStorage: () => (state) => {
        if (state?.token) {
          localStorage.setItem('corteboi_token', state.token)
        }
      },
    },
  ),
)

