using CarsImage_Services_API.Models.DTO;
using CarsImage_Services_API.Repository;
using Microsoft.AspNetCore.Mvc;

namespace CarsImage_Services_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CarImageController : Controller
    {
        private readonly ICarImageRepository _carImageRepository;
        public CarImageController(ICarImageRepository carImageRepository)
        {
            _carImageRepository = carImageRepository;
        }

       [HttpPost("add")]
       
        public async Task<IActionResult> CreateImage(NewCarImage carImage)
        {
            try
            {
                if (carImage == null)
                {
                    return BadRequest("No data to add");
                }
                else if (carImage.ImageUrl == null)
                {
                    return BadRequest("Url is not found");
                }
                else
                {
                    var res = await _carImageRepository.CreateImage(carImage);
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
                {
                    return BadRequest(ex.Message);
                }
            }

        }

        [HttpGet("GetImageByID")]

        public async Task<IActionResult> GetCarImageByID(int id)
        {
            var data =await _carImageRepository.GetImageById(id);
            try
            {
                if (data == null)
                {
                    return BadRequest("Invalid ID");
                }
                else
                {
                    return Ok(data);
                }
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost]
        public async Task<IActionResult> UpdateImage(int id,UpdateCarImage updateCarImage)
        {
            try
            {
                if (updateCarImage == null)
                {
                    return BadRequest("Invalid data");
                }
                else
                {
                    var (id1, status) = await _carImageRepository.UpdateImage(id, updateCarImage);
                    if (id1 == 1)
                    {
                        return Ok(status);
                    }
                    else
                    {
                        return BadRequest(status);
                    }
                }
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete]
        public async Task<IActionResult> DeleteCarImage(int id)
        {
            try
            {
                var data = await _carImageRepository.DeleteImage(id);
                if (data)
                {
                    return Ok("Successfully deleted");
                }
                else
                {
                    return BadRequest("Error while deleting the Image");
                }
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("car/{carId}/images")]
        public async Task<IActionResult> GetImagesByCarId(int carId)
        {
            try
            {
                var imageUrls = await _carImageRepository.GetImageByCarID(carId);

                if (imageUrls == null || !imageUrls.Any())
                {
                    return NotFound("No images found for the specified Car ID.");
                }

                return Ok(imageUrls);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
        [HttpGet("car/{carId}/front")]
        public async Task<IActionResult> GetFrontImage(int carId)
        {
            try
            {
                var imageDto = await _carImageRepository.GetFrontImageUrlByCarIdAsync(carId);

                if (imageDto == null)
                {
                    return NotFound(new { Message = "Front image not found for this car." });
                }

                return Ok(imageDto);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }


    }
}
