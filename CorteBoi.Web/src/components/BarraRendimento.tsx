import type { LoteResponse } from '../types'
import { formatarBRL } from '../utils/formatacao'

interface Props { lote: LoteResponse }

export function BarraRendimento({ lote }: Props) {
  const total = lote.cortes.reduce((acc, c) => acc + c.pesoKg, 0)
  const receita = lote.cortes.reduce((acc, c) => acc + c.precoVenda * c.pesoKg, 0)
  const investimento = lote.investimentoTotal

  return (
    <section style={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: 12, padding: 16 }}>
      <h3>Barra de rendimento</h3>
      <div style={{ display: 'grid', gap: 6 }}>
        {lote.cortes.map((c) => (
          <div key={c.id}>
            <small>{c.nome}</small>
            <div style={{ height: 8, borderRadius: 99, background: 'var(--bg-primary)', overflow: 'hidden' }}>
              <div style={{ height: 8, width: `${total > 0 ? (c.pesoKg / total) * 100 : 0}%`, background: 'var(--blue)' }} />
            </div>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 12 }}>Receita projetada: {formatarBRL(receita)}</p>
      <p>Lucro estimado: <span style={{ color: receita - investimento >= 0 ? 'var(--green)' : 'var(--red-negative)' }}>{formatarBRL(receita - investimento)}</span></p>
    </section>
  )
}

