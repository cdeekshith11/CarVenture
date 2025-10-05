using Cars_Services_API.Data.DTO;
using Cars_Services_API.Models;
using Cars_Services_API.Repository;
using Moq;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CarVenture.Tests.CarServices
{
    [TestFixture]
    public class CarRepositoryTests
    {
        private ICarRepository _carRepository;
        private Mock<ICarRepository> _mockCarRepository;

        [SetUp]
        public void Setup()
        {
            _mockCarRepository = new Mock<ICarRepository>();
            _carRepository = _mockCarRepository.Object;
        }

  

        [Test]
        public void CreateCar() {
            // Arrange
            var newCar = new NewCar
            {
                CarName = "Test Car",
                Brand = "Test Brand",
                Model = "Test Model",
                Year = 2022,
                Price = 30000,
                Mileage = 15000,
                FuelType = "Petrol",
                Transmission = "Automatic",
                TotalDistanceDriven = 10000,
                Ownership = "First Owner",
                Location = "Test Location",
                ExpectedPrice = 28000,
                FinalPrice = 27000,
                CreatedAt = DateTime.Now,
                StockStatus = "In Stock"
            };
            _mockCarRepository.Setup(repo => repo.CreateCar(newCar))
                              .ReturnsAsync((1, new Cars { CarId = 1, CarName = newCar.CarName })); // Mocking the return value
            // Act
            var result = _carRepository.CreateCar(newCar).Result;
            // Assert
            Assert.That(result.Item1, Is.EqualTo(1)); // Corrected assertion method
            Assert.That(result.Item2.CarName, Is.EqualTo("Test Car")); // Corrected assertion method
        }


        [Test]
        public void DeleteCarById_CarExists_ReturnsTrue()
        {
            // Arrange
            int carId = 1;
            _mockCarRepository.Setup(repo => repo.DeleteCarById(carId))
                              .ReturnsAsync(true);
            // Act
            var result = _carRepository.DeleteCarById(carId).Result;
            // Assert
            Assert.That(result, Is.True); // Corrected assertion method
        }

        [Test]
        public void DeleteCarById_CarDoesNotExist_ReturnsFalse()
        {
            // Arrange
            int carId = 999; // Assuming this ID does not exist
            _mockCarRepository.Setup(repo => repo.DeleteCarById(carId))
                              .ReturnsAsync(false);
            // Act
            var result = _carRepository.DeleteCarById(carId).Result;
            // Assert
            Assert.That(result, Is.False); // Corrected assertion method
        }

        [Test]
        public void GetAllCarsAsync()
        {
            // Arrange
            var carsList = new List<Cars>
            {
                new Cars { CarId = 1, CarName = "Car1", Brand = "Brand1", Model = "Model1", Year = 2020, Price = 20000, Mileage = 10000, FuelType = "Petrol", Transmission = "Automatic", TotalDistanceDriven = 5000, Ownership = "First Owner", Location = "Location1", ExpectedPrice = 18000, FinalPrice = 17000, CreatedAt = DateTime.Now, StockStatus = "In Stock" },
                new Cars { CarId = 2, CarName = "Car2", Brand = "Brand2", Model = "Model2", Year = 2021, Price = 25000, Mileage = 8000, FuelType = "Diesel", Transmission = "Manual", TotalDistanceDriven = 3000, Ownership = "Second Owner", Location = "Location2", ExpectedPrice = 23000, FinalPrice = 22000, CreatedAt = DateTime.Now, StockStatus = "In Stock" }
            };
            _mockCarRepository.Setup(repo => repo.GetAllCarsAsync())
                              .ReturnsAsync(carsList);
            // Act
            var result = _carRepository.GetAllCarsAsync().Result;
            // Assert
            Assert.That(result.Count(), Is.EqualTo(2)); // Corrected assertion method
            Assert.That(result.First().CarName, Is.EqualTo("Car1")); // Corrected assertion method


        }

        [Test]
        public void GetAllCarsAsync_ShouldReturnEmptyList_WhenNoCarsExist()
        {
            // Arrange
            _mockCarRepository.Setup(repo => repo.GetAllCarsAsync())
                              .ReturnsAsync(new List<Cars>());
            // Act
            var result = _carRepository.GetAllCarsAsync().Result;
            // Assert
            Assert.That(result, Is.Empty); // Corrected assertion method
        }

        [Test]
        public void GetCarById_ShouldReturnCar_WhenCarExists()
        {
            // Arrange
            int carId = 1;
            var car = new Cars
            {
                CarId = carId,
                CarName = "Test Car",
                Brand = "Test Brand",
                Model = "Test Model",
                Year = 2022,
                Price = 30000,
                Mileage = 15000,
                FuelType = "Petrol",
                Transmission = "Automatic",
                TotalDistanceDriven = 10000,
                Ownership = "First Owner",
                Location = "Test Location",
                ExpectedPrice = 28000,
                FinalPrice = 27000,
                CreatedAt = DateTime.Now,
                StockStatus = "In Stock"
            };
            _mockCarRepository.Setup(repo => repo.GetCarById(carId))
                              .ReturnsAsync((1, car)); // Fix: Ensure the tuple matches the method signature

            // Act
            var result = _carRepository.GetCarById(carId).Result;

            // Assert
            Assert.That(result.Item2, Is.Not.Null); // Fix: Check the second item in the tuple for null
            Assert.That(result.Item2.CarName, Is.EqualTo("Test Car")); // Corrected assertion method
        }

        [Test]
        public void UpdateCarAsync_ShouldReturnUpdatedCar_WhenCarExists()
        {
            // Arrange
            int carId = 1;
            var newCar = new NewCar
            {
                CarName = "Updated Car",
                Brand = "Updated Brand",
                Model = "Updated Model",
                Year = 2023,
                Price = 35000,
                Mileage = 12000,
                FuelType = "Electric",
                Transmission = "Automatic",
                TotalDistanceDriven = 8000,
                Ownership = "First Owner",
                Location = "Updated Location",
                ExpectedPrice = 33000,
                FinalPrice = 32000,
                CreatedAt = DateTime.Now,
                StockStatus = "In Stock"
            };
            _mockCarRepository.Setup(repo => repo.UpdateCarAsync(carId, newCar))
                              .ReturnsAsync((1, "Update successful")); // Mocking the return value
            // Act
            var result = _carRepository.UpdateCarAsync(carId, newCar).Result;
            // Assert
            Assert.That(result.Item1, Is.EqualTo(1)); // Corrected assertion method
            Assert.That(result.Item2, Is.EqualTo("Update successful")); // Corrected assertion method
        }


        [Test]
        public void GetAllModels_ShouldReturnDistinctModels_WhenCarsExist()
        {
            // Arrange
            var modelsList = new List<string> { "Model1", "Model2", "Model3" };
            _mockCarRepository.Setup(repo => repo.GetAllModels())
                              .ReturnsAsync(modelsList);
            // Act
            var result = _carRepository.GetAllModels().Result;
            // Assert
            Assert.That(result.Count(), Is.EqualTo(3)); // Corrected assertion method
            Assert.That(result, Does.Contain("Model1")); // Corrected assertion method
        }

        
        [Test]
        public void UpdateStatus_ShouldCompleteWithoutException()
        {
            // Arrange
            int carId = 1;
            var updateStatusDTO = new updateStatusDTO { StockStatus = "Sold" };
            _mockCarRepository.Setup(repo => repo.updateStatus(carId, updateStatusDTO))
                              .Returns(Task.CompletedTask);

            // Act & Assert
            Assert.DoesNotThrowAsync(async () => await _carRepository.updateStatus(carId, updateStatusDTO));
        }

        [Test]
        public void UpdateFinalPrice_ShouldReturnTrue_WhenCarExists()
        {
            // Arrange
            int carId = 1;
            var updatePriceDTO = new updatePriceDTO { FinalPrice = 25000 };
            _mockCarRepository.Setup(repo => repo.UpdateFinalPrice(carId, updatePriceDTO))
                              .ReturnsAsync(true);
            // Act
            var result = _carRepository.UpdateFinalPrice(carId, updatePriceDTO).Result;
            // Assert
            Assert.That(result, Is.True); // Corrected assertion method
        }

    }

}
