import { Navigate, Outlet, createBrowserRouter } from 'react-router-dom'
import { Sidebar } from '../components/Sidebar'
import { Topbar } from '../components/Topbar'
import Dashboard from '../pages/Dashboard'
import Login from '../pages/Login'
import NovoLote from '../pages/NovoLote'
import { useAppStore } from '../store/useAppStore'
import { useAuthStore } from '../store/useAuthStore'

function RotaProtegida() {
  const token = useAuthStore((s) => s.token)
  if (!token) return <Navigate to="/login" replace />
  return <Outlet />
}

function LayoutProtegido() {
  const loteAtivo = useAppStore((s) => s.loteAtivo)
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Topbar titulo='CorteBoi' subtitulo={loteAtivo?.nome} />
        <Outlet />
      </div>
    </div>
  )
}

export const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  {
    element: <RotaProtegida />,
    children: [
      {
        element: <LayoutProtegido />,
        children: [
          { path: '/dashboard', element: <Dashboard /> },
          { path: '/lotes/novo', element: <NovoLote /> },
          { path: '/', element: <Navigate to='/dashboard' replace /> },
        ],
      },
    ],
  },
])

