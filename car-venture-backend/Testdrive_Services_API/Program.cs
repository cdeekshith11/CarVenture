using JWTAuthentication;
using Microsoft.EntityFrameworkCore;
using Testdrive_Services_API.Data;
using Testdrive_Services_API.Repository;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Register DbContext
builder.Services.AddDbContext<TestdriveDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("BookingConnection")));

// Register Repository
builder.Services.AddScoped<ITestdriveRepository, TestdriveRepository>();

//adding automapper
builder.Services.AddAutoMapper(AppDomain.CurrentDomain.GetAssemblies());

// Register Memory Cache
builder.Services.AddMemoryCache();

//Adding JWT Authentication
builder.Services.AddJwtAuthentication();

//Adding CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});



var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors("AllowAll");

app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.Run();
