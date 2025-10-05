using AutoMapper;
using Transaction_Services_API.Models;
using Transactions_Services_API.Models.DTO;

namespace Transactions_Services_API.MappingProfile
{
    public class TransactionProfile : Profile
    {
        public TransactionProfile() {
            
            CreateMap<UpdateTransactionDTO, Transactions>().ReverseMap();
            CreateMap<NewTransactionDTO, Transactions>().ReverseMap();
            CreateMap<UpdateReviewDTO, Transactions>().ReverseMap();

        }


    }
}
