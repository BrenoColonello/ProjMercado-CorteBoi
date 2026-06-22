using CorteBoi.Api.Data;
using CorteBoi.Api.DTOs;
using CorteBoi.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

namespace CorteBoi.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/[controller]")]
public class CortesController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly CalculoService _calculoService;

    public CortesController(AppDbContext context, CalculoService calculoService)
    {
        _context = context;
        _calculoService = calculoService;
    }

    [HttpPatch("{id:int}/lucro")]
    public async Task<ActionResult<CorteResponse>> AtualizarLucro(int id, [FromBody] AtualizarLucroRequest request)
    {
        var sub = User.FindFirstValue(JwtRegisteredClaimNames.Sub) ?? User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!int.TryParse(sub, out var usuarioId))
        {
            return Unauthorized();
        }

        var corte = await _context.Cortes
            .Include(c => c.Lote)
            .FirstOrDefaultAsync(c => c.Id == id && c.Lote.UsuarioId == usuarioId);

        if (corte is null)
        {
            return NotFound();
        }

        corte.LucroPercent = request.LucroPercent;
        await _context.SaveChangesAsync();

        var investimento = _calculoService.CalcularInvestimento(corte.Lote.PesoBrutoKg, corte.Lote.CustoKgFrigorifico);
        var pesoLiquido = _calculoService.CalcularPesoLiquido(corte.Lote.PesoBrutoKg, corte.Lote.PerdaPercent);
        var custoReal = _calculoService.CalcularCustoReal(investimento, pesoLiquido);
        var precoVenda = _calculoService.CalcularPrecoVenda(custoReal, corte.LucroPercent);

        return Ok(new CorteResponse(
            corte.Id,
            corte.Nome,
            corte.Categoria,
            corte.PesoKg,
            corte.LucroPercent,
            custoReal,
            precoVenda
        ));
    }
}

