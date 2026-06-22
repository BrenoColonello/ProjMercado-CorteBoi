import { useEffect, useMemo, useState } from 'react'
import { getLotes } from '../api/lotes'
import { BarraRendimento } from '../components/BarraRendimento'
import { MetricCard } from '../components/MetricCard'
import { SimuladorCusto } from '../components/SimuladorCusto'
import { TabelaCortes } from '../components/TabelaCortes'
import { useAppStore } from '../store/useAppStore'
import { formatarBRL, formatarKg } from '../utils/formatacao'

export default function Dashboard() {
  const { lotes, loteAtivo, setLotes, setLoteAtivo } = useAppStore()
  const [erro, setErro] = useState('')

  useEffect(() => {
    const carregar = async () => {
      try {
        const data = await getLotes()
        setLotes(data)
        if (data.length > 0) setLoteAtivo(data[0])
      } catch {
        setErro('Não foi possível carregar os lotes.')
      }
    }
    void carregar()
  }, [setLoteAtivo, setLotes])

  const tituloLote = loteAtivo ? `${loteAtivo.nome} - ${loteAtivo.tipoAnimal}` : 'Sem lote ativo'
  const cards = useMemo(() => {
    if (!loteAtivo) return null
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        <MetricCard titulo='Investimento total' valor={formatarBRL(loteAtivo.investimentoTotal)} />
        <MetricCard titulo='Peso bruto' valor={formatarKg(loteAtivo.pesoBrutoKg)} />
        <MetricCard titulo='Peso liquido' valor={formatarKg(loteAtivo.pesoLiquidoKg)} destaque='var(--green)' />
        <MetricCard titulo='Custo real/kg' valor={formatarBRL(loteAtivo.custoRealKg)} destaque='var(--red-negative)' />
      </div>
    )
  }, [loteAtivo])

  return (
    <div style={{ padding: 16, display: 'grid', gap: 14 }}>
      {lotes.length > 1 ? <select value={loteAtivo?.id ?? ''} onChange={(e) => setLoteAtivo(lotes.find((l) => l.id === Number(e.target.value)) ?? lotes[0])}>{lotes.map((l) => <option key={l.id} value={l.id}>{l.nome}</option>)}</select> : null}
      <small style={{ color: 'var(--text-muted)' }}>{tituloLote}</small>
      {erro ? <p style={{ color: 'var(--red-negative)' }}>{erro}</p> : null}
      {cards}
      {loteAtivo ? <TabelaCortes cortes={loteAtivo.cortes} /> : null}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <SimuladorCusto />
        {loteAtivo ? <BarraRendimento lote={loteAtivo} /> : null}
      </div>
    </div>
  )
}

