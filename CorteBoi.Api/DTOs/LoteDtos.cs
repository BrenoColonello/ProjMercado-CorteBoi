namespace CorteBoi.Api.DTOs;

public record CriarLoteRequest(
    string Nome,
    string TipoAnimal,
    decimal PesoBrutoKg,
    decimal CustoKgFrigorifico,
    decimal PerdaPercent,
    DateTime DataCompra,
    List<CriarCorteRequest> Cortes
);

public record LoteResponse(
    int Id,
    string Nome,
    string TipoAnimal,
    decimal PesoBrutoKg,
    decimal CustoKgFrigorifico,
    decimal PerdaPercent,
    decimal InvestimentoTotal,
    decimal PesoLiquidoKg,
    decimal CustoRealKg,
    DateTime DataCompra,
    DateTime CriadoEm,
    List<CorteResponse> Cortes
);

