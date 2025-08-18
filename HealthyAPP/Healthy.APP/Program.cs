using HealthyAPP.ApplicationLayer.Contract;
using HealthyAPP.ApplicationLayer.Services;
using HealthyAPP.InfrastructureLayer.Context;
using HealthyAPP.InfrastructureLayer.Interfaces;
using HealthyAPP.InfrastructureLayer.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();                
builder.Services.AddRazorPages();                
builder.Services.AddDbContext<HealthyAPPContext>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("HealthyAPP"));
});


builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IRoutineService, RoutineService>();
builder.Services.AddScoped<IMealPlanService, MealPlanService>();
builder.Services.AddScoped<IHealthLogService, HealthLogService>();

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// ====== Configuración CORS para Blazor o cualquier frontend ======
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowEveryBodyFrontend",
        policy =>
        {
            policy.WithOrigins("https://localhost:7014") 
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

var app = builder.Build();

// ====== Middleware ======
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// Activar CORS
app.UseCors("AllowEveryBodyFrontend");

app.UseStaticFiles();      
app.UseRouting();

app.UseAuthorization();


app.MapControllers();
app.MapRazorPages();


app.MapFallbackToFile("index.html");

app.Run();