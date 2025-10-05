using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace Testdrive_Services_API.Model 
{
    public class Testdrive
    {
        [Key]
        public int TestDriveId { get; set; }
        [Required]
        public int CarId { get; set; }
        [Required]
        public int CustomerUserId { get; set; }
        [Required]
        public DateTime TestDriveDate { get; set; }

        // select a particular date 
        [Required]
        public string? TimeSlot { get; set; }
        // only 3 options like morning / evening / afternoon 
        [Required]
        public string? Status { get; set; }
    }
}
