using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Transaction_Services_API.Data;
using Transaction_Services_API.Models;
using Transactions_Services_API.Models.DTO;

namespace Transactions_Services_API.Repository
{
    public class TransactionRepository : ITransactionRepository
    {

        private readonly TransactionDbContext _transactionDbContext;
        private readonly IMapper _mapper;


        public TransactionRepository(TransactionDbContext transactionDbcontext, IMapper mapper)
        {
            _transactionDbContext = transactionDbcontext;
            _mapper = mapper;
        }


        public async Task<(int, string)> CreateTransaction(NewTransactionDTO transaction)
        {
            try
            {
                Transactions newTransactions = new Transactions();
                _mapper.Map(transaction, newTransactions);

                await _transactionDbContext.Transactions.AddAsync(newTransactions);
                await _transactionDbContext.SaveChangesAsync();
                return (1, "Transaction created successfully");

            }
            catch(Exception ex) {
                return (0, $"Error creating Transaction: {ex.Message}");
            }

            
        }

        public async Task<(int, Transactions)> GetTransactionByTransactionType(string transactionType)
        {
            try
            {
                var transaction = await _transactionDbContext.Transactions
                    .FirstOrDefaultAsync(t => t.TransactionType == transactionType);

                if (transaction == null)
                    return (0, null);

                return (1, transaction);
            }
            catch (Exception)
            {
                return (0, null);
            }
        }

        public async Task<(int, List<Transactions>)> GetTransactionsByUserId(int userId)
        {
            try
            {
                var transactions = await _transactionDbContext.Transactions
                    .Where(t => t.UserId == userId)
                    .ToListAsync();

                if (transactions == null || transactions.Count == 0)
                    return (0, null);

                return (1, transactions);
            }
            catch (Exception)
            {
                return (0, null);
            }
        }


        public async Task<(int, string)> UpdateTransaction(int transactionId, UpdateTransactionDTO updateDto)
        {
            try
            {
                var existingTransaction = await _transactionDbContext.Transactions
                    .FirstOrDefaultAsync(t => t.TransactionId == transactionId);

                if (existingTransaction == null)
                    return (0, "Transaction not found");

                _mapper.Map(updateDto, existingTransaction); 
                _transactionDbContext.Transactions.Update(existingTransaction);
                await _transactionDbContext.SaveChangesAsync();

                return (1, "Transaction updated successfully");
            }
            catch (Exception ex)
            {
                return (0, $"Error updating Transaction: {ex.Message}");
            }
        }

        public async Task<IEnumerable<Transactions>> GetAllTransaction()
        {
            return await _transactionDbContext.Transactions.ToListAsync();
        }

        public async Task<(int, string)> UpdateReviewAndRating(int transactionId, UpdateReviewDTO updateReviewDTO)
        {
            try
            {
                var existingTransaction = await _transactionDbContext.Transactions
                    .FirstOrDefaultAsync(t => t.TransactionId == transactionId);

                if (existingTransaction == null)
                    return (0, "Transaction not found");

                _mapper.Map(updateReviewDTO, existingTransaction);
                _transactionDbContext.Transactions.Update(existingTransaction);
                await _transactionDbContext.SaveChangesAsync();

                return (1, "Review and rating updated successfully");
            }
            catch (Exception ex)
            {
                return (0, $"Error updating review and rating: {ex.Message}");
            }
        }

        public async Task<(int, Transactions)> GetSellTransactionByCarId(int carId)
        {
            try
            {
                var transaction = await _transactionDbContext.Transactions
                    .FirstOrDefaultAsync(t => t.CarId == carId && t.TransactionType == "Sell");

                if (transaction == null)
                    return (0, null);

                return (1, transaction);
            }
            catch (Exception)
            {
                return (0, null);
            }
        }

        public async Task<List<Transactions>> GetTransactionsByCarId(int carId)
        {
            return await _transactionDbContext.Transactions
                .Where(t => t.CarId == carId)
                .ToListAsync();
        }


    }
}
