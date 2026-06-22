interface MetricCardProps { titulo: string; valor: string; destaque?: string }

export function MetricCard({ titulo, valor, destaque }: MetricCardProps) {
  return (
    <div style={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: 12, padding: 16 }}>
      <small style={{ color: 'var(--text-muted)' }}>{titulo}</small>
      <div style={{ marginTop: 8, fontSize: 22, fontWeight: 700, color: destaque ?? 'var(--text-primary)' }}>{valor}</div>
    </div>
  )
}

