using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using Testdrive_Services_API.Model;

namespace Testdrive_Services_API.Data
{
    public class TestdriveDbContext : DbContext
    {
        public TestdriveDbContext(DbContextOptions<TestdriveDbContext> options) : base(options) { }

        public DbSet<Testdrive> Testdrives { get; set; }


    }
}
