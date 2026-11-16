# CorteBoi

Sistema web para precificação de desossa de boi em açougues.

## Estrutura
- `CorteBoi.Api`: ASP.NET Core Web API (.NET 8, EF Core + PostgreSQL, JWT)
- `CorteBoi.Web`: React 19 + TypeScript + Vite

## Pré-requisitos
- .NET 8 SDK
- Node.js 20+
- PostgreSQL 16 (instalado no PC **ou** via Docker)

## Rodando local (passo a passo)

### 1) Banco de dados
Com Docker (mais fácil):
```bash
docker compose up -d
```
Sobe um Postgres em `localhost:5432` com usuário `postgres`, senha `postgres` e banco `corteboi`.

Sem Docker: use o PostgreSQL instalado no PC. O banco `corteboi` é criado sozinho pela API.

### 2) API
```bash
cd CorteBoi.Api
copy appsettings.Example.json appsettings.json   # no Linux/Mac: cp
dotnet run
```
- Se o seu Postgres não usa a senha `postgres`, ajuste `ConnectionStrings:DefaultConnection` no `appsettings.json`.
- Em desenvolvimento a API **aplica as migrations sozinha** ao subir (cria as tabelas).
- API: http://localhost:5267 — Swagger: http://localhost:5267/swagger

### 3) Front-end
Em outro terminal:
```bash
cd CorteBoi.Web
copy .env.example .env   # no Linux/Mac: cp
npm install
npm run dev
```
Abra http://localhost:5173, clique em **Criar conta** e depois crie um lote.

## Migrations (quando mudar os models)
```bash
dotnet tool install --global dotnet-ef --version 8.*
cd CorteBoi.Api
dotnet ef migrations add NomeDaMigration --output-dir Data/Migrations
```

## Publicar
```bash
dotnet publish -c Release -o ./publish
```
Em produção as migrations **não** rodam sozinhas: aplique com `dotnet ef database update`.

## Observações
- `appsettings.json` e `.env` estão no `.gitignore` (têm segredo).
- CORS de desenvolvimento liberado para `http://localhost:5173`.
