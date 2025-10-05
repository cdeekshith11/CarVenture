using Moq;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Transaction_Services_API.Models;
using Transactions_Services_API.Models.DTO;
using Transactions_Services_API.Repository;

namespace CarVenture.Tests.TransactionServices
{
    [TestFixture]
    public class TransactionRepositoryTests
    {
        private Mock<ITransactionRepository> _mockTransactionRepository;
        private ITransactionRepository _transactionRepository;

        [SetUp]
        public void Setup()
        {
            _mockTransactionRepository = new Mock<ITransactionRepository>();
            _transactionRepository = _mockTransactionRepository.Object;
        }

        [Test]
        public void CreateTransaction()
        {
            // Arrange
            var newTransaction = new NewTransactionDTO
            {
                UserId = 1,
                TransactionType = "Purchase",
            };
            _mockTransactionRepository.Setup(repo => repo.CreateTransaction(newTransaction))
                .ReturnsAsync((1, "Transaction created successfully"));

            // Act
            var result = _transactionRepository.CreateTransaction(newTransaction).Result;

            // Assert
            Assert.That(result.Item1, Is.EqualTo(1)); // Updated to use NUnit's Assert.That
            Assert.That(result.Item2, Is.EqualTo("Transaction created successfully")); // Updated to use NUnit's Assert.That
        }
        [Test]
        public async Task GetTransactionByTransactionType()
        {
            // Arrange
            var transactionType = "Purchase";
            var expectedTransaction = new Transactions
            {
                TransactionType = transactionType,
                UserId = 1,
                CarId = 1,
                TransactionStatus = "Completed"
            };
            _mockTransactionRepository.Setup(repo => repo.GetTransactionByTransactionType(transactionType))
                .ReturnsAsync((1, expectedTransaction));
            // Act
            var result = await _transactionRepository.GetTransactionByTransactionType(transactionType);
            // Assert
            Assert.That(result.Item1, Is.EqualTo(1));
            Assert.That(result.Item2, Is.EqualTo(expectedTransaction));
        }
        [Test]
        public async Task GetTransactionsByUserId()
        {
            // Arrange
            var userId = 1;
            var expectedTransactions = new List<Transactions>
            {
                new Transactions { UserId = userId, TransactionType = "Purchase", TransactionStatus = "Completed" },
                new Transactions { UserId = userId, TransactionType = "Sale", TransactionStatus = "Pending" }
            };
            _mockTransactionRepository.Setup(repo => repo.GetTransactionsByUserId(userId))
                .ReturnsAsync((1, expectedTransactions));
            // Act
            var result = await _transactionRepository.GetTransactionsByUserId(userId);
            // Assert
            Assert.That(result.Item1, Is.EqualTo(1));
            Assert.That(result.Item2, Is.EqualTo(expectedTransactions));
        }
        [Test]
        public async Task UpdateTransaction()
        {
            // Arrange
            var transactionId = 1;
            var updateDto = new UpdateTransactionDTO
            {
                TransactionStatus = "Completed"
            };
            _mockTransactionRepository.Setup(repo => repo.UpdateTransaction(transactionId, updateDto))
                .ReturnsAsync((1, "Transaction updated successfully"));
            // Act
            var result = await _transactionRepository.UpdateTransaction(transactionId, updateDto);
            // Assert
            Assert.That(result.Item1, Is.EqualTo(1));
            Assert.That(result.Item2, Is.EqualTo("Transaction updated successfully"));
        }
        [Test]
        public async Task GetAllTransaction()
        {
            // Arrange
            var expectedTransactions = new List<Transactions>
            {
                new Transactions { TransactionType = "Purchase", UserId = 1, CarId = 1, TransactionStatus = "Completed" },
                new Transactions { TransactionType = "Sale", UserId = 2, CarId = 2, TransactionStatus = "Pending" }
            };
            _mockTransactionRepository.Setup(repo => repo.GetAllTransaction())
                .ReturnsAsync(expectedTransactions);
            // Act
            var result = await _transactionRepository.GetAllTransaction();
            // Assert
            Assert.That(result, Is.EqualTo(expectedTransactions));
        }
        [Test]
        public async Task UpdateReviewAndRating()
        {
            // Arrange
            var transactionId = 1;
            var updateReviewDTO = new UpdateReviewDTO
            {
                Review = "Great service!",
                Rating = 5
            };
            _mockTransactionRepository.Setup(repo => repo.UpdateReviewAndRating(transactionId, updateReviewDTO))
                .ReturnsAsync((1, "Review and rating updated successfully"));
            // Act
            var result = await _transactionRepository.UpdateReviewAndRating(transactionId, updateReviewDTO);
            // Assert
            Assert.That(result.Item1, Is.EqualTo(1));
            Assert.That(result.Item2, Is.EqualTo("Review and rating updated successfully"));
        }
        [Test]
        public async Task GetSellTransactionByCarId()
        {
            // Arrange
            var carId = 1;
            var expectedTransaction = new Transactions
            {
                CarId = carId,
                TransactionType = "Sale",
                UserId = 1,
                TransactionStatus = "Completed"
            };
            _mockTransactionRepository.Setup(repo => repo.GetSellTransactionByCarId(carId))
                .ReturnsAsync((1, expectedTransaction));
            // Act
            var result = await _transactionRepository.GetSellTransactionByCarId(carId);
            // Assert
            Assert.That(result.Item1, Is.EqualTo(1));
            Assert.That(result.Item2, Is.EqualTo(expectedTransaction));
        }

        [Test]
        public async Task GetTransactionsByCarId()
        {
            // Arrange
            var carId = 1;
            var expectedTransactions = new List<Transactions>
            {
                new Transactions { CarId = carId, TransactionType = "Purchase", UserId = 1, TransactionStatus = "Completed" },
                new Transactions { CarId = carId, TransactionType = "Sale", UserId = 2, TransactionStatus = "Pending" }
            };
            _mockTransactionRepository.Setup(repo => repo.GetTransactionsByCarId(carId))
                .ReturnsAsync(expectedTransactions);
            // Act
            var result = await _transactionRepository.GetTransactionsByCarId(carId);
            // Assert
            Assert.That(result, Is.EqualTo(expectedTransactions));
        }

    }
}
