# Placar — Perguntas & Respostas

Painel para conduzir um quiz entre dois times, servido por uma aplicação ASP.NET Core em C#.

## Executar

Instale o SDK do .NET 8 (ou um SDK mais recente compatível com o .NET 8). Na pasta do projeto, execute:

```powershell
dotnet run --urls http://localhost:4173
```

Acesse http://localhost:4173. Não é necessário Python. A interface continua usando HTML, CSS e JavaScript no navegador; o ASP.NET Core entrega os arquivos da aplicação.

As perguntas ficam em `questions.json`. Para adicionar rodadas, inclua objetos no array `questions`. O placar fica na memória da página enquanto ela estiver aberta.
