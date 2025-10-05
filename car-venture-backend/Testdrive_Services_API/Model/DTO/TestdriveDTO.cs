namespace Testdrive_Services_API.DTO
{
    public class TestdriveDTO
    {
        public int CarId { get; set; }
        public int CustomerUserId { get; set; }
        public DateTime TestDriveDate { get; set; }
        public string? TimeSlot { get; set; }
        public string? Status { get; set; }
    }
}