using Account_Services_API.Data;
using Account_Services_API.Models;
using Account_Services_API.Models.DTO;
using Account_Services_API.Repository;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Moq;
using NUnit.Framework;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace CarVenture.Tests.AccounServices
{
    [TestFixture]
    public class UserRepositoryTests
    {
        private AccountDbContext _context;
        private Mock<IMapper> _mapperMock;
        private UserRepository _userRepository;

        [SetUp]
        public void SetUp()
        {
            var options = new DbContextOptionsBuilder<AccountDbContext>()
                .UseInMemoryDatabase(databaseName: "UserDb_" + System.Guid.NewGuid().ToString())
                .Options;

            _context = new AccountDbContext(options);
            _mapperMock = new Mock<IMapper>();
            _userRepository = new UserRepository(_context, _mapperMock.Object);
        }

        [TearDown]
        public void TearDown()
        {
            _context.Dispose();
        }

        [Test]
        public async Task GetUserByIdAsync_ReturnsUser_WhenUserExists()
        {
            // Arrange
            var user = new User
            {
                UserId = 1,
                UserName = "TestUser",
                Address = "123 Main St",
                Email = "testuser@example.com",
                Password = "Password123!",
                PhoneNumber = "9876543210"
            };
            _context.Users.Add(user);
            await _context.SaveChangesAsync();


            // Act
            var result = await _userRepository.GetUserByIdAsync(1);

            // Assert
            Assert.That(result, Is.Not.Null);
            Assert.That(result.UserName, Is.EqualTo("TestUser"));
        }

        [Test]
        public async Task GetUserByIdAsync_ReturnsNull_WhenUserDoesNotExist()
        {
            // Act
            var result = await _userRepository.GetUserByIdAsync(99);

            // Assert
            Assert.That(result, Is.Null);
        }

        [Test]
        public async Task GetAllUsersAsync_ReturnsAllUsers()
        {
            // Arrange
            var users = new List<User>
            {
                new User
                {
                    UserId = 1,
                    UserName = "User1",
                    Address = "Street 1",
                    Email = "user1@example.com",
                    Password = "Pass@123",
                    PhoneNumber = "9999999999"
                },
                new User
                {
                    UserId = 2,
                    UserName = "User2",
                    Address = "Street 2",
                    Email = "user2@example.com",
                    Password = "Pass@456",
                    PhoneNumber = "8888888888"
                }
             };
            _context.Users.AddRange(users);
            await _context.SaveChangesAsync();

            // Act
            var result = await _userRepository.GetAllUsersAsync();

            // Assert
            Assert.That(result.Count(), Is.EqualTo(2));
            Assert.That(result.Any(u => u.UserName == "User1"), Is.True);
            Assert.That(result.Any(u => u.UserName == "User2"), Is.True);
        }

        [Test]
        public async Task GetAllUsersAsync_ReturnsEmpty_WhenNoUsersExist()
        {
            // Act
            var result = await _userRepository.GetAllUsersAsync();

            // Assert
            Assert.That(result, Is.Empty);
        }
    }
}
