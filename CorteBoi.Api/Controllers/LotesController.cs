using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using CorteBoi.Api.Data;
using CorteBoi.Api.DTOs;
using CorteBoi.Api.Models;
using CorteBoi.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CorteBoi.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/[controller]")]
public class LotesController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly CalculoService _calculoService;

    public LotesController(AppDbContext context, CalculoService calculoService)
    {
        _context = context;
        _calculoService = calculoService;
    }

    [HttpGet]
    public async Task<ActionResult<List<LoteResponse>>> GetTodos()
    {
        var usuarioId = ObterUsuarioId();
        if (usuarioId is null) return Unauthorized();

        var lotes = await _context.Lotes
            .Include(l => l.Cortes)
            .Where(l => l.UsuarioId == usuarioId.Value)
            .OrderByDescending(l => l.CriadoEm)
            .ToListAsync();

        return Ok(lotes.Select(_calculoService.MapearLoteResponse).ToList());
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<LoteResponse>> GetPorId(int id)
    {
        var usuarioId = ObterUsuarioId();
        if (usuarioId is null) return Unauthorized();

        var lote = await _context.Lotes
            .Include(l => l.Cortes)
            .FirstOrDefaultAsync(l => l.Id == id && l.UsuarioId == usuarioId.Value);

        if (lote is null) return NotFound();

        return Ok(_calculoService.MapearLoteResponse(lote));
    }

    [HttpPost]
    public async Task<ActionResult<LoteResponse>> Criar([FromBody] CriarLoteRequest request)
    {
        var usuarioId = ObterUsuarioId();
        if (usuarioId is null) return Unauthorized();

        var lote = new Lote
        {
            Nome = request.Nome.Trim(),
            TipoAnimal = request.TipoAnimal,
            PesoBrutoKg = request.PesoBrutoKg,
            CustoKgFrigorifico = request.CustoKgFrigorifico,
            PerdaPercent = request.PerdaPercent,
            // O front manda só a data ("2026-11-16"); o PostgreSQL (timestamptz) só aceita DateTime em UTC.
            DataCompra = DateTime.SpecifyKind(request.DataCompra.Date, DateTimeKind.Utc),
            UsuarioId = usuarioId.Value,
            Cortes = request.Cortes.Select(c => new Corte
            {
                Nome = c.Nome,
                Categoria = c.Categoria,
                PesoKg = c.PesoKg,
                LucroPercent = c.LucroPercent
            }).ToList()
        };

        _context.Lotes.Add(lote);
        await _context.SaveChangesAsync();

        var loteCriado = await _context.Lotes
            .Include(l => l.Cortes)
            .FirstAsync(l => l.Id == lote.Id);

        return CreatedAtAction(nameof(GetPorId), new { id = lote.Id }, _calculoService.MapearLoteResponse(loteCriado));
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Deletar(int id)
    {
        var usuarioId = ObterUsuarioId();
        if (usuarioId is null) return Unauthorized();

        var lote = await _context.Lotes.FirstOrDefaultAsync(l => l.Id == id && l.UsuarioId == usuarioId.Value);
        if (lote is null) return NotFound();

        _context.Lotes.Remove(lote);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    private int? ObterUsuarioId()
    {
        var sub = User.FindFirstValue(JwtRegisteredClaimNames.Sub) ?? User.FindFirstValue(ClaimTypes.NameIdentifier);
        return int.TryParse(sub, out var id) ? id : null;
    }
}

