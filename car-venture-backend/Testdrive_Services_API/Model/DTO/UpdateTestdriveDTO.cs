namespace Testdrive_Services_API.Model.DTO
{
    public class UpdateTestdriveDTO
    {
        public DateTime TestDriveDate { get; set; }    // select a particular date 
        public string? TimeSlot { get; set; }   // only 3 options like morning / evening / afternoon 
        public string? Status { get; set; }
    }
}
