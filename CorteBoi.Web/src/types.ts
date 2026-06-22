export interface CorteResponse {
  id: number
  nome: string
  categoria: string
  pesoKg: number
  lucroPercent: number
  custoRealKg: number
  precoVenda: number
}

export interface LoteResponse {
  id: number
  nome: string
  tipoAnimal: string
  pesoBrutoKg: number
  custoKgFrigorifico: number
  perdaPercent: number
  investimentoTotal: number
  pesoLiquidoKg: number
  custoRealKg: number
  dataCompra: string
  criadoEm: string
  cortes: CorteResponse[]
}

export interface CriarCorteRequest {
  nome: string
  categoria: string
  pesoKg: number
  lucroPercent: number
}

export interface CriarLoteRequest {
  nome: string
  tipoAnimal: string
  pesoBrutoKg: number
  custoKgFrigorifico: number
  perdaPercent: number
  dataCompra: string
  cortes: CriarCorteRequest[]
}

