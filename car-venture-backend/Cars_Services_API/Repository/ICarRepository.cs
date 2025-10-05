using Cars_Services_API.Data.DTO;
using Cars_Services_API.Models;

namespace Cars_Services_API.Repository
{
    public interface ICarRepository
    {
        public Task<IEnumerable<Cars>> GetAllCarsAsync();
        public Task<(int,Cars)> GetCarById(int id);

        public Task<(int, Cars)> CreateCar(NewCar cars);

        public Task<(int,string)> UpdateCarAsync(int id,NewCar newCar);

        public Task<bool>DeleteCarById(int id);

        public Task<IEnumerable<string>> GetAllModels();

        public Task updateStatus(int id,updateStatusDTO updateStatusDTO);

        public Task<bool> UpdateFinalPrice(int id, updatePriceDTO updatePriceDTO);


    }
}
