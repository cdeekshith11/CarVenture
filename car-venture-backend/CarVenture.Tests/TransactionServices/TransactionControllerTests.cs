using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Caching.Memory;
using Moq;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Transaction_Services_API.Models;
using Transactions_Services_API.Controllers;
using Transactions_Services_API.Models.DTO;
using Transactions_Services_API.Repository;

namespace CarVenture.Tests.TransactionServices
{

    [TestFixture]
    public class TransactionControllerTests
    {
        private Mock<ITransactionRepository> _transactionRepositoryMock;
        private Mock<IMemoryCache> _memoryCacheMock;
        private TransactionController _controller;

        [SetUp]
        public void SetUp()
        {
            _transactionRepositoryMock = new Mock<ITransactionRepository>();
            _memoryCacheMock = new Mock<IMemoryCache>();
            _controller = new TransactionController(_transactionRepositoryMock.Object, _memoryCacheMock.Object);
        }

        [Test]
        public async Task AddTransaction_ReturnsOk_WhenTransactionIsCreated()
        {
            var newTransaction = new NewTransactionDTO();
            _transactionRepositoryMock.Setup(r => r.CreateTransaction(newTransaction))
                .ReturnsAsync((1, "Success"));

            var result = await _controller.AddTransaction(newTransaction);

            Assert.That(result, Is.TypeOf<OkObjectResult>());
        }

        [Test]
        public async Task AddTransaction_ReturnsBadRequest_WhenTransactionIsNull()
        {
            var result = await _controller.AddTransaction(null);

            Assert.That(result,Is.TypeOf<BadRequestObjectResult>());
        }

        [Test]
        public async Task AddTransaction_ReturnsBadRequest_WhenRepositoryReturnsFailure()
        {
            var newTransaction = new NewTransactionDTO();
            _transactionRepositoryMock.Setup(r => r.CreateTransaction(newTransaction))
                .ReturnsAsync((0, "Failed"));

            var result = await _controller.AddTransaction(newTransaction);

            Assert.That(result, Is.TypeOf<BadRequestObjectResult>());
        }

        [Test]
        public async Task GetAllTansactions_ReturnsOk_WhenCacheHit()
        {
            var transactions = new List<Transactions>();
            object cacheValue = transactions;
            _memoryCacheMock.Setup(m => m.TryGetValue("AllTransactions", out cacheValue)).Returns(true);

            var result = await _controller.GetAllTansactions();

            Assert.That(result, Is.TypeOf<OkObjectResult>());
        }

        

        [Test]
        public async Task GetAllTansactions_ReturnsBadRequest_OnException()
        {
            object cacheValue = null;
            _memoryCacheMock.Setup(m => m.TryGetValue("AllTransactions", out cacheValue)).Returns(false);
            _transactionRepositoryMock.Setup(r => r.GetAllTransaction()).ThrowsAsync(new Exception("error"));

            var result = await _controller.GetAllTansactions();

            Assert.That(result, Is.TypeOf<BadRequestObjectResult>());
        }

        [Test]
        public async Task GetByTransactionType_ReturnsOk_WhenFound()
        {
            _transactionRepositoryMock.Setup(r => r.GetTransactionByTransactionType("buy"))
                .ReturnsAsync((1, new Transactions())); // Updated to match the correct return type

            var result = await _controller.GetByTransactionType("buy");

            Assert.That(result, Is.TypeOf<OkObjectResult>());
        }

        [Test]
        public async Task GetByTransactionType_ReturnsNotFound_WhenNotFound()
        {
            _transactionRepositoryMock.Setup(r => r.GetTransactionByTransactionType("buy"))
                .ReturnsAsync((0, null)); // Updated to match the correct return type

            var result = await _controller.GetByTransactionType("buy");

            Assert.That(result, Is.TypeOf<NotFoundObjectResult>());
        }

        [Test]
        public async Task GetByTransactionType_ReturnsStatusCode500_OnException()
        {
            _transactionRepositoryMock.Setup(r => r.GetTransactionByTransactionType("buy"))
                .ThrowsAsync(new Exception("error"));

            var result = await _controller.GetByTransactionType("buy");

            Assert.That(result, Is.TypeOf<ObjectResult>());
          
        }

        [Test]
        public async Task GetByUserId_ReturnsOk_WhenFound()
        {
            var transactions = new List<Transactions>(); // Mock the expected transactions
            _transactionRepositoryMock.Setup(r => r.GetTransactionsByUserId(1))
                .ReturnsAsync((1, transactions)); // Ensure the return type matches Task<(int, List<Transactions>)>

            var result = await _controller.GetByUserId(1);

            Assert.That(result, Is.TypeOf<OkObjectResult>());
        }

        [Test]
        public async Task GetByUserId_ReturnsNotFound_WhenNotFound()
        {
            _transactionRepositoryMock.Setup(r => r.GetTransactionsByUserId(1))
                .ReturnsAsync((0, null)); // Ensure the return type matches Task<(int, List<Transactions>)>

            var result = await _controller.GetByUserId(1);

            Assert.That(result, Is.TypeOf<NotFoundObjectResult>());
        }

        [Test]
        public async Task GetByUserId_ReturnsStatusCode500_OnException()
        {
            _transactionRepositoryMock.Setup(r => r.GetTransactionsByUserId(1))
                .ThrowsAsync(new Exception("error"));

            var result = await _controller.GetByUserId(1);

            Assert.That(result, Is.TypeOf<ObjectResult>());
            
        }

        [Test]
        public async Task UpdateTransaction_ReturnsOk_WhenUpdated()
        {
            var updateDto = new UpdateTransactionDTO();
            _transactionRepositoryMock.Setup(r => r.UpdateTransaction(1, updateDto))
                .ReturnsAsync((1, "updated"));
            _memoryCacheMock.Setup(m => m.Remove("AllTransactions"));

            var result = await _controller.UpdateTransaction(1, updateDto);

            Assert.That(result, Is.TypeOf<OkObjectResult>());
        }

        [Test]
        public async Task UpdateTransaction_ReturnsNotFound_WhenNotFound()
        {
            var updateDto = new UpdateTransactionDTO();
            _transactionRepositoryMock.Setup(r => r.UpdateTransaction(1, updateDto))
                .ReturnsAsync((0, "not found"));

            var result = await _controller.UpdateTransaction(1, updateDto);

            Assert.That(result, Is.TypeOf<NotFoundObjectResult>());
        }

        [Test]
        public async Task UpdateTransaction_ReturnsStatusCode500_OnException()
        {
            var updateDto = new UpdateTransactionDTO();
            _transactionRepositoryMock.Setup(r => r.UpdateTransaction(1, updateDto))
                .ThrowsAsync(new Exception("error"));

            var result = await _controller.UpdateTransaction(1, updateDto);

            Assert.That(result, Is.TypeOf<ObjectResult>());
            
        }

        [Test]
        public async Task UpdateReview_ReturnsOk_WhenUpdated()
        {
            var updateReviewDto = new UpdateReviewDTO();
            _transactionRepositoryMock.Setup(r => r.UpdateReviewAndRating(1, updateReviewDto))
                .ReturnsAsync((1, "updated"));
            _memoryCacheMock.Setup(m => m.Remove("AllTransactions"));

            var result = await _controller.UpdateReview(1, updateReviewDto);

            Assert.That(result, Is.TypeOf<OkObjectResult>());
        }

        [Test]
        public async Task UpdateReview_ReturnsNotFound_WhenNotFound()
        {
            var updateReviewDto = new UpdateReviewDTO();
            _transactionRepositoryMock.Setup(r => r.UpdateReviewAndRating(1, updateReviewDto))
                .ReturnsAsync((0, "not found"));

            var result = await _controller.UpdateReview(1, updateReviewDto);

            Assert.That(result, Is.TypeOf<NotFoundObjectResult>());
        }

        [Test]
        public async Task UpdateReview_ReturnsStatusCode500_OnException()
        {
            var updateReviewDto = new UpdateReviewDTO();
            _transactionRepositoryMock.Setup(r => r.UpdateReviewAndRating(1, updateReviewDto))
                .ThrowsAsync(new Exception("error"));

            var result = await _controller.UpdateReview(1, updateReviewDto);

            Assert.That(result, Is.TypeOf<ObjectResult>());
           
        }

        [Test]
        public async Task GetSellTransactionByCarId_ReturnsOk_WhenFound()
        {
            var transaction = new Transactions(); // Create a mock transaction object
            _transactionRepositoryMock.Setup(r => r.GetSellTransactionByCarId(1))
                .ReturnsAsync((1, transaction)); // Ensure the return type matches Task<(int, Transactions)>

            var result = await _controller.GetSellTransactionByCarId(1);

            Assert.That(result, Is.TypeOf<OkObjectResult>());
        }

        [Test]
        public async Task GetSellTransactionByCarId_ReturnsNotFound_WhenNotFound()
        {
            _transactionRepositoryMock.Setup(r => r.GetSellTransactionByCarId(1))
                .ReturnsAsync((0, null)); // Ensure the return type matches Task<(int, Transactions)>

            var result = await _controller.GetSellTransactionByCarId(1);

            Assert.That(result, Is.TypeOf<NotFoundObjectResult>());
        }

        [Test]
        public async Task GetSellTransactionByCarId_ReturnsStatusCode500_OnException()
        {
            _transactionRepositoryMock.Setup(r => r.GetSellTransactionByCarId(1))
                .ThrowsAsync(new Exception("error")); // Ensure exception handling is correct

            var result = await _controller.GetSellTransactionByCarId(1);

            Assert.That(result, Is.TypeOf<ObjectResult>());
        }

        [Test]
        public async Task GetBuyerAndSellerByCarId_ReturnsOk_WhenBothFound()
        {
            var transactions = new List<Transactions>
            {
                new Transactions { TransactionType = "buy", UserId = 1, TransactionId = 10 },
                new Transactions { TransactionType = "sell", UserId = 2, TransactionId = 20 }
            };
            _transactionRepositoryMock.Setup(r => r.GetTransactionsByCarId(1))
                .ReturnsAsync(transactions);

            var result = await _controller.GetBuyerAndSellerByCarId(1);

            Assert.That(result, Is.TypeOf<ActionResult<BuyerSellerDTO>>());

            var okResult = result.Result as OkObjectResult; // Correctly access the Result property
            Assert.That(okResult, Is.Not.Null);
            Assert.That(okResult.Value, Is.TypeOf<BuyerSellerDTO>());
        }

        
    }
}
