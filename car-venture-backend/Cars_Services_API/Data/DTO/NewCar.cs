using System.ComponentModel.DataAnnotations;

namespace Cars_Services_API.Data.DTO
{
    public class NewCar
    {
        public string? CarName { get; set; }
      
        public string? Brand { get; set; }

        public string? Model { get; set; }
      
        public int Year { get; set; }
       
        public float Price { get; set; }
       
        public float Mileage { get; set; }
       
        public string? FuelType { get; set; }
        
        public string? Transmission { get; set; }
        
        public float TotalDistanceDriven { get; set; }
        
        public string? Ownership { get; set; }
        
        public string? Location { get; set; }
       
        public float ExpectedPrice { get; set; }
        
        public float FinalPrice { get; set; }
        
        public DateTime CreatedAt { get; set; }
        
        public string? StockStatus { get; set; }
     
    }
}
