using HealthyAPP.ApplicationLayer.Contract;
using HealthyAPP.ApplicationLayer.Services;
using HealthyAPP.InfrastructureLayer.Context;
using HealthyAPP.InfrastructureLayer.Interfaces;
using HealthyAPP.InfrastructureLayer.Repositories;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
builder.Services.AddDbContext<HealthyAPPContext>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("HealthyAPP"));
});


builder.Services.AddTransient<IUnitOfWork,UnitOfWork>();
builder.Services.AddTransient<IUserService, UserService>();
builder.Services.AddTransient<IRoutineService, RoutineService>();
builder.Services.AddTransient<IMealPlanService, MealPlanService>();
builder.Services.AddTransient<IHealthLogService, HealthLogService>();

// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();




var allowedOrigins = new string[]
{
    "http://localhost:5072", //URL del frontend en el desarrollo
    "https://localhost:7014" // URL del frontend en el desarrollo sin HTTPS
};

//Configurar CORS para permitir acceso desde el frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowLocalhost", policy =>
    {
        policy.WithOrigins(allowedOrigins)
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

//builder.Services.AddCors(options =>
//{
//    options.AddPolicy("AllowEverybody", policy =>
//    {
//        policy.AllowAnyOrigin()
//              .AllowAnyMethod()
//              .AllowAnyHeader();
//    });
//});


// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}


app.UseHttpsRedirection();

// Habilitar CORS
app.UseCors("AllowLocalhost");

app.UseAuthorization();

app.MapControllers();

app.Run();
