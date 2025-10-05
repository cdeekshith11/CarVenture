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
    public class CarImageRepositoryTests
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

        public void DeleteImage()
        {
            // Arrange
            int imageId = 1;
            _mockCarImageRepository.Setup(repo => repo.DeleteImage(imageId))
                                   .ReturnsAsync(true); // Mocking the return value
            // Act
            var result = _carImageRepository.DeleteImage(imageId).Result;
            // Assert
            Assert.That(result, Is.True); // Corrected assertion method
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
            int imageId = 1;
            var updateCarImage = new UpdateCarImage
            {
                ImageUrl = "http://example.com/updated_image.jpg"
            };
            _mockCarImageRepository.Setup(repo => repo.UpdateImage(imageId, updateCarImage))
                                   .ReturnsAsync((1, "Success")); // Mocking the return value
            // Act
            var result = _carImageRepository.UpdateImage(imageId, updateCarImage).Result;
            // Assert
            Assert.That(result.Item1, Is.EqualTo(1)); // Corrected assertion method
            Assert.That(result.Item2, Is.EqualTo("Success")); // Corrected assertion method
        }


        [Test]
        public void GetFrontImageUrlByCarIdAsync()
        {
            // Arrange
            int carId = 1;
            var expectedImage = new UpdateCarImage
            {
                ImageUrl = "http://example.com/front_image.jpg"
            };
            _mockCarImageRepository.Setup(repo => repo.GetFrontImageUrlByCarIdAsync(carId))
                                   .ReturnsAsync(expectedImage); // Mocking the return value
            // Act
            var result = _carImageRepository.GetFrontImageUrlByCarIdAsync(carId).Result;
            // Assert
            Assert.That(result.ImageUrl, Is.EqualTo(expectedImage.ImageUrl)); // Corrected assertion method
        }

        [Test]
        public void GetImageByCarID()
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
            Assert.That(result.Count(), Is.EqualTo(expectedImages.Count)); // Corrected assertion method
        }
    }
}
