
using AutoMapper;
using Testdrive_Services_API.DTO;
using Testdrive_Services_API.Model;
using Testdrive_Services_API.Model.DTO;
namespace Testdrive_Services_API.MapperProfile
{
    public class TestdriveMapper:Profile
    {
        public TestdriveMapper() 
        {

            CreateMap<UpdateTestdriveDTO, Testdrive>().ReverseMap();
            CreateMap<TestdriveDTO, Testdrive>().ReverseMap();

        }
    }
}
