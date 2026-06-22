using CorteBoi.Api.DTOs;
using CorteBoi.Api.Models;

namespace CorteBoi.Api.Services;

public class CalculoService
{
    // Centraliza as regras financeiras para manter API e front consistentes.
    public decimal CalcularInvestimento(decimal pesoBruto, decimal custoKg)
        => pesoBruto * custoKg;

    public decimal CalcularPesoLiquido(decimal pesoBruto, decimal perdaPercent)
        => pesoBruto * (1 - perdaPercent / 100);

    public decimal CalcularCustoReal(decimal investimento, decimal pesoLiquido)
        => pesoLiquido > 0 ? investimento / pesoLiquido : 0;

    public decimal CalcularPrecoVenda(decimal custoReal, decimal lucroPercent)
        => custoReal * (1 + lucroPercent / 100);

    public LoteResponse MapearLoteResponse(Lote lote)
    {
        var investimento = CalcularInvestimento(lote.PesoBrutoKg, lote.CustoKgFrigorifico);
        var pesoLiquido = CalcularPesoLiquido(lote.PesoBrutoKg, lote.PerdaPercent);
        var custoReal = CalcularCustoReal(investimento, pesoLiquido);

        var cortes = lote.Cortes.Select(c => new CorteResponse(
            c.Id,
            c.Nome,
            c.Categoria,
            c.PesoKg,
            c.LucroPercent,
            custoReal,
            CalcularPrecoVenda(custoReal, c.LucroPercent)
        )).ToList();

        return new LoteResponse(
            lote.Id,
            lote.Nome,
            lote.TipoAnimal,
            lote.PesoBrutoKg,
            lote.CustoKgFrigorifico,
            lote.PerdaPercent,
            investimento,
            pesoLiquido,
            custoReal,
            lote.DataCompra,
            lote.CriadoEm,
            cortes
        );
    }
}

