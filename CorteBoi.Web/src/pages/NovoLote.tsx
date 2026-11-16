import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { criarLote } from '../api/lotes'
import { useAppStore } from '../store/useAppStore'
import type { CriarCorteRequest } from '../types'
import { calcularCustoReal, calcularInvestimento, calcularPesoLiquido, calcularPrecoVenda, distribuirCortes } from '../utils/calculos'
import { formatarBRL } from '../utils/formatacao'

export default function NovoLote() {
  const navigate = useNavigate()
  const adicionarLote = useAppStore((s) => s.adicionarLote)

  const [nome, setNome] = useState('Lote 01')
  const [tipoAnimal, setTipoAnimal] = useState('Boi')
  const [pesoBrutoKg, setPesoBrutoKg] = useState(250)
  const [custoKgFrigorifico, setCustoKgFrigorifico] = useState(22)
  const [perdaPercent, setPerdaPercent] = useState(30)
  const [dataCompra, setDataCompra] = useState(new Date().toISOString().slice(0, 10))
  const [cortes, setCortes] = useState<CriarCorteRequest[]>([])
  const [erro, setErro] = useState('')
  const [salvando, setSalvando] = useState(false)

  const preview = useMemo(() => {
    const investimento = calcularInvestimento(pesoBrutoKg, custoKgFrigorifico)
    const liquido = calcularPesoLiquido(pesoBrutoKg, perdaPercent)
    const custoReal = calcularCustoReal(investimento, liquido)
    return { investimento, liquido, custoReal }
  }, [pesoBrutoKg, custoKgFrigorifico, perdaPercent])

  useEffect(() => {
    const auto = distribuirCortes(pesoBrutoKg, preview.custoReal).map((c) => ({
      nome: c.nome,
      categoria: c.categoria,
      pesoKg: c.pesoKg,
      lucroPercent: c.lucroPercent,
    }))
    setCortes(auto)
  }, [pesoBrutoKg, preview.custoReal])

  const salvar = async (e: FormEvent) => {
    e.preventDefault()
    setErro('')
    setSalvando(true)
    try {
      const lote = await criarLote({ nome, tipoAnimal, pesoBrutoKg, custoKgFrigorifico, perdaPercent, dataCompra, cortes })
      adicionarLote(lote)
      navigate('/dashboard')
    } catch {
      setErro('Não foi possível salvar o lote. Confira os dados e se a API está rodando.')
    } finally {
      setSalvando(false)
    }
  }

  return <form onSubmit={salvar} style={{ padding: 20 }}>
    <div style={{ margin: '0 auto', maxWidth: 680, background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: 12, padding: 18 }}>
      <h2>Novo lote</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder='Nome do lote' />
        <select value={tipoAnimal} onChange={(e) => setTipoAnimal(e.target.value)}><option>Novilha</option><option>Boi</option><option>Vaca</option><option>Touro</option></select>
        <input type='number' value={pesoBrutoKg} onChange={(e) => setPesoBrutoKg(Number(e.target.value))} placeholder='Peso bruto' />
        <input type='number' step='0.01' value={custoKgFrigorifico} onChange={(e) => setCustoKgFrigorifico(Number(e.target.value))} placeholder='Custo/kg' />
        <div><input type='range' min={20} max={40} value={perdaPercent} onChange={(e) => setPerdaPercent(Number(e.target.value))} /><span>{perdaPercent}%</span></div>
        <input type='date' value={dataCompra} onChange={(e) => setDataCompra(e.target.value)} />
      </div>
      <p>Investimento total: {formatarBRL(preview.investimento)}</p>
      <p>Peso liquido estimado: {preview.liquido.toFixed(1)} kg</p>
      <p style={{ fontSize: 20, color: 'var(--red-negative)' }}>Custo real/kg: {formatarBRL(preview.custoReal)}</p>
      <p style={{ color: 'var(--text-muted)' }}>A media de venda deve superar esse valor para não ter prejuizo.</p>

      <table style={{ width: '100%', marginTop: 12 }}>
        <thead><tr><th>Corte</th><th>Categoria</th><th>Peso (kg)</th><th>% Lucro</th><th>Preco sugerido</th></tr></thead>
        <tbody>{cortes.map((c, i) => <tr key={`${c.nome}-${i}`}>
          <td>{c.nome}</td><td>{c.categoria}</td>
          <td><input type='number' value={c.pesoKg} onChange={(e) => setCortes((prev) => prev.map((x, idx) => idx === i ? { ...x, pesoKg: Number(e.target.value) } : x))} /></td>
          <td><input type='number' value={c.lucroPercent} onChange={(e) => setCortes((prev) => prev.map((x, idx) => idx === i ? { ...x, lucroPercent: Number(e.target.value) } : x))} /></td>
          <td>{formatarBRL(calcularPrecoVenda(preview.custoReal, c.lucroPercent))}</td>
        </tr>)}</tbody>
      </table>

      {erro ? <p style={{ color: 'var(--red-negative)', fontSize: 13 }}>{erro}</p> : null}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
        <button type='button' onClick={() => navigate('/dashboard')} style={{ border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-primary)', borderRadius: 8, padding: '8px 14px' }}>Cancelar</button>
        <button type='submit' style={{ border: 'none', background: 'var(--red)', color: '#fff', borderRadius: 8, padding: '8px 14px' }} disabled={salvando}>{salvando ? 'Salvando...' : 'Salvar lote'}</button>
      </div>
    </div>
  </form>
}

