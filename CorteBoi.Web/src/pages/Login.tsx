import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/auth'
import { LogoBoi } from '../components/LogoBoi'
import { useAuthStore } from '../store/useAuthStore'

export default function Login() {
  const navigate = useNavigate()
  const loginStore = useAuthStore((s) => s.login)
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErro('')
    try {
      const resp = await login({ email, senha })
      loginStore(resp.token, { nome: resp.nome, email: resp.email })
      navigate('/dashboard')
    } catch {
      setErro('N?o foi poss?vel autenticar. Verifique suas credenciais.')
    }
  }

  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
      <form onSubmit={onSubmit} style={{ width: 380, background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: 16, padding: 40 }}>
        <div style={{ textAlign: 'center' }}><LogoBoi size={48} /><h1 style={{ fontSize: 24, marginBottom: 4 }}>CorteBoi</h1><p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 32 }}>Precifica??o inteligente de desossa</p></div>
        <div style={{ display: 'grid', gap: 10 }}>
          <input placeholder='E-mail' value={email} onChange={(e) => setEmail(e.target.value)} style={{ height: 42, padding: '0 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
          <input type='password' placeholder='Senha' value={senha} onChange={(e) => setSenha(e.target.value)} style={{ height: 42, padding: '0 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
        </div>
        {erro ? <p style={{ color: 'var(--red-negative)', fontSize: 13 }}>{erro}</p> : null}
        <button type='submit' style={{ width: '100%', height: 42, borderRadius: 8, border: 'none', marginTop: 8, background: 'var(--red)', color: '#fff', fontWeight: 500 }}>Entrar</button>
        <p style={{ color: '#4B5563', fontSize: 11, marginTop: 16, textAlign: 'center' }}>CorteBoi v1.0 - uso interno</p>
      </form>
    </main>
  )
}

