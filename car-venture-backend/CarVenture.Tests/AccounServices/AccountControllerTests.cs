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
    public class AccountControllerTests
    {
        private AccountController _accountController;
        private Mock<IAccountRepository> _mockAccountRepository;

        [SetUp]
        public void Setup()
        {
            _mockAccountRepository = new Mock<IAccountRepository>();
            _accountController = new AccountController(_mockAccountRepository.Object);
        }

        [Test]
        public async Task Register_ShouldReturnOk_WhenRegistrationIsSuccessful()
        {
            // Arrange
            var newUser = new NewUserDTO { UserName = "testuser", Password = "password" };
            _mockAccountRepository.Setup(repo => repo.RegisterAsync(newUser, UserRoles.User))
                .ReturnsAsync((1, "User registered successfully"));

            // Act
            var result = await _accountController.Register(newUser);

            // Assert
            Assert.That(result, Is.InstanceOf<OkObjectResult>()); // Updated to use NUnit's Is.InstanceOf
            var okResult = result as OkObjectResult;
            
        }

        [Test]
        public async Task Register_ShouldReturnBadRequest_WhenRegistrationFails()
        {
            // Arrange
            var newUser = new NewUserDTO { UserName = "testuser", Password = "password" };
            _mockAccountRepository.Setup(repo => repo.RegisterAsync(newUser, UserRoles.User))
                .ReturnsAsync((0, "Registration failed"));

            // Act
            var result = await _accountController.Register(newUser);

            // Assert
            Assert.That(result, Is.InstanceOf<BadRequestObjectResult>()); // Updated to use NUnit's Is.InstanceOf
            var badRequestResult = result as BadRequestObjectResult;
           
        }
        // Fixing the issue by replacing 'UserName' with 'Email' in the LoginDTO instantiation  
        [Test]
        public async Task Login_ShouldReturnUnauthorized_WhenLoginFails()
        {
            // Arrange  
            var loginDto = new LoginDTO { Email = "testuser", Password = "wrongpassword" };
            _mockAccountRepository.Setup(repo => repo.LoginAsync(loginDto))
                .ReturnsAsync(new LoginResponseDTO { UserId = 0, Token = "Invalid credentials" });

            // Act  
            var result = await _accountController.Login(loginDto);

            // Assert  
            Assert.That(result, Is.InstanceOf<UnauthorizedObjectResult>()); // Updated to use NUnit's Is.InstanceOf  
            var unauthorizedResult = result as UnauthorizedObjectResult;
            
        }
        [Test]
        public async Task Login_ShouldReturnOk_WhenLoginIsSuccessful()
        {
            // Arrange  
            var loginDto = new LoginDTO { Email = "testuser", Password = "password" };
            _mockAccountRepository.Setup(repo => repo.LoginAsync(loginDto))
                .ReturnsAsync(new LoginResponseDTO { UserId = 1, Token = "ValidToken" });
            // Act  
            var result = await _accountController.Login(loginDto);
            // Assert  
            Assert.That(result, Is.InstanceOf<OkObjectResult>()); // Updated to use NUnit's Is.InstanceOf  
            var okResult = result as OkObjectResult;
        }
    }
}
