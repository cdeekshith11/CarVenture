using Cars_Services_API.Models;
using Microsoft.EntityFrameworkCore;
namespace Cars_Services_API.Data
{
    public class CarDbContext:DbContext
    {
        public CarDbContext(DbContextOptions<CarDbContext> options) : base(options) { }

        public DbSet<Cars> cars { get; set; }
    }
}
