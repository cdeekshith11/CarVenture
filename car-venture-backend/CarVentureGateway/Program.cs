using Ocelot.DependencyInjection;
using Ocelot.Middleware;


namespace CarVentureGateway
{
    public class Program
    {
        public static async Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);
            builder.Configuration.SetBasePath(builder.Environment.ContentRootPath)
                    .AddJsonFile("CarVentureGateway.json", false, reloadOnChange: true);

            builder.Services.AddOcelot();
            builder.Services.AddControllers();



            // Adding CORS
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

            app.UseHttpsRedirection();
            app.UseRouting();
            app.UseCors("AllowAll");
            app.UseAuthentication();
            app.UseAuthorization();
            app.MapControllers();
            await app.UseOcelot();



            

            app.Run();
        }

    }
}
