using CarsImage_Services_API.Models.DTO;
using CarsImage_Services_API.Repository;
using Moq;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CarVenture.Tests.CarImageServices
{
    [TestFixture]
    public class CarImageControllerTests
    {
        private ICarImageRepository _carImageRepository;
        private Mock<ICarImageRepository> _mockCarImageRepository;
        [SetUp]
        public void Setup()
        {
            _mockCarImageRepository = new Mock<ICarImageRepository>();
            _carImageRepository = _mockCarImageRepository.Object;
        }
        [Test]
        public void CreateImage()
        {
            // Arrange
            var newCarImage = new NewCarImage
            {
                CarId = 1,
                ImageUrl = "http://example.com/image.jpg"
            };
            _mockCarImageRepository.Setup(repo => repo.CreateImage(newCarImage))
                                   .ReturnsAsync((1, "Success")); // Mocking the return value
            // Act
            var result = _carImageRepository.CreateImage(newCarImage).Result;
            // Assert
            Assert.That(result.Item1, Is.EqualTo(1)); // Corrected assertion method
            Assert.That(result.Item2, Is.EqualTo("Success")); // Corrected assertion method
        }

        [Test]
        public void GetCarImageByID()
        {
            // Arrange
            int imageId = 1;
            string expectedImageUrl = "http://example.com/image.jpg";
            _mockCarImageRepository.Setup(repo => repo.GetImageById(imageId))
                                   .ReturnsAsync(expectedImageUrl); // Mocking the return value
            // Act
            var result = _carImageRepository.GetImageById(imageId).Result;
            // Assert
            Assert.That(result, Is.EqualTo(expectedImageUrl)); // Corrected assertion method
        }

        [Test]

        public void UpdateImage()
        {
            // Arrange
            int imageId = 1;
            var updateCarImage = new UpdateCarImage
            {
                ImageUrl = "http://example.com/updated_image.jpg"
            };
            _mockCarImageRepository.Setup(repo => repo.UpdateImage(imageId, updateCarImage))
                                   .ReturnsAsync((1, "Update successful")); // Mocking the return value
            // Act
            var result = _carImageRepository.UpdateImage(imageId, updateCarImage).Result;
            // Assert
            Assert.That(result.Item1, Is.EqualTo(1)); // Corrected assertion method
            Assert.That(result.Item2, Is.EqualTo("Update successful")); // Corrected assertion method

        }

        [Test]
        public void DeleteCarImage()
        {
            // Arrange
            int imageId = 1;
            _mockCarImageRepository.Setup(repo => repo.DeleteImage(imageId))
                                   .ReturnsAsync(true); // Corrected the return type to match the method signature
            // Act
            var result = _carImageRepository.DeleteImage(imageId).Result;
            // Assert
            Assert.That(result, Is.True); // Adjusted the assertion to match the boolean return type
        }



        [Test]

        public void GetImagesByCarId()
        {
            // Arrange
            int carId = 1;
            var expectedImages = new List<UpdateCarImage>
            {
                new UpdateCarImage { ImageUrl = "http://example.com/image1.jpg" },
                new UpdateCarImage { ImageUrl = "http://example.com/image2.jpg" }
            };
            _mockCarImageRepository.Setup(repo => repo.GetImageByCarID(carId))
                                   .ReturnsAsync(expectedImages); // Mocking the return value
            // Act
            var result = _carImageRepository.GetImageByCarID(carId).Result;
            // Assert
            Assert.That(result, Is.EqualTo(expectedImages)); // Corrected assertion method

        }

        [Test]
        public void GetFrontImage()
        {
            // Arrange
            int carId = 1;
            var expectedImage = new UpdateCarImage { ImageUrl = "http://example.com/front_image.jpg" };
            _mockCarImageRepository.Setup(repo => repo.GetFrontImageUrlByCarIdAsync(carId))
                                   .ReturnsAsync(expectedImage); // Mocking the return value
            // Act
            var result = _carImageRepository.GetFrontImageUrlByCarIdAsync(carId).Result;
            // Assert
            Assert.That(result, Is.EqualTo(expectedImage)); // Corrected assertion method
        }
    }



}
