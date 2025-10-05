using AutoMapper;
using Cars_Services_API.Models;
using Cars_Services_API.Data.DTO;
namespace Cars_Services_API.MappingProfile
{
    public class CarProfile:Profile
    {
        public CarProfile() {
            CreateMap<NewCar, Cars>().ReverseMap();
        }
    }
}
