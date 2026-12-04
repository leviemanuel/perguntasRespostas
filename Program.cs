var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// Serve apenas os arquivos usados pela interface e pelo jogo.
var files = new Dictionary<string, (string FileName, string ContentType)>
{
    ["/"] = ("index.html", "text/html; charset=utf-8"),
    ["/styles.css"] = ("styles.css", "text/css; charset=utf-8"),
    ["/app.js"] = ("app.js", "text/javascript; charset=utf-8"),
    ["/question.js"] = ("question.js", "text/javascript; charset=utf-8"),
    ["/resultado.html"] = ("resultado.html", "text/html; charset=utf-8"),
    ["/resultado.js"] = ("resultado.js", "text/javascript; charset=utf-8"),
    ["/final.html"] = ("final.html", "text/html; charset=utf-8"),
    ["/final.js"] = ("final.js", "text/javascript; charset=utf-8"),
    ["/questions.json"] = ("questions.json", "application/json; charset=utf-8"),
    ["/perguntas_teste_20.json"] = ("perguntas_teste_20.json", "application/json; charset=utf-8"),
    ["/perguntas_teste_20_parte2.json"] = ("perguntas_teste_20_parte2.json", "application/json; charset=utf-8"),
    ["/perguntas_50_parte3.json"] = ("perguntas_50_parte3.json", "application/json; charset=utf-8"),
    ["/perguntas_300_parte4.json"] = ("perguntas_300_parte4.json", "application/json; charset=utf-8")
};

foreach (var (route, file) in files)
{
    app.MapGet(route, () => Results.File(
        Path.Combine(app.Environment.ContentRootPath, file.FileName), file.ContentType));
}

app.Run();
