using System.ComponentModel.DataAnnotations;

namespace CarsImage_Services_API.Models.DTO
{
    public class NewCarImage
    {
        public string ImageName { get; set; }
        [Required]
        public string ImageUrl { get; set; }
        [Required]
        public int CarId { get; set; }
    }
}
