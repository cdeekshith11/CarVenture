using System.ComponentModel.DataAnnotations;

namespace Cars_Services_API.Models
{
    public class Cars
    {
        [Key] 
        public int CarId { get; set; }
        [Required]
        public string? CarName { get; set; }
        [Required]
        public string? Brand { get; set; }
        [Required]
        public string? Model { get; set; }
        [Required]
        public int Year {  get; set; }
        [Required]
        public float Price { get; set; }
        [Required]
        public float Mileage { get; set; }
        [Required]
        public string? FuelType { get; set; }
        [Required]
        public string? Transmission { get; set; }
        [Required]
        public float TotalDistanceDriven { get; set; }
        [Required]
        public string? Ownership { get; set; }
        [Required]
        public string? Location { get; set; }
        
        public float ExpectedPrice { get; set; }
        [Required]
        public float FinalPrice { get; set; }
        [Required]
        public DateTime CreatedAt { get; set; }
        [Required]
        public string? StockStatus { get; set; }
    }
}
