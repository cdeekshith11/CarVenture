using Account_Services_API.Models;
using Account_Services_API.Models.DTO;
using AutoMapper;

namespace Account_Services_API.MappingProfile
{
    public class UserProfile : Profile
    {
        public UserProfile() {

            CreateMap<LoginDTO, User>().ReverseMap();
            CreateMap<NewUserDTO, User>().ReverseMap();
            CreateMap<UpdateUserDTO, User>().ReverseMap();


        }
    }
}
