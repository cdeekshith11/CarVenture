using AutoMapper;
using Cars_Services_API.Data;
using Cars_Services_API.Data.DTO;
using Cars_Services_API.MappingProfile;
using Cars_Services_API.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

namespace Cars_Services_API.Repository
{
    public class CarRepository : ICarRepository

    {
        private readonly CarDbContext _carDbContext;
        private readonly IMapper _mapper;
        public CarRepository(IMapper mapper,CarDbContext carDbContext) { 
        
            _carDbContext = carDbContext;
            _mapper = mapper;
        }

        public async Task<(int, Cars)> CreateCar(NewCar cars)
        {
            try
            {
                Cars newCar = new Cars();
                _mapper.Map(cars, newCar);
                await _carDbContext.cars.AddAsync(newCar);
                await _carDbContext.SaveChangesAsync();
                return (1, newCar); // ✅ Return full object with populated CarId
            }
            catch (Exception ex)
            {
                Console.WriteLine("❌ EXCEPTION: " + ex.Message);
                if (ex.InnerException != null)
                    Console.WriteLine("❗ INNER: " + ex.InnerException.Message);
                return (0, null);
            }
        }


        public async Task<bool>DeleteCarById(int id)
        {
            var car= await _carDbContext.cars.FindAsync(id);
            try
            {
                if (car == null)
                {
                    return false;
                }
                else
                {
                    _carDbContext.cars.Remove(car);
                    await _carDbContext.SaveChangesAsync();

                    return (true);
                }
            }
            catch (Exception ex)
            {
                return(false);
            }

        }

        public async Task<IEnumerable<Cars>> GetAllCarsAsync()
        {

            try
            {
                var data=await _carDbContext.cars.ToListAsync();
                if (data == null)
                {
                    return Enumerable.Empty<Cars>();
                }
                else
                {
                    return data;
                }

            }
            catch (Exception ex)
            {
                return Enumerable.Empty<Cars>();
            }

        }

        public async Task<(int, Cars)> GetCarById(int id)
        {
            try
            {
                var data = await _carDbContext.cars.FirstOrDefaultAsync(e => e.CarId == id);
                if (data == null)
                {
                    return (0, null);
                }
                else
                {
                    return (1, data);
                }

            }
            catch (Exception e)
            {
                return (-1, null);
            }
        }

        public async Task<(int, string)> UpdateCarAsync(int id, NewCar newCar)
        {
           var Existingcar=await _carDbContext.cars.FirstOrDefaultAsync(c => c.CarId == id);
            if (Existingcar == null)
            {
                return (0, "The CarId is not available Please Recheck it!!");
            }
            else
            {
                _carDbContext.Entry(Existingcar).State = EntityState.Modified;
                _mapper.Map(newCar,Existingcar);
                try
                {
                    await _carDbContext.SaveChangesAsync();
                    return (1, "Car Details Updated Successfully!!");

                }
                catch (Exception ex)
                {
                    return (-1, $"Error While Updating the Details {ex.Message}");
                }
            }
        }

        public async Task<IEnumerable<string>> GetAllModels()
        {
            try
            {
                var models = await _carDbContext.cars
                    .Where(c => c.StockStatus.ToLower() == "available") // Filter only available cars
                    .Select(c => c.Model)
                    .Distinct()
                    .ToListAsync();

                return models; // No need to explicitly check for null, ToListAsync() returns an empty list if no matches
            }
            catch (Exception ex)
            {
                // Optionally log the error
                return null;
            }
        }


        public async Task updateStatus(int id, updateStatusDTO updateStatusDTO)
        {
            var car = await _carDbContext.cars.FirstOrDefaultAsync(c => c.CarId == id);
            if (car != null)
            {
                car.StockStatus = updateStatusDTO.StockStatus;
                await _carDbContext.SaveChangesAsync();
            }
           
        }

        public async Task<bool> UpdateFinalPrice(int id, updatePriceDTO updatePriceDTO)
        {
            var car = await _carDbContext.cars.FirstOrDefaultAsync(c => c.CarId == id);
            if (car == null)
                return false;

            car.FinalPrice = updatePriceDTO.FinalPrice;
            await _carDbContext.SaveChangesAsync();
            return true;
        }

       
    }
}
