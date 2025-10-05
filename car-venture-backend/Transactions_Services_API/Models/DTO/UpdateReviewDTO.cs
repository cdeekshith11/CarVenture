using System.ComponentModel.DataAnnotations;

namespace Transactions_Services_API.Models.DTO
{
    public class UpdateReviewDTO
    {
       
        public string Review { get; set; }

        public int? Rating { get; set; }
    }
}
