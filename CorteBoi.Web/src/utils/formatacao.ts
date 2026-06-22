export const formatarBRL = (valor: number): string => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export const formatarKg = (valor: number): string => `${valor.toFixed(1)} kg`

export const formatarPercent = (valor: number): string => `${valor > 0 ? '+' : ''}${valor.toFixed(0)}%`

