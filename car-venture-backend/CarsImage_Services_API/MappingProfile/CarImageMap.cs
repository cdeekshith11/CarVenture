using AutoMapper;
using CarsImage_Services_API.Models;
using CarsImage_Services_API.Models.DTO;
namespace CarsImage_Services_API.MappingProfile
{
    public class CarImageMap:Profile
    {
        public CarImageMap() { 
        CreateMap<NewCarImage,CarsImage>().ReverseMap();
            CreateMap<UpdateCarImage,CarsImage>().ReverseMap();
        }

    }
}
