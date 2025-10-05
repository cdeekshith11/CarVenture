using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Caching.Memory;
using Transaction_Services_API.Models;
using Transactions_Services_API.Models.DTO;
using Transactions_Services_API.Repository;

namespace Transactions_Services_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TransactionController : ControllerBase
    {
        private readonly ITransactionRepository _transactionRepository;
        private readonly IMemoryCache _memoryCache;

        public TransactionController(ITransactionRepository transactionRepository, IMemoryCache memoryCache)
        {
            _transactionRepository = transactionRepository;
            _memoryCache = memoryCache;
        }



        [HttpPost("CreateTransaction")]

        public async Task<ActionResult> AddTransaction(NewTransactionDTO newTransaction)
        {
            try
            {
                if (newTransaction == null)
                {
                    return BadRequest("Invalid - Transaction data missing");
                }
                else
                {


                    var res = await _transactionRepository.CreateTransaction(newTransaction);
                    if (res.Item1 == 1)
                    {
                        return Ok(res.Item2);
                    }
                    else
                    {
                        return BadRequest(res.Item2);
                    }
                }
            }
            catch (Exception ex)
            {
                return Ok($"Error creating expense: {ex.Message}");
            }

        }

        [HttpGet("GetAllTransactions")]
       
        public async Task<ActionResult> GetAllTansactions()
        {
            IEnumerable<Transactions> transactions = null;
            
            if(_memoryCache.TryGetValue("AllTransactions", out transactions))
            {
                return Ok(transactions);
            }
            try
            {
                transactions = await _transactionRepository.GetAllTransaction();
                _memoryCache.Set("AllTransactions", transactions, TimeSpan.FromMinutes(10));
                 return Ok(transactions);
            }
            catch (Exception ex) { 
                return BadRequest($"Error in fetching tarsactions {ex.Message}");
            }
            
        }

        [HttpGet("GetByTransactionType/{transactionType}")]
        public async Task<ActionResult> GetByTransactionType(string transactionType)
        {
            try
            {
                var result = await _transactionRepository.GetTransactionByTransactionType(transactionType);
                if (result.Item1 == 1)
                    return Ok(result.Item2);
                else
                    return NotFound("Transaction not found");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error retrieving transaction: {ex.Message}");
            }
        }


        //used
        [HttpGet("GetByUserId/{userId}")]
        public async Task<ActionResult> GetByUserId(int userId)
        {
            try
            {
                var result = await _transactionRepository.GetTransactionsByUserId(userId);
                if (result.Item1 == 1)
                    return Ok(result.Item2);
                else
                    return NotFound("No transactions found for the specified user.");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error retrieving transactions: {ex.Message}");
            }
        }


        //used
        [HttpPut("UpdateTransaction/{transactionId}")]
        public async Task<ActionResult> UpdateTransaction(int transactionId, UpdateTransactionDTO updateDto)
        {
            try
            {
                var result = await _transactionRepository.UpdateTransaction(transactionId, updateDto);
                if (result.Item1 == 1) {
                    _memoryCache.Remove("AllTransactions");
                    return Ok(result.Item2);
                }
                 
                else
                    return NotFound(result.Item2);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error updating transaction: {ex.Message}");
            }
        }


        [HttpPut("UpdateReview/{transactionId}")]
        public async Task<ActionResult> UpdateReview(int transactionId, [FromBody] UpdateReviewDTO updateReviewDto)
        {
            try
            {
                var result = await _transactionRepository.UpdateReviewAndRating(transactionId, updateReviewDto);

                if (result.Item1 == 1) {
                    _memoryCache.Remove("AllTransactions");
                    return Ok(result.Item2);
                }
                else
                    return NotFound(result.Item2);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error updating review and rating: {ex.Message}");
            }
        }

        //used
        [HttpGet("GetSellTransactionByCarId/{carId}")]
        public async Task<ActionResult> GetSellTransactionByCarId(int carId)
        {
            try
            {
                var result = await _transactionRepository.GetSellTransactionByCarId(carId);
                if (result.Item1 == 1)
                    return Ok(result.Item2);
                else
                    return NotFound("Sell transaction not found for the specified Car ID.");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error retrieving sell transaction: {ex.Message}");
            }
        }

        [HttpGet("GetBuyerAndSellerByCarId/{carId}")]
        public async Task<ActionResult<BuyerSellerDTO>> GetBuyerAndSellerByCarId(int carId)
        {
            try
            {
                var transactions = await _transactionRepository.GetTransactionsByCarId(carId);

                if (transactions == null || transactions.Count < 2)
                    return NotFound("Could not find both buyer and seller transactions for the given car ID.");

                var buyer = transactions.FirstOrDefault(t => t.TransactionType.ToLower() == "buy");
                var seller = transactions.FirstOrDefault(t => t.TransactionType.ToLower() == "sell");

                if (buyer == null || seller == null)
                    return NotFound("Either buyer or seller transaction is missing for the given car ID.");

                var result = new BuyerSellerDTO
                {
                    BuyerId = buyer.UserId,
                    BuyerTransactionId = buyer.TransactionId,
                    SellerId = seller.UserId,
                    SellerTransactionId = seller.TransactionId
                };

                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error retrieving buyer and seller info: {ex.Message}");
            }
        }

    }
}
