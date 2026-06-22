namespace CorteBoi.Api.Models;

public class Corte
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string Categoria { get; set; } = string.Empty;
    public decimal PesoKg { get; set; }
    public decimal LucroPercent { get; set; }
    public int LoteId { get; set; }
    public Lote Lote { get; set; } = null!;

    public decimal PrecoVenda { get; set; }
}

