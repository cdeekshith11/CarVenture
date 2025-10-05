using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Transaction_Services_API.Models
{
    [Table("tbl_Transactions")]
    public class Transactions
    {

        [Key]
        public int TransactionId { get; set; }

        [Required]
        public int UserId { get; set; }

        [Required]
        public int CarId { get; set; }

        [Required]
        public DateTime TransactionTime { get; set; }

        [Required]
        public string TransactionType { get; set; }

        [Required]
        public string TransactionStatus { get; set; }

        [MaxLength(1000)]
        public string Review { get; set; }

        [Range(1, 5)]
        public int? Rating { get; set; }


    }
}



