using Account_Services_API.Models.DTO;

namespace Account_Services_API.Repository
{
    public interface IAccountRepository
    {
        Task<(int, string)> RegisterAsync(NewUserDTO user, string role);

        Task<LoginResponseDTO> LoginAsync(LoginDTO login);

    }
}
