import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { login, register } from '../api/auth'
import { LogoBoi } from '../components/LogoBoi'
import { useAuthStore } from '../store/useAuthStore'

const estiloInput = { height: 42, padding: '0 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }

export default function Login() {
  const navigate = useNavigate()
  const loginStore = useAuthStore((s) => s.login)
  const [modoCadastro, setModoCadastro] = useState(false)
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErro('')
    setCarregando(true)
    try {
      if (modoCadastro) {
        await register({ nome, email, senha })
      }
      const resp = await login({ email, senha })
      loginStore(resp.token, { nome: resp.nome, email: resp.email })
      navigate('/dashboard')
    } catch (err) {
      if (axios.isAxiosError(err) && !err.response) {
        setErro('Não foi possível falar com a API. Ela está rodando?')
      } else if (axios.isAxiosError(err) && err.response?.status === 409) {
        setErro('Esse e-mail já está cadastrado.')
      } else if (modoCadastro) {
        setErro('Não foi possível criar a conta.')
      } else {
        setErro('Não foi possível autenticar. Verifique suas credenciais.')
      }
    } finally {
      setCarregando(false)
    }
  }

  const trocarModo = () => {
    setModoCadastro((m) => !m)
    setErro('')
  }

  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
      <form onSubmit={onSubmit} style={{ width: 380, background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: 16, padding: 40 }}>
        <div style={{ textAlign: 'center' }}><LogoBoi size={48} /><h1 style={{ fontSize: 24, marginBottom: 4 }}>CorteBoi</h1><p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 32 }}>Precificação inteligente de desossa</p></div>
        <div style={{ display: 'grid', gap: 10 }}>
          {modoCadastro ? <input required placeholder='Nome' value={nome} onChange={(e) => setNome(e.target.value)} style={estiloInput} /> : null}
          <input required type='email' placeholder='E-mail' value={email} onChange={(e) => setEmail(e.target.value)} style={estiloInput} />
          <input required type='password' placeholder='Senha' value={senha} onChange={(e) => setSenha(e.target.value)} style={estiloInput} />
        </div>
        {erro ? <p style={{ color: 'var(--red-negative)', fontSize: 13 }}>{erro}</p> : null}
        <button type='submit' disabled={carregando} style={{ width: '100%', height: 42, borderRadius: 8, border: 'none', marginTop: 8, background: 'var(--red)', color: '#fff', fontWeight: 500 }}>
          {carregando ? 'Aguarde...' : modoCadastro ? 'Criar conta' : 'Entrar'}
        </button>
        <button type='button' onClick={trocarModo} style={{ width: '100%', marginTop: 10, background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontSize: 13, cursor: 'pointer' }}>
          {modoCadastro ? 'Já tenho conta — entrar' : 'Não tem conta? Criar conta'}
        </button>
        <p style={{ color: '#4B5563', fontSize: 11, marginTop: 16, textAlign: 'center' }}>CorteBoi v1.0 - uso interno</p>
      </form>
    </main>
  )
}
