using Account_Services_API.Models;
using Account_Services_API.Models.DTO;

namespace Account_Services_API.Repository
{
    public interface IUserRepository
    {
            Task<User?> GetUserByIdAsync(int id);
            Task<IEnumerable<User>> GetAllUsersAsync();
            Task<bool> UpdateUserAddressAsync(int id, UpdateUserDTO updateDTO);
    }
}
