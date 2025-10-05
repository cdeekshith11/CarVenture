using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CarsImage_Services_API.Models
{
    public class CarsImage
    {
        [Key]
        public  int ImageId {  get; set; }
        public string ImageName { get; set; }
        [Required]
        public string ImageUrl { get; set; }
        [Required]
        public int CarId { get; set; }
     }
}
