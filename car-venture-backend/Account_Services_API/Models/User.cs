using Account_Services_API.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Account_Services_API.Models
{

    [Table("tbl_User")]
    public class User
    {

        [Key]
        public int UserId { get; set; }

        [Required]
        [MaxLength(30)]
        public string UserName { get; set; }

        [Required]
        [MaxLength(30)]
        public string Email {  get; set; }

        [Required]
        [MaxLength (30)]
        public string Password { get; set; }

        [Required]
        [MaxLength(15)]
        public string PhoneNumber { get; set; }

        [MaxLength(50)]
        public string Address { get; set; }

        public DateTime DateRegisterd { get; set; }

    }

    
}

