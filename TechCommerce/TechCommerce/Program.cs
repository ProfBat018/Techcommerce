using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;
using TechCommerce;


var builder = WebApplication.CreateBuilder(args);

builder.WebHost.ConfigureKestrel(opts =>
{
    if(builder.Environment.IsDevelopment())
        opts.ListenAnyIP(5002);
    else
        opts.ListenAnyIP(80);
});

var startup = new Startup(builder.Configuration);

startup.ConfigureServices(builder.Services);

var app= builder.Build();

startup.Configure(app);

app.Run();