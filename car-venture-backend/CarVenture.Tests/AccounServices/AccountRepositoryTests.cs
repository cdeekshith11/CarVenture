using NUnit.Framework;
using Moq;
using Account_Services_API.Repository;
using Account_Services_API.Models;
using Account_Services_API.Models.DTO;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;
using System.Collections.Generic;
using System.Linq;
using System;
using Account_Services_API.Data;

namespace CarVenture.Tests.AccounServices
{
    [TestFixture]
    public class AccountRepositoryTests
    {
        private Mock<UserManager<ApplicationUser>> _userManagerMock;
        private Mock<RoleManager<IdentityRole>> _roleManagerMock;
        private IMapper _mapper;
        private Mock<IConfiguration> _configMock;
        private AccountDbContext _dbContext;
        private AccountRepository _repository;

        [SetUp]
        public void SetUp()
        {
            // In-memory EF DB setup
            var options = new DbContextOptionsBuilder<AccountDbContext>()
                .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
                .Options;
            _dbContext = new AccountDbContext(options);

            // UserManager mock
            var store = new Mock<IUserStore<ApplicationUser>>();
            _userManagerMock = new Mock<UserManager<ApplicationUser>>(store.Object, null, null, null, null, null, null, null, null);

            // RoleManager mock
            var roleStore = new Mock<IRoleStore<IdentityRole>>();
            _roleManagerMock = new Mock<RoleManager<IdentityRole>>(roleStore.Object, null, null, null, null);

            // IConfiguration mock
            _configMock = new Mock<IConfiguration>();
            _configMock.Setup(x => x["JWT:secret"]).Returns("ThisIsASecretKeyForJWTGeneration");
            _configMock.Setup(x => x["JWT:validIssuer"]).Returns("TestIssuer");
            _configMock.Setup(x => x["JWT:validAudience"]).Returns("TestAudience");

            // AutoMapper mock (real mapper with profile)
            var config = new MapperConfiguration(cfg =>
            {
                cfg.CreateMap<NewUserDTO, User>();
            });
            _mapper = config.CreateMapper();

            // Create repository instance
            _repository = new AccountRepository(
                _dbContext,
                _userManagerMock.Object,
                _roleManagerMock.Object,
                _configMock.Object,
                _mapper
            );
        }

        [TearDown]
        public void TearDown()
        {
            // Dispose in-memory database after each test
            _dbContext.Dispose();
        }

        [Test]
        public async Task RegisterAsync_ReturnsSuccess_WhenUserIsNew()
        {
            var newUserDto = new NewUserDTO
            {
                UserName = "newuser",
                Email = "newuser@example.com",
                Password = "Password123!",
                PhoneNumber = "9876543210" 
            };

            _userManagerMock.Setup(u => u.FindByEmailAsync(It.IsAny<string>()))
                .ReturnsAsync((ApplicationUser)null);

            _userManagerMock.Setup(u => u.CreateAsync(It.IsAny<ApplicationUser>(), It.IsAny<string>()))
                .ReturnsAsync(IdentityResult.Success);

            _roleManagerMock.Setup(r => r.RoleExistsAsync(It.IsAny<string>()))
                .ReturnsAsync(false);

            _roleManagerMock.Setup(r => r.CreateAsync(It.IsAny<IdentityRole>()))
                .ReturnsAsync(IdentityResult.Success);

            _userManagerMock.Setup(u => u.AddToRoleAsync(It.IsAny<ApplicationUser>(), It.IsAny<string>()))
                .ReturnsAsync(IdentityResult.Success);

            // Act
            var (status, message) = await _repository.RegisterAsync(newUserDto, "User");

            // Assert using NUnit constraint syntax
            Assert.That(status, Is.EqualTo(1));
            Assert.That(message, Is.EqualTo("user Created Succesfully"));
        }

        [Test]
        public async Task RegisterAsync_ReturnsFailure_WhenUserAlreadyExists()
        {
            var newUserDto = new NewUserDTO
            {
                UserName = "newuser",
                Email = "newuser@example.com",
                Password = "Password123!",
                PhoneNumber = "9876543210"
            };

            _userManagerMock.Setup(u => u.FindByEmailAsync(newUserDto.Email))
                .ReturnsAsync(new ApplicationUser());

            var (status, message) = await _repository.RegisterAsync(newUserDto, "User");

            Assert.That(status, Is.EqualTo(0));
            Assert.That(message, Is.EqualTo("User Already Exist"));
        }

        [Test]
        public async Task RegisterAsync_ReturnsFailure_WhenUserCreationFails()
        {
            var newUserDto = new NewUserDTO
            {
                UserName = "newuser",
                Email = "newuser@example.com",
                Password = "Password123!",
                PhoneNumber = "9876543210" 
            };
            _userManagerMock.Setup(u => u.FindByEmailAsync(It.IsAny<string>()))
                .ReturnsAsync((ApplicationUser)null);

            _userManagerMock.Setup(u => u.CreateAsync(It.IsAny<ApplicationUser>(), It.IsAny<string>()))
                .ReturnsAsync(IdentityResult.Failed(new IdentityError { Description = "Failed" }));

            var (status, message) = await _repository.RegisterAsync(newUserDto, "User");

            Assert.That(status, Is.EqualTo(0));
            Assert.That(message, Is.EqualTo("user creation Failed"));
        }


        [Test]
        public async Task LoginAsync_ReturnsFailure_WhenEmailIsInvalid()
        {
            var loginDto = new LoginDTO
            {
                Email = "nonexistent@example.com",
                Password = "Password123!"
            };

            _userManagerMock.Setup(u => u.FindByEmailAsync(loginDto.Email))
                .ReturnsAsync((ApplicationUser)null);

            var result = await _repository.LoginAsync(loginDto);

            Assert.That(result.UserId, Is.EqualTo(0));
            Assert.That(result.Token, Is.EqualTo("Invalid Email "));
        }

        [Test]
        public async Task LoginAsync_ReturnsFailure_WhenPasswordIsInvalid()
        {
            var user = new ApplicationUser
            {
                Email = "user@example.com"
            };

            var loginDto = new LoginDTO
            {
                Email = user.Email,
                Password = "WrongPassword"
            };

            _userManagerMock.Setup(u => u.FindByEmailAsync(loginDto.Email))
                .ReturnsAsync(user);

            _userManagerMock.Setup(u => u.CheckPasswordAsync(user, loginDto.Password))
                .ReturnsAsync(false);

            var result = await _repository.LoginAsync(loginDto);

            Assert.That(result.UserId, Is.EqualTo(0));
            Assert.That(result.Token, Is.EqualTo("Invalid Password Entered"));
        }

        [Test]
        public async Task LoginAsync_ReturnsFailure_WhenUserNotFoundInUserTable()
        {
            var user = new ApplicationUser
            {
                Id = "abc123",
                Email = "user@example.com"
            };

            var loginDto = new LoginDTO
            {
                Email = user.Email,
                Password = "Password123!"
            };

            _userManagerMock.Setup(u => u.FindByEmailAsync(loginDto.Email))
                .ReturnsAsync(user);

            _userManagerMock.Setup(u => u.CheckPasswordAsync(user, loginDto.Password))
                .ReturnsAsync(true);

            // No user in Users table with the email
            _dbContext.Users.RemoveRange(_dbContext.Users); // Ensure Users table is empty
            await _dbContext.SaveChangesAsync();

            var result = await _repository.LoginAsync(loginDto);

            Assert.That(result.UserId, Is.EqualTo(0));
            Assert.That(result.Token, Is.EqualTo("User record not found in User table"));
        }

        [Test]
        public async Task LoginAsync_ReturnsSuccess_WhenCredentialsAreValid()
        {
            var user = new ApplicationUser
            {
                Id = "abc123",
                Email = "user@example.com"
            };

            var loginDto = new LoginDTO
            {
                Email = user.Email,
                Password = "Password123!"
            };

            var appUser = new User
            {
                UserId = 42,
                Email = user.Email,
                UserName = "TestUser",
                Password = "Password123!",
                PhoneNumber = "9876543210",
                Address = "123 Test Street"
            };

            _dbContext.Users.Add(appUser);
            await _dbContext.SaveChangesAsync();

            _userManagerMock.Setup(u => u.FindByEmailAsync(loginDto.Email))
                .ReturnsAsync(user);

            _userManagerMock.Setup(u => u.CheckPasswordAsync(user, loginDto.Password))
                .ReturnsAsync(true);

            _userManagerMock.Setup(u => u.GetRolesAsync(user))
                .ReturnsAsync(new List<string> { "User" });

            var result = await _repository.LoginAsync(loginDto);

            Assert.That(result.UserId, Is.EqualTo(42));
            Assert.That(result.Token, Is.Not.Null.And.Not.Empty);
        }


    }
}
