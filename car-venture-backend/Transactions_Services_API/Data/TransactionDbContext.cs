using Microsoft.EntityFrameworkCore;
using Transaction_Services_API.Models;

namespace Transaction_Services_API.Data
{
    public class TransactionDbContext :DbContext
    {
        public TransactionDbContext(DbContextOptions<TransactionDbContext> options) : base(options) { }

        public DbSet<Transactions> Transactions { get; set; }
    }
}
