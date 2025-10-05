using System.ComponentModel.DataAnnotations;

namespace Account_Services_API.Models.DTO
{
    public class NewUserDTO
    {
        public string UserName { get; set; }

        public string Email { get; set; }


        public string Password { get; set; }


        public string PhoneNumber { get; set; }


        public string Address { get; set; } = "Not Provided";

        public DateTime DateRegisterd { get; set; } = DateTime.UtcNow;

    }
}
