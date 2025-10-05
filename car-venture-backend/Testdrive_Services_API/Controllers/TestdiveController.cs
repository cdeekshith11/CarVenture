using Microsoft.AspNetCore.Mvc;
using Testdrive_Services_API.Model;
using Testdrive_Services_API.Repository;
using Testdrive_Services_API.DTO;
using Microsoft.Extensions.Caching.Memory;
using Testdrive_Services_API.Model.DTO;

namespace Testdrive_Services_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TestdriveController : ControllerBase
    {
        private readonly ITestdriveRepository _repository;
        private readonly IMemoryCache _memoryCache;

        public TestdriveController(ITestdriveRepository repository, IMemoryCache memoryCache)
        {
            _repository = repository;
            _memoryCache = memoryCache;
        }

        [HttpGet("getall")]
        public async Task<ActionResult<IEnumerable<Testdrive>>> GetTestdrives()
        {
            IEnumerable<Testdrive> testdrives;

            if (_memoryCache.TryGetValue("AllTestdrives", out testdrives))
            {
                return Ok(testdrives); // Return from cache
            }

            try
            {
                testdrives = await _repository.GetAllAsync();
                _memoryCache.Set("AllTestdrives", testdrives, TimeSpan.FromMilliseconds(10)); // Cache for 10 mins
                return Ok(testdrives);
            }
            catch (Exception ex)
            {
                return BadRequest($"Error fetching testdrives: {ex.Message}");
            }
        }

        [HttpGet]

        [HttpGet("{id}")]
        public async Task<ActionResult<Testdrive>> GetTestdrive(int id)
        {
            var testdrive = await _repository.GetByIdAsync(id);
            if (testdrive == null)
                return NotFound();

            return Ok(testdrive);
        }

        [HttpPost]
        public async Task<ActionResult<Testdrive>> CreateTestdrive(TestdriveDTO TestdriveDTO)
        {


            try
            {
                if (TestdriveDTO == null)
                {
                    return BadRequest("Invalid - Testdrive data missing");
                }
                else
                {


                    var res = await _repository.CreateTestdrive(TestdriveDTO);
                    if (res.Item1 == 1)
                    {
                        return Ok(res.Item2);
                    }
                    else
                    {
                        return BadRequest(res.Item2);
                    }
                }
            }
            catch (Exception ex)
            {
                return Ok($"Error creating expense: {ex.Message}");
            }
        }

        [HttpPut("UpdateTestdrie")]
        public async Task<ActionResult> UpdateTestdrive(int testdriveId, UpdateTestdriveDTO updateDto)
        {
            try
            {
                var result = await _repository.UpdateAsync(testdriveId, updateDto);
                if (result.Item1 == 200)
                    return Ok(result.Item2);
                else
                    return NotFound(result.Item2);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error updating transaction: {ex.Message}");
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTestdrive(int id)
        {
            try
            {
                var testdrive = await _repository.GetByIdAsync(id);
                if (testdrive == null)
                    return NotFound();

                await _repository.DeleteAsync(id);
                return Ok("Successfully Deleted");
            }
            catch (Exception ex)
            {
                // Log the exception
                return StatusCode(500, "An error occurred while deleting the test drive");
            }
        }


        [HttpGet("bookedslots")]
        public async Task<IActionResult> GetBookedSlots(int carId, DateTime date)
        {
            var bookedSlots = await _repository.GetBookedSlotsAsync(carId, date);
            return Ok(bookedSlots);
        }

        [HttpGet("userId")]
        public async Task<IActionResult> GetByUserId(int userId)
        {
            var testdrives = await _repository.GetByUserIdAsync(userId);
            return Ok(testdrives);
        }

        [HttpPatch("{id}/status")]
        public async Task<IActionResult> UpdateStatus(int id, updateStatusDTO dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Status))
                return BadRequest("Status is required");

            var result = await _repository.UpdateStatusAsync(id, dto.Status);
            if (!result)
                return NotFound($"Test drive with ID {id} not found");

            return NoContent();
        }

    }
}
