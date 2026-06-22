# CorteBoi API

## Configuração do appsettings.json
1. Copie `appsettings.Example.json` para `appsettings.json`.
2. Preencha `ConnectionStrings:DefaultConnection` com sua string do Azure SQL Database.
3. Preencha `Jwt:Key`, `Jwt:Issuer`, `Jwt:Audience`.

## Migrations para Azure SQL (manual)
As migrations **não** são executadas automaticamente.

```bash
dotnet ef migrations add InitialCreate --output-dir Data/Migrations
dotnet ef database update --connection "STRING_DO_AZURE_AQUI"
```

## Executar API localmente
```bash
dotnet restore
dotnet run
```

## Publicar no Azure App Service
```bash
dotnet publish -c Release -o ./publish
```
Depois publique a pasta `publish` no Azure App Service (Web App Linux/Windows com runtime .NET 8).
