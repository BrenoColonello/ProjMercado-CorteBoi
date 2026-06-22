namespace CorteBoi.Api.DTOs;

public record CriarCorteRequest(
    string Nome,
    string Categoria,
    decimal PesoKg,
    decimal LucroPercent
);

public record CorteResponse(
    int Id,
    string Nome,
    string Categoria,
    decimal PesoKg,
    decimal LucroPercent,
    decimal CustoRealKg,
    decimal PrecoVenda
);

public record AtualizarLucroRequest(decimal LucroPercent);

