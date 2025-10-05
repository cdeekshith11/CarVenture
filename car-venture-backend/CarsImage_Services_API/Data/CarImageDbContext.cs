using CarsImage_Services_API.Models;
using Microsoft.EntityFrameworkCore;
namespace CarsImage_Services_API.Data
{
    public class CarImageDbContext:DbContext
    {
        public CarImageDbContext(DbContextOptions<CarImageDbContext> options) : base(options) { }
        public DbSet<CarsImage> CarsImages { get; set; }
    }
}
