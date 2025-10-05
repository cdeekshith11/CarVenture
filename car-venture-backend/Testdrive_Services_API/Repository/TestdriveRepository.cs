using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Testdrive_Services_API.Data;
using Testdrive_Services_API.DTO;
using Testdrive_Services_API.Model;
using Testdrive_Services_API.Model.DTO;

namespace Testdrive_Services_API.Repository
{
    public class TestdriveRepository : ITestdriveRepository
    {
        private readonly TestdriveDbContext _context;
        private readonly IMapper _mapper;

        public TestdriveRepository(TestdriveDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<IEnumerable<Testdrive>> GetAllAsync()
        {
            return await _context.Testdrives.ToListAsync();
        }

        public async Task<Testdrive> GetByIdAsync(int id)
        {
            return await _context.Testdrives.FindAsync(id);
        }

        public async Task<(int, string)> CreateTestdrive(TestdriveDTO newTestdrive)
        {
            try
            {
                Testdrive testdrive = new Testdrive();
                _mapper.Map(newTestdrive, testdrive);

                await _context.Testdrives.AddAsync(testdrive);
                await _context.SaveChangesAsync();
                return (1, "Testdrive created successfully");

            }
            catch (Exception ex)
            {
                return (0, $"Error creating Testdrive: {ex.Message}");
            }
        }

        public async Task<(int, string)> UpdateAsync(int TestdriveID, UpdateTestdriveDTO testdriveDTO)
        {
            // Fetch the existing Testdrive entity from the database  
            var existingTestdrive = await _context.Testdrives.FindAsync(TestdriveID);
            if (existingTestdrive == null)
            {
                return (404, "Testdrive not found.");
            }

            // Map properties from UpdateTestdriveDTO to the existing Testdrive entity  
            existingTestdrive.TestDriveDate = testdriveDTO.TestDriveDate;
            existingTestdrive.TimeSlot = testdriveDTO.TimeSlot;
            existingTestdrive.Status = testdriveDTO.Status;

            // Save changes to the database  
            await _context.SaveChangesAsync();

            return (200, "Testdrive updated successfully.");
        }

        public async Task<bool> DeleteAsync(int id)
        {
            try
            {
                var testdrive = await _context.Testdrives.FindAsync(id);
                if (testdrive == null)
                    return false;

                _context.Testdrives.Remove(testdrive);
                await _context.SaveChangesAsync();
                return true;
            }
            catch
            {
                // Log the exception if needed
                return false;
            }
        }



        public async Task<List<string>> GetBookedSlotsAsync(int carId, DateTime date)
        {
            return await _context.Testdrives
                .Where(td => td.CarId == carId && td.TestDriveDate.Date == date.Date)
                .Select(td => td.TimeSlot)
                .ToListAsync();
        }

        public async Task<IEnumerable<Testdrive>> GetByUserIdAsync(int customerUserId)
        {
            return await _context.Testdrives
                                 .Where(td => td.CustomerUserId == customerUserId)
                                 .ToListAsync();
        }

        public async Task<bool> UpdateStatusAsync(int testDriveId, string status)
        {
            var testDrive = await _context.Testdrives.FindAsync(testDriveId);
            if (testDrive == null)
                return false;

            testDrive.Status = status;
            _context.Testdrives.Update(testDrive);
            await _context.SaveChangesAsync();

            return true;
        }

    }
}
