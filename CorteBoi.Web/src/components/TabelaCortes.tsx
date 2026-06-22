import { useEffect, useState } from 'react'
import { atualizarLucro } from '../api/cortes'
import { useAppStore } from '../store/useAppStore'
import type { CorteResponse } from '../types'
import { calcularPrecoVenda } from '../utils/calculos'
import { formatarBRL, formatarKg, formatarPercent } from '../utils/formatacao'

interface Props { cortes: CorteResponse[] }

const corCategoria: Record<string, string> = {
  'super-premium': 'var(--blue)',
  nobre: 'var(--green)',
  'dia-a-dia': 'var(--yellow)',
  chamariz: 'var(--text-secondary)',
}

export function TabelaCortes({ cortes }: Props) {
  const atualizar = useAppStore((s) => s.atualizarLucroCorte)
  const [timers, setTimers] = useState<Record<number, number>>({})

  const onChangeLucro = (corte: CorteResponse, valor: number) => {
    // Atualiza imediatamente na UI para feedback rápido.
    const novo: CorteResponse = {
      ...corte,
      lucroPercent: valor,
      precoVenda: calcularPrecoVenda(corte.custoRealKg, valor),
    }
    atualizar(corte.id, novo)

    if (timers[corte.id]) window.clearTimeout(timers[corte.id])

    // Evita excesso de chamadas enquanto o usuário digita.
    const timer = window.setTimeout(async () => {
      const atualizado = await atualizarLucro(corte.id, valor)
      atualizar(corte.id, atualizado)
    }, 600)

    setTimers((prev) => ({ ...prev, [corte.id]: timer }))
  }

  useEffect(() => () => Object.values(timers).forEach((id) => window.clearTimeout(id)), [timers])

  return (
    <div style={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr>{['Corte', 'Categoria', 'Peso (kg)', 'Custo real/kg', '% Lucro', 'Preço de venda', 'Margem'].map((h) => <th key={h} style={{ textAlign: 'left', padding: 12, color: 'var(--text-secondary)', borderBottom: '0.5px solid var(--border)' }}>{h}</th>)}</tr></thead>
        <tbody>
          {cortes.map((corte) => (
            <tr key={corte.id}>
              <td style={{ padding: 12 }}>{corte.nome}</td>
              <td style={{ padding: 12 }}><span style={{ background: 'var(--bg-primary)', color: corCategoria[corte.categoria] ?? 'var(--text-secondary)', borderRadius: 999, padding: '4px 8px', border: '0.5px solid var(--border)' }}>{corte.categoria}</span></td>
              <td style={{ padding: 12 }}>{formatarKg(corte.pesoKg)}</td>
              <td style={{ padding: 12 }}>{formatarBRL(corte.custoRealKg)}</td>
              <td style={{ padding: 12 }}><input type="number" value={corte.lucroPercent} onChange={(e) => onChangeLucro(corte, Number(e.target.value))} style={{ width: 72, background: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: 6, padding: 6 }} /></td>
              <td style={{ padding: 12 }}>{formatarBRL(corte.precoVenda)}</td>
              <td style={{ padding: 12, color: corte.lucroPercent >= 0 ? 'var(--green)' : 'var(--red-negative)' }}>{formatarPercent(corte.lucroPercent)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

