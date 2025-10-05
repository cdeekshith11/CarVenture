using Account_Services_API.Controllers;
using Account_Services_API.Models;
using Account_Services_API.Models.DTO;
using Account_Services_API.Repository;
using Microsoft.AspNetCore.Mvc;
using Moq;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CarVenture.Tests.AccounServices
{
    [TestFixture]
    public class UserControllerTests
    {
        // Other code remains unchanged...

        private Mock<IUserRepository> _userRepositoryMock;
        private UserController _userController;
        [SetUp]
        public void SetUp()
        {
            _userRepositoryMock = new Mock<IUserRepository>();
            _userController = new UserController(_userRepositoryMock.Object);
        }

        [Test]
        public async Task GetUsers_ReturnsOk_WhenUsersExist()
        {
            // Arrange
            var users = new List<User>
            {
                new User { UserId = 1, UserName = "User1" },
                new User { UserId = 2, UserName = "User2" }
            };
            _userRepositoryMock.Setup(repo => repo.GetAllUsersAsync()).ReturnsAsync(users);

            // Act
            var result = await _userController.GetUsers();

            // Assert
            var okResult = result as OkObjectResult;
           
            Assert.That(okResult.StatusCode, Is.EqualTo(200), "Expected status code 200.");
            Assert.That(okResult.Value, Is.EqualTo(users), "Expected returned users to match.");
        }

        [Test]
        public async Task GetUserById()
        {
            // Arrange
            var userId = 1;
            var user = new User { UserId = userId, UserName = "TestUser" };
            _userRepositoryMock.Setup(repo => repo.GetUserByIdAsync(userId)).ReturnsAsync(user);

            // Act
            var result = await _userController.GetUserById(userId);

            // Assert
            var okResult = result as OkObjectResult;
            
            Assert.That(okResult.StatusCode, Is.EqualTo(200), "Expected status code 200.");
            Assert.That(okResult.Value, Is.EqualTo(user), "Expected returned user to match.");
        }

        [Test]
        public async Task UpdateUserAddress_ReturnsNotFound_WhenUserDoesNotExist()
        {
            // Arrange
            var userId = 1;
            var updateDTO = new UpdateUserDTO { Address = "New Address" };
            _userRepositoryMock.Setup(repo => repo.UpdateUserAddressAsync(userId, updateDTO)).ReturnsAsync(false);

            // Act
            var result = await _userController.UpdateUserAddress(userId, updateDTO);

            // Assert
           
            var notFoundResult = result as NotFoundObjectResult;
            Assert.That(notFoundResult.Value, Is.EqualTo($"User with ID {userId} not found."), "Expected not found message to match.");
        }

        [Test]
        public async Task UpdateUserAddress_ReturnsOk_WhenUserIsUpdated()
        {
            // Arrange
            var userId = 1;
            var updateDTO = new UpdateUserDTO { Address = "New Address" };
            _userRepositoryMock.Setup(repo => repo.UpdateUserAddressAsync(userId, updateDTO)).ReturnsAsync(true);

            // Act
            var result = await _userController.UpdateUserAddress(userId, updateDTO);

            // Assert
            var okResult = result as OkResult;
            
           
        }

        [Test]
        public async Task GetUserById_ShouldFail_WithWrongStatusCode()
        {
            // Arrange
            var userId = 10;
            var user = new User { UserId = userId, UserName = "DemoUser" };
            _userRepositoryMock.Setup(repo => repo.GetUserByIdAsync(userId)).ReturnsAsync(user);

            // Act
            var result = await _userController.GetUserById(userId);

            // Assert (Intentionally wrong expected code)
            var okResult = result as OkObjectResult;
            Assert.That(okResult.StatusCode, Is.EqualTo(404), "❌ This will fail since it returns 200.");
        }

        [Test]
        public async Task GetUserById_ShouldFail_WithIncorrectReturnedUser()
        {
            // Arrange
            var userId = 2;
            var user = new User { UserId = userId, UserName = "CorrectUser" };
            _userRepositoryMock.Setup(repo => repo.GetUserByIdAsync(userId)).ReturnsAsync(user);

            // Act
            var result = await _userController.GetUserById(userId);

            // Assert
            var okResult = result as OkObjectResult;
            Assert.That(okResult.Value, Is.EqualTo(new User { UserId = 99, UserName = "WrongUser" }), "❌ Expected user is incorrect.");
        }

        [Test]
        public async Task UpdateUserAddress_ShouldFail_WhenDTOIsNull()
        {
            // Act
            var result = await _userController.UpdateUserAddress(1, null);

            // Assert (Expecting success will fail)
            var okResult = result as OkResult;
            Assert.That(okResult, Is.Not.Null, "Will fail, controller should return BadRequest.");
        }



    }
}
