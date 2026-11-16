# CorteBoi API

## Configuração
1. Copie `appsettings.Example.json` para `appsettings.json`.
2. Ajuste `ConnectionStrings:DefaultConnection` com os dados do seu PostgreSQL.
3. Troque `Jwt:Key` por uma chave sua (mínimo 32 caracteres).

## Executar localmente
```bash
dotnet run
```
Em desenvolvimento a API cria o banco e aplica as migrations sozinha.
Swagger: http://localhost:5267/swagger

O arquivo `CorteBoi.Api.http` tem exemplos de chamadas (registro, login, lotes).

## Nova migration
```bash
dotnet ef migrations add NomeDaMigration --output-dir Data/Migrations
```

## Publicar
```bash
dotnet publish -c Release -o ./publish
```
Em produção, aplique as migrations manualmente com `dotnet ef database update`.
