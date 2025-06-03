using System.Globalization;
using System.Text;
using Azure.Storage.Blobs;
using DataLayer.Data.Contexts;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Localization;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using Nest;
using Scalar.AspNetCore;
using TechCommerce.Hubs;
using TechCommerce.Services.Implementations;
using TechCommerce.Services.Interfaces;

namespace TechCommerce;

public class Startup
{
    private readonly IConfiguration _configuration;

    public Startup(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public void ConfigureServices(IServiceCollection services)
    {
        services.AddCors(ops => ops.AddPolicy("DefaultPolicy", builder =>
        {
            builder.WithOrigins("http://localhost:5173", "http://localhost:5002", "http://localhost:3000")
                .AllowAnyHeader()
                .AllowAnyMethod()
                .AllowCredentials();
        }));
        
    
     
// 2. Задаём поддерживаемые культуры
        var supportedCultures = new List<CultureInfo>
        {
            new CultureInfo("ru"),
            new CultureInfo("az"),
            new CultureInfo("en")
        };

        services.Configure<RequestLocalizationOptions>(options =>
        {
            options.DefaultRequestCulture = new RequestCulture("en");
            options.SupportedCultures = supportedCultures;
            options.SupportedUICultures = supportedCultures;

            // Указываем, что за основу берём Accept-Language
            options.RequestCultureProviders = new List<IRequestCultureProvider>
            {
                new AcceptLanguageHeaderRequestCultureProvider()
            };
            
        });
        services.AddControllers();
        services.AddSignalR();
        
        services.AddAuthentication(options =>
            {
                options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
            })
            .AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = _configuration["JWT:Issuer"],
                    ValidAudience = _configuration["JWT:Audience"],
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["JWT:Key"]))
                };
                
                options.Events = new JwtBearerEvents
                {
                    OnMessageReceived = context =>
                    {
                        var accessToken = context.Request.Cookies["accessToken"];
                        if (!string.IsNullOrEmpty(accessToken))
                        {
                            context.Token = accessToken;
                        }
                        return Task.CompletedTask;
                    }
                };
            });

        services.AddAuthorization(options =>
        {
            options.AddPolicy("AdminPolicy", policy => policy.RequireRole("AppAdmin"));
            options.AddPolicy("UserPolicy", policy => policy.RequireRole("AppUser", "AppAdmin"));
        });

        services.AddScoped<ICategoryService, CategoryService>();
        services.AddScoped<IProductService, ProductService>();
        
        services.AddScoped<IProductsElasticService, ProductsElasticService>();
        
        services.AddSingleton<IElasticClient>( provider => 
        {
            var settings = new ConnectionSettings(new Uri("http://localhost:9200"))
                .DefaultIndex("products");
    
            return new ElasticClient(settings);
        });


        services.AddOpenApi();
        services.AddEndpointsApiExplorer();

        services.AddDbContext<TechContext>(ops => ops.UseSqlServer(
            _configuration.GetConnectionString("Azure")));
    }


    public void Configure(WebApplication app)
    {
        app.UseCors("DefaultPolicy");
        app.MapOpenApi();
        app.UseAuthentication();
        app.UseAuthorization();
        
        app.MapControllers();
        app.MapHub<NotificationHub>("/hubs/notification");
        app.MapHub<CategoriesHub>("/hubs/categories");
        app.MapScalarApiReference();

        var locOptions = app.Services
            .GetRequiredService<IOptions<RequestLocalizationOptions>>()
            .Value;
        app.UseRequestLocalization(locOptions);

        // app.UseHttpsRedirection();
    }
}