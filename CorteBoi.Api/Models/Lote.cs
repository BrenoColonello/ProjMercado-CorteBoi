namespace CorteBoi.Api.Models;

public class Lote
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string TipoAnimal { get; set; } = string.Empty;
    public decimal PesoBrutoKg { get; set; }
    public decimal CustoKgFrigorifico { get; set; }
    public decimal PerdaPercent { get; set; }
    public DateTime DataCompra { get; set; }
    public DateTime CriadoEm { get; set; } = DateTime.UtcNow;
    public int UsuarioId { get; set; }
    public Usuario Usuario { get; set; } = null!;
    public ICollection<Corte> Cortes { get; set; } = new List<Corte>();

    public decimal InvestimentoTotal => PesoBrutoKg * CustoKgFrigorifico;
    public decimal PesoLiquidoKg => PesoBrutoKg * (1 - PerdaPercent / 100);
    public decimal CustoRealKg => PesoLiquidoKg > 0 ? InvestimentoTotal / PesoLiquidoKg : 0;
}

