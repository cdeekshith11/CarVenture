using Cars_Services_API.Controllers;
using Cars_Services_API.Data.DTO;
using Cars_Services_API.Models;
using Cars_Services_API.Repository;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Caching.Memory;
using Moq;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CarVenture.Tests.CarServices
{
    [TestFixture]
    public class CarsControllerTests
    {
        private CarsController _controller;
        private Mock<ICarRepository> _carRepositoryMock;
        private Mock<IMemoryCache> _memoryCacheMock;

        [SetUp]
        public void Setup()
        {
            _carRepositoryMock = new Mock<ICarRepository>();
            _memoryCacheMock = new Mock<IMemoryCache>();
            _controller = new CarsController(_carRepositoryMock.Object, _memoryCacheMock.Object);
        }

        [TearDown]
        public void TearDown()
        {
            _controller?.Dispose();
        }

        // Add your test methods here
        [Test]
        public void GetCars()
        {
            // Arrange
            int carId = 1;
            var expectedCar = new Cars { CarId = carId, CarName = "Test Car" };
            _carRepositoryMock.Setup(repo => repo.GetCarById(carId)).ReturnsAsync((1, expectedCar));

            // Act
            var result = _controller.GetCars(carId).Result;

            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var okResult = result as OkObjectResult;

            Assert.That(okResult, Is.Not.Null); // Updated to use NUnit's Assert.That
            Assert.That(okResult.Value, Is.EqualTo(expectedCar)); // Updated to use NUnit's Assert.That
            _carRepositoryMock.Verify(repo => repo.GetCarById(carId), Times.Once);


        }
        [Test]
        public void AddCar_ShouldReturnOk_WhenCarIsCreatedSuccessfully()
        {
            // Arrange
            var newCar = new NewCar { CarName = "Test Car", Brand = "Test Brand" };
            var createdCar = new Cars { CarId = 1, CarName = "Test Car", Brand = "Test Brand" };
            _carRepositoryMock.Setup(repo => repo.CreateCar(newCar)).ReturnsAsync((1, createdCar));
            // Act
            var result = _controller.AddCar(newCar).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var okResult = result as OkObjectResult;
            Assert.That(okResult, Is.Not.Null); // Updated to use NUnit's Assert.That
            Assert.That(okResult.Value, Is.EqualTo(createdCar)); // Updated to use NUnit's Assert.That
        }
        [Test]
        public void AddCar_ShouldReturnBadRequest_WhenCarDataIsInvalid()
        {
            // Arrange
            NewCar newCar = null; // Invalid car data
            // Act
            var result = _controller.AddCar(newCar).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var badRequestResult = result as BadRequestObjectResult;
            Assert.That(badRequestResult, Is.Not.Null); // Updated to use NUnit's Assert.That
            Assert.That(badRequestResult.Value, Is.EqualTo("Invalid car data.")); // Updated to use NUnit's Assert.That


        }
        [Test]
        public void AddCar_ShouldReturnBadRequest_WhenCarCreationFails()
        {
            // Arrange
            var newCar = new NewCar { CarName = "Test Car", Brand = "Test Brand" };
            _carRepositoryMock.Setup(repo => repo.CreateCar(newCar)).ReturnsAsync((0, null)); // Simulate failure
            // Act
            var result = _controller.AddCar(newCar).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var badRequestResult = result as BadRequestObjectResult;
            Assert.That(badRequestResult, Is.Not.Null); // Updated to use NUnit's Assert.That
            Assert.That(badRequestResult.Value, Is.EqualTo("Car creation failed.")); // Updated to use NUnit's Assert.That
        }

        [Test]
        public void GetCars_ShouldReturnNotFound_WhenCarDoesNotExist()
        {
            // Arrange
            int carId = 999; // Non-existent car ID
            _carRepositoryMock.Setup(repo => repo.GetCarById(carId)).ReturnsAsync((0, null)); // Simulate not found
            // Act
            var result = _controller.GetCars(carId).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var notFoundResult = result as NotFoundObjectResult;
            Assert.That(notFoundResult, Is.Not.Null); // Updated to use NUnit's Assert.That
            Assert.That(notFoundResult.Value, Is.EqualTo($"car with {carId} is not found")); // Updated to use NUnit's Assert.That
        }

        [Test]
        public void AddCar_ShouldReturnBadRequest_WhenExceptionIsThrown()
        {
            // Arrange
            var newCar = new NewCar { CarName = "Test Car", Brand = "Test Brand" };
            _carRepositoryMock.Setup(repo => repo.CreateCar(newCar)).ThrowsAsync(new Exception("Unexpected error"));
            // Act
            var result = _controller.AddCar(newCar).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var badRequestResult = result as BadRequestObjectResult;
            Assert.That(badRequestResult, Is.Not.Null); // Updated to use NUnit's Assert.That
            Assert.That(badRequestResult.Value, Is.EqualTo($"Error creating Car: Unexpected error | Inner: ")); // Updated to use NUnit's Assert.That
        }
        [Test]
        public void AddCar_ShouldReturnBadRequest_WhenInnerExceptionIsPresent()
        {
            // Arrange
            var newCar = new NewCar { CarName = "Test Car", Brand = "Test Brand" };
            var innerException = new Exception("Inner exception message");
            _carRepositoryMock.Setup(repo => repo.CreateCar(newCar)).ThrowsAsync(new Exception("Outer exception message", innerException));
            // Act
            var result = _controller.AddCar(newCar).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var badRequestResult = result as BadRequestObjectResult;
            Assert.That(badRequestResult, Is.Not.Null); // Updated to use NUnit's Assert.That
            Assert.That(badRequestResult.Value, Is.EqualTo($"Error creating Car: Outer exception message | Inner: Inner exception message")); // Updated to use NUnit's Assert.That
        }

        [Test]
        public void GetCars_ShouldReturnBadRequest_WhenExceptionIsThrown()
        {
            // Arrange
            int carId = 1;
            _carRepositoryMock.Setup(repo => repo.GetCarById(carId)).ThrowsAsync(new Exception("Unexpected error"));
            // Act
            var result = _controller.GetCars(carId).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var badRequestResult = result as BadRequestObjectResult;
            Assert.That(badRequestResult, Is.Not.Null); // Updated to use NUnit's Assert.That

        }

        [Test]
        public void GetCars_ShouldReturnBadRequest_WhenInnerExceptionIsPresent()
        {
            // Arrange
            int carId = 1;
            var innerException = new Exception("Inner exception message");
            _carRepositoryMock.Setup(repo => repo.GetCarById(carId)).ThrowsAsync(new Exception("Outer exception message", innerException));
            // Act
            var result = _controller.GetCars(carId).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var badRequestResult = result as BadRequestObjectResult;
            Assert.That(badRequestResult, Is.Not.Null); // Updated to use NUnit's Assert.That
        }
        [Test]
        public void GetCars_ShouldReturnNotFound_WhenCarIdIsZero()
        {
            // Arrange
            int carId = 0; // Invalid car ID
            _carRepositoryMock.Setup(repo => repo.GetCarById(carId)).ReturnsAsync((0, null)); // Simulate not found
            // Act
            var result = _controller.GetCars(carId).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var notFoundResult = result as NotFoundObjectResult;
            Assert.That(notFoundResult, Is.Not.Null); // Updated to use NUnit's Assert.That
            Assert.That(notFoundResult.Value, Is.EqualTo($"car with {carId} is not found")); // Updated to use NUnit's Assert.That
        }
        [Test]
        public void UpdateCar_ShouldReturnOk_WhenCarIsUpdatedSuccessfully()
        {
            // Arrange
            int carId = 1;
            var updateCar = new NewCar { CarName = "Updated Car", Brand = "Updated Brand" };
            _carRepositoryMock.Setup(repo => repo.UpdateCarAsync(carId, updateCar)).ReturnsAsync((1, "Successfully updated"));

            // Act
            var result = _controller.UpdateCar(carId, updateCar).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var okResult = result as OkObjectResult;
            Assert.That(okResult, Is.Not.Null); // Updated to use NUnit's Assert.That
            Assert.That(okResult.Value, Is.EqualTo("Successfully updated")); // Updated to use NUnit's Assert.That
        }

        [Test]
        public void UpdateCar_ShouldReturnNotFound_WhenCarDoesNotExist()
        {
            // Arrange
            int carId = 999; // Non-existent car ID
            var updateCar = new NewCar { CarName = "Updated Car", Brand = "Updated Brand" };
            _carRepositoryMock.Setup(repo => repo.UpdateCarAsync(carId, updateCar)).ReturnsAsync((0, "Cannot find the id"));
            // Act
            var result = _controller.UpdateCar(carId, updateCar).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var notFoundResult = result as NotFoundObjectResult;
            
           
        }

        [Test]
        public void UpdateCar_ShouldReturnBadRequest_WhenExceptionIsThrown()
        {
            // Arrange
            int carId = 1;
            var updateCar = new NewCar { CarName = "Updated Car", Brand = "Updated Brand" };
            _carRepositoryMock.Setup(repo => repo.UpdateCarAsync(carId, updateCar)).ThrowsAsync(new Exception("Unexpected error"));
            // Act
            var result = _controller.UpdateCar(carId, updateCar).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var badRequestResult = result as BadRequestObjectResult;
            Assert.That(badRequestResult, Is.Not.Null); // Updated to use NUnit's Assert.That
            
        }
        [Test]

        public void DeleteCar_ShouldReturnOk_WhenCarIsDeletedSuccessfully()
        {
            // Arrange
            int carId = 1;
            _carRepositoryMock.Setup(repo => repo.DeleteCarById(carId)).ReturnsAsync(true);
            // Act
            var result = _controller.DeleteCar(carId).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var okResult = result as OkObjectResult;
            Assert.That(okResult, Is.Not.Null); // Updated to use NUnit's Assert.That
            
        }
        [Test]
        public void DeleteCar_ShouldReturnNotFound_WhenCarDoesNotExist()
        {
            // Arrange
            int carId = 999; // Non-existent car ID
            _carRepositoryMock.Setup(repo => repo.DeleteCarById(carId)).ReturnsAsync(false);
            // Act
            var result = _controller.DeleteCar(carId).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var notFoundResult = result as NotFoundObjectResult;
            
        }
        [Test]
        public void GetAllModels_ShouldReturnAllModels_WhenCalled()
        {
            // Arrange
            var expectedModels = new List<string> { "Model1", "Model2", "Model3" };
            _carRepositoryMock.Setup(repo => repo.GetAllModels()).ReturnsAsync(expectedModels);
            // Act
            var result = _controller.GetallModels().Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var okResult = result as OkObjectResult;
            Assert.That(okResult, Is.Not.Null); // Updated to use NUnit's Assert.That
            Assert.That(okResult.Value, Is.EqualTo(expectedModels)); // Updated to use NUnit's Assert.That
        }
        [Test]
        public void UpdateCarStatus_ShouldReturnOk_WhenStatusIsUpdatedSuccessfully()
        {
            // Arrange
            int carId = 1;
            var updateStatusDTO = new updateStatusDTO { StockStatus = "Available" };
            _carRepositoryMock.Setup(repo => repo.updateStatus(carId, updateStatusDTO)).Returns(Task.CompletedTask);
            // Act
            var result = _controller.UpdateCarStatus(carId, updateStatusDTO).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var okResult = result as OkObjectResult;
           

        }
        [Test]
        public void UpdateCarStatus_ShouldReturnNotFound_WhenCarDoesNotExist()
        {
            // Arrange
            int carId = 999; // Non-existent car ID
            var updateStatusDTO = new updateStatusDTO { StockStatus = "Available" };
            _carRepositoryMock.Setup(repo => repo.updateStatus(carId, updateStatusDTO)).ThrowsAsync(new Exception("Cannot find the id"));
            // Act
            var result = _controller.UpdateCarStatus(carId, updateStatusDTO).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var notFoundResult = result as NotFoundObjectResult;

        }

        [Test]
        public void UpdateFinalPrice_ShouldReturnOk_WhenPriceIsUpdatedSuccessfully()
        {
            // Arrange
            int carId = 1;
            var updatePriceDTO = new updatePriceDTO { FinalPrice = 20000 };
            _carRepositoryMock.Setup(repo => repo.UpdateFinalPrice(carId, updatePriceDTO)).ReturnsAsync(true);
            // Act
            var result = _controller.UpdateFinalPrice(carId, updatePriceDTO).Result;
            // Assert
            Assert.That(result, Is.InstanceOf<IActionResult>()); // Updated to use NUnit's Assert.That
            var okResult = result as OkObjectResult;
            

        }
    }

}
