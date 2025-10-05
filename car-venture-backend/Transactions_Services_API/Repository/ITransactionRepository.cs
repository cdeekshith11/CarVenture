using Transaction_Services_API.Models;
using Transactions_Services_API.Models.DTO;

namespace Transactions_Services_API.Repository
{
    public interface ITransactionRepository
    {
        Task<(int, string)> CreateTransaction(NewTransactionDTO newTransaction);

        Task<(int, string)> UpdateTransaction(int transactionId, UpdateTransactionDTO updateDto);

        Task<IEnumerable<Transactions>> GetAllTransaction();
        Task<(int, List<Transactions>)> GetTransactionsByUserId(int userId);

        Task<(int, Transactions)> GetTransactionByTransactionType(string transactionType);

        Task<(int, string)> UpdateReviewAndRating(int transactionId, UpdateReviewDTO updateReviewDTO);

        Task<(int, Transactions)> GetSellTransactionByCarId(int carId);

        Task<List<Transactions>> GetTransactionsByCarId(int carId);
    }
}
