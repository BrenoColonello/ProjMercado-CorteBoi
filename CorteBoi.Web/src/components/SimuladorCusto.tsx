import { useMemo, useState } from 'react'
import { calcularCustoReal, calcularInvestimento, calcularPesoLiquido } from '../utils/calculos'
import { formatarBRL, formatarKg } from '../utils/formatacao'

export function SimuladorCusto() {
  const [pesoBruto, setPesoBruto] = useState(250)
  const [custoKg, setCustoKg] = useState(22)
  const [perda, setPerda] = useState(30)

  const calc = useMemo(() => {
    const investimento = calcularInvestimento(pesoBruto, custoKg)
    const liquido = calcularPesoLiquido(pesoBruto, perda)
    const custoReal = calcularCustoReal(investimento, liquido)
    return { investimento, liquido, custoReal }
  }, [pesoBruto, custoKg, perda])

  return <section style={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: 12, padding: 16 }}>
    <h3>Simulador de custo</h3>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
      <input type="number" value={pesoBruto} onChange={(e) => setPesoBruto(Number(e.target.value))} />
      <input type="number" value={custoKg} onChange={(e) => setCustoKg(Number(e.target.value))} />
      <input type="number" value={perda} onChange={(e) => setPerda(Number(e.target.value))} />
    </div>
    <p>{formatarBRL(calc.investimento)} | {formatarKg(calc.liquido)} | {formatarBRL(calc.custoReal)}</p>
  </section>
}

