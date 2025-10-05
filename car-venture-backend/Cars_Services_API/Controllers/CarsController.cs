using AutoMapper;
using Cars_Services_API.Data.DTO;
using Cars_Services_API.Models;
using Cars_Services_API.Repository;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.Extensions.Caching.Memory;
using System.Diagnostics.Eventing.Reader;

namespace Cars_Services_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]

    public class CarsController : Controller
    {
        private readonly ICarRepository _carRepository;
        private readonly IMemoryCache _memoryCache;
        public CarsController(ICarRepository carRepository,IMemoryCache memoryCache)
        {
            _carRepository = carRepository;
            _memoryCache = memoryCache;
        }
        [HttpPost("add")]
        public async Task<ActionResult> AddCar(NewCar newCar)
        {
            try
            {
                if (newCar == null || string.IsNullOrEmpty(newCar.CarName))
                    return BadRequest("Invalid car data.");

                var (status, createdCar) = await _carRepository.CreateCar(newCar);

                if (status == 1)
                    return Ok(createdCar); // ✅ Sends full Car object including CarId

                return BadRequest("Car creation failed.");
            }
            catch (Exception ex)
            {
                return BadRequest($"Error creating Car: {ex.Message} | Inner: {ex.InnerException?.Message}");
            }
        }



        [HttpGet("getById:/{id}")]

        public async Task<IActionResult> GetCars(int id)
        {
            try
            {
                var (status, data) = await _carRepository.GetCarById(id);
                if (status == 0)
                {
                    return NotFound($"car with {id} is not found");
                }
                else if (status == -1)
                {
                    return BadRequest("Something Wrong");
                }
                else
                {
                    return Ok(data);
                }
            }

            catch (Exception ex)
            {
                return BadRequest($"Error fetching the response {ex.Message}");
            }

        }

        [HttpGet]

        public async Task<IActionResult> GetAllCars()
        {
            IEnumerable<Cars> cars = null;
            if (_memoryCache.TryGetValue("AddCars", out cars))
            {
                return Ok(cars);

            }
            else
            {
                try
                {
                   cars=await _carRepository.GetAllCarsAsync();
                    _memoryCache.Set("Addcars",cars,TimeSpan.FromMicroseconds(10));
                    return Ok(cars);

                }
                catch (Exception ex)
                {
                    return BadRequest($"Error while fetching the data {ex.Message}");

                }
            }
        }

        [HttpPut("UpdateCar/{id}")]

        public async Task<IActionResult> UpdateCar(int id ,NewCar newCar)
        {
            try
            {
                if(newCar== null || id<0)
                {
                    return BadRequest("Invalid data ");

                }
                else
                {
                    var (status,message) = await _carRepository.UpdateCarAsync(id,newCar);
                    if (status == 1)
                    {
                        return Ok(message);
                    }
                    else
                    {
                        return BadRequest($"Could not update car {id}");
                    }

                }

            }
            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpDelete("DeleteCar:/{id}")]

        public async Task<IActionResult> DeleteCar(int id)
        {
            var status=await _carRepository.DeleteCarById(id);
            try
            {
                if (status)
                {
                    return Ok($"Car with id {id} deleted successfully");
                }
                else
                {
                    return BadRequest($"Error while deleting the car with Carid={id}");
                }
            }
            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("GetAllModels")]
        public async Task<IActionResult> GetallModels()
        {
            try
            {
                var data = await _carRepository.GetAllModels();
                if (data!= null)
                {
                    return Ok(data);
                }
                return NotFound(data);
            }
            catch (Exception ex)
            {
                return BadRequest($"Error While feteching {ex.Message}");
            }
        }


        [HttpPut("update-status/{id}")]
        public async Task<IActionResult> UpdateCarStatus(int id, [FromBody] updateStatusDTO updateStatusDTO)
        {
            try
            {
                if (updateStatusDTO == null || string.IsNullOrEmpty(updateStatusDTO.StockStatus))
                {
                    return BadRequest("Invalid status data.");
                }

               
                var (exists, car) = await _carRepository.GetCarById(id);
                if (exists == 0)
                {
                    return NotFound($"Car with ID {id} not found.");
                }

                await _carRepository.updateStatus(id, updateStatusDTO);
                return Ok($"Car status updated to '{updateStatusDTO.StockStatus}'");
            }
            catch (Exception ex)
            {
                return BadRequest($"Failed to update car status: {ex.Message}");
            }
        }

        [HttpPut("update-price/{id}")]
        public async Task<IActionResult> UpdateFinalPrice(int id, [FromBody] updatePriceDTO updatePriceDTO)
        {
            try
            {
                if (updatePriceDTO == null || updatePriceDTO.FinalPrice <= 0)
                {
                    return BadRequest("Invalid price data.");
                }

                var (exists, _) = await _carRepository.GetCarById(id);
                if (exists == 0)
                {
                    return NotFound($"Car with ID {id} not found.");
                }

                var updated = await _carRepository.UpdateFinalPrice(id, updatePriceDTO);
                if (updated)
                    return Ok($"Final price updated to {updatePriceDTO.FinalPrice}");

                return BadRequest("Failed to update the final price.");
            }
            catch (Exception ex)
            {
                return BadRequest($"Failed to update final price: {ex.Message}");
            }
        }

    }
}

