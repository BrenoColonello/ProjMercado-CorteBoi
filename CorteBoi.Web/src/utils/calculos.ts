export const calcularInvestimento = (pesoBruto: number, custoKg: number): number => pesoBruto * custoKg

export const calcularPesoLiquido = (pesoBruto: number, perdaPercent: number): number => pesoBruto * (1 - perdaPercent / 100)

export const calcularCustoReal = (investimento: number, pesoLiquido: number): number => (pesoLiquido > 0 ? investimento / pesoLiquido : 0)

export const calcularPrecoVenda = (custoReal: number, lucroPercent: number): number => custoReal * (1 + lucroPercent / 100)

export const distribuirCortes = (pesoBruto: number, custoReal: number) =>
  [
    { nome: 'Picanha', categoria: 'super-premium', pesoKg: +(pesoBruto * 0.02).toFixed(1), lucroPercent: 150 },
    { nome: 'Filé Mignon', categoria: 'super-premium', pesoKg: +(pesoBruto * 0.015).toFixed(1), lucroPercent: 140 },
    { nome: 'Alcatra', categoria: 'nobre', pesoKg: +(pesoBruto * 0.04).toFixed(1), lucroPercent: 80 },
    { nome: 'Contrafilé', categoria: 'nobre', pesoKg: +(pesoBruto * 0.045).toFixed(1), lucroPercent: 70 },
    { nome: 'Patinho', categoria: 'dia-a-dia', pesoKg: +(pesoBruto * 0.035).toFixed(1), lucroPercent: 50 },
    { nome: 'Coxão Mole', categoria: 'dia-a-dia', pesoKg: +(pesoBruto * 0.03).toFixed(1), lucroPercent: 45 },
    { nome: 'Acém', categoria: 'chamariz', pesoKg: +(pesoBruto * 0.06).toFixed(1), lucroPercent: 5 },
    { nome: 'Paleta', categoria: 'chamariz', pesoKg: +(pesoBruto * 0.05).toFixed(1), lucroPercent: 5 },
    { nome: 'Costela', categoria: 'chamariz', pesoKg: +(pesoBruto * 0.07).toFixed(1), lucroPercent: -10 },
    { nome: 'Músculo', categoria: 'dia-a-dia', pesoKg: +(pesoBruto * 0.04).toFixed(1), lucroPercent: 20 },
    { nome: 'Moída', categoria: 'dia-a-dia', pesoKg: +(pesoBruto * 0.03).toFixed(1), lucroPercent: 15 },
  ].map((c) => ({ ...c, custoRealKg: custoReal, precoVenda: calcularPrecoVenda(custoReal, c.lucroPercent) }))

