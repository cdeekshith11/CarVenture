using System.ComponentModel.DataAnnotations;

namespace Transactions_Services_API.Models.DTO
{
    public class NewTransactionDTO
    {

        public int UserId { get; set; }

        public int CarId { get; set; }

        public DateTime TransactionTime { get; set; } = DateTime.UtcNow;

        public string TransactionType { get; set; }

        public string TransactionStatus { get; set; }

        public string Review { get; set; }

        public int? Rating { get; set; }
    }
}


