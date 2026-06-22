# CorteBoi

Sistema desktop/web para precificação de desossa de boi em açougues.

## Estrutura
- `CorteBoi.Api`: ASP.NET Core Web API (.NET 8, EF Core, JWT)
- `CorteBoi.Web`: React 18 + TypeScript + Vite

## Back-end (`CorteBoi.Api`)
### 1) Configurar Azure SQL e JWT
- Copie `appsettings.Example.json` para `appsettings.json`.
- Configure:
  - `ConnectionStrings:DefaultConnection` com a string do Azure SQL (`Server=...database.windows.net;Database=...;User Id=...;Password=...;Encrypt=True;TrustServerCertificate=False;`)
  - `Jwt:Key` (min. 32 chars), `Jwt:Issuer`, `Jwt:Audience`.

### 2) Gerar/aplicar migrations manualmente no Azure SQL
```bash
dotnet ef migrations add InitialCreate --output-dir Data/Migrations
dotnet ef database update --connection "STRING_DO_AZURE_AQUI"
```

### 3) Rodar API
```bash
dotnet restore
dotnet run
```

### 4) Deploy no Azure App Service
```bash
dotnet publish -c Release -o ./publish
```
Publique a pasta `publish` no App Service (.NET 8).

## Front-end (`CorteBoi.Web`)
1. Copie `.env.example` para `.env` e configure `VITE_API_URL`.
2. Instale dependências e rode:
```bash
npm install
npm run dev
```

## Observações
- `appsettings.json` está no `.gitignore` por conter segredo.
- CORS de desenvolvimento habilitado para `http://localhost:5173`.
