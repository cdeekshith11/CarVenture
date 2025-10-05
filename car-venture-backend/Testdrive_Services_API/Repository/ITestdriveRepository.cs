using Testdrive_Services_API.DTO;
using Testdrive_Services_API.Model;
using Testdrive_Services_API.Model.DTO;

namespace Testdrive_Services_API.Repository
{
    public interface ITestdriveRepository
    {
        Task<IEnumerable<Testdrive>> GetAllAsync();
        Task<Testdrive> GetByIdAsync(int id);
        Task<(int, string)> CreateTestdrive(TestdriveDTO newTestdrive);
        Task<(int, string)> UpdateAsync(int TestdriveID,UpdateTestdriveDTO testdrive);
        Task<bool> DeleteAsync(int id);
        Task<List<string>> GetBookedSlotsAsync(int carId, DateTime date);
        Task<IEnumerable<Testdrive>> GetByUserIdAsync(int customerUserId);
        Task<bool> UpdateStatusAsync(int testDriveId, string status);

    }
}
