using CorteBoi.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace CorteBoi.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Usuario> Usuarios => Set<Usuario>();
    public DbSet<Lote> Lotes => Set<Lote>();
    public DbSet<Corte> Cortes => Set<Corte>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Usuario>()
            .HasIndex(u => u.Email)
            .IsUnique();

        modelBuilder.Entity<Usuario>()
            .Property(u => u.Email)
            .HasMaxLength(200);

        modelBuilder.Entity<Lote>()
            .Property(l => l.PesoBrutoKg)
            .HasColumnType("decimal(10,2)");

        modelBuilder.Entity<Lote>()
            .Property(l => l.CustoKgFrigorifico)
            .HasColumnType("decimal(10,2)");

        modelBuilder.Entity<Lote>()
            .Property(l => l.PerdaPercent)
            .HasColumnType("decimal(5,2)");

        modelBuilder.Entity<Lote>()
            .Ignore(l => l.InvestimentoTotal)
            .Ignore(l => l.PesoLiquidoKg)
            .Ignore(l => l.CustoRealKg);

        modelBuilder.Entity<Corte>()
            .Property(c => c.PesoKg)
            .HasColumnType("decimal(10,2)");

        modelBuilder.Entity<Corte>()
            .Property(c => c.LucroPercent)
            .HasColumnType("decimal(5,2)");

        modelBuilder.Entity<Corte>()
            .Ignore(c => c.PrecoVenda);

        modelBuilder.Entity<Lote>()
            .HasOne(l => l.Usuario)
            .WithMany(u => u.Lotes)
            .HasForeignKey(l => l.UsuarioId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Corte>()
            .HasOne(c => c.Lote)
            .WithMany(l => l.Cortes)
            .HasForeignKey(c => c.LoteId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}

