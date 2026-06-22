import { NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'
import { LogoBoi } from './LogoBoi'

function IconeQuadrado() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.3" /></svg>
}

export function Sidebar() {
  const navigate = useNavigate()
  const { usuario, logout } = useAuthStore()
  const iniciais = usuario?.nome.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase() ?? 'CB'

  const sair = () => {
    logout()
    navigate('/login')
  }

  const estiloItem = ({ isActive }: { isActive: boolean }) => ({
    padding: '8px 10px',
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    background: isActive ? 'var(--bg-surface)' : 'transparent',
    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
  })

  return <aside style={{ width: 220, background: 'var(--bg-deep)', borderRight: '0.5px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '100vh', padding: 16 }}>
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}><LogoBoi /><div><div style={{ fontWeight: 600 }}>CorteBoi</div><small style={{ color: 'var(--text-muted)' }}>precificação</small></div></div>
      <small style={{ color: 'var(--text-muted)' }}>OPERACAO</small>
      <nav style={{ marginTop: 8, display: 'grid', gap: 6 }}>
        <NavLink to="/dashboard" style={estiloItem}><IconeQuadrado />Painel</NavLink>
        <NavLink to="/dashboard" style={estiloItem}><IconeQuadrado />Lotes</NavLink>
        <NavLink to="/dashboard" style={estiloItem}><IconeQuadrado />Cortes</NavLink>
      </nav>
      <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: 16 }}>FINANCEIRO</small>
      <nav style={{ marginTop: 8, display: 'grid', gap: 6 }}>
        <NavLink to="/dashboard" style={estiloItem}><IconeQuadrado />Precificação</NavLink>
        <NavLink to="/dashboard" style={estiloItem}><IconeQuadrado />Relatórios</NavLink>
      </nav>
    </div>
    <div style={{ borderTop: '0.5px solid var(--border-subtle)', paddingTop: 12 }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--bg-surface)', display: 'grid', placeItems: 'center' }}>{iniciais}</div>
        <div><div>{usuario?.nome ?? 'Usuário'}</div><small style={{ color: 'var(--text-muted)' }}>Operador</small></div>
      </div>
      <button onClick={sair} style={{ marginTop: 10, width: '100%', background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-secondary)', borderRadius: 8, padding: '8px 10px' }}>Sair</button>
    </div>
  </aside>
}
