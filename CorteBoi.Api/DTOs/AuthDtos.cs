namespace CorteBoi.Api.DTOs;

public record LoginRequest(string Email, string Senha);
public record LoginResponse(string Token, string Nome, string Email);
public record RegisterRequest(string Nome, string Email, string Senha);

