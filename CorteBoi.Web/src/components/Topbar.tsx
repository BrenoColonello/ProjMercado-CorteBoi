import { useLocation, useNavigate } from 'react-router-dom'

interface TopbarProps {
  titulo: string
  subtitulo?: string
}

export function Topbar({ titulo, subtitulo }: TopbarProps) {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <header style={{ borderBottom: '0.5px solid var(--border-subtle)', padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h2 style={{ margin: 0 }}>{titulo}</h2>
        {subtitulo ? <small style={{ color: 'var(--text-muted)' }}>{subtitulo}</small> : null}
      </div>
      {location.pathname === '/dashboard' ? (
        <button onClick={() => navigate('/lotes/novo')} style={{ background: 'var(--red)', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 14px', fontWeight: 600 }}>
          + Novo Lote
        </button>
      ) : null}
    </header>
  )
}

