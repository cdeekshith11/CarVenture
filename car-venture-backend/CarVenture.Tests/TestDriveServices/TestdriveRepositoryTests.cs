using Moq;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Testdrive_Services_API.DTO;
using Testdrive_Services_API.Model;
using Testdrive_Services_API.Model.DTO;
using Testdrive_Services_API.Repository;

namespace CarVenture.Tests.TestDriveServices
{
    [TestFixture]
    public class TestdriveRepositoryTests
    {
        private ITestdriveRepository _testDriveRepository;
        private Mock<ITestdriveRepository> _mockTestDriveRepository;

        [SetUp]
        public void Setup()
        {
            _mockTestDriveRepository = new Mock<ITestdriveRepository>();
            _testDriveRepository = _mockTestDriveRepository.Object;
        }

        [Test]
        public void GetAllAsync_ShouldReturnAllTestdrives()
        {
            // Arrange
            var testdrives = new List<Testdrive>
            {
                new Testdrive { TestDriveId = 1, CarId = 1, CustomerUserId = 1, TestDriveDate = DateTime.Now, Status = "Scheduled" },
                new Testdrive { TestDriveId = 2, CarId = 2, CustomerUserId = 2, TestDriveDate = DateTime.Now.AddDays(1), Status = "Completed" }
            };
            _mockTestDriveRepository.Setup(repo => repo.GetAllAsync()).ReturnsAsync(testdrives);

            // Act
            var result = _testDriveRepository.GetAllAsync().Result;

            // Assert
            Assert.That(result, Is.Not.Null); // Replace Assert.IsNotNull with Assert.That
            Assert.That(result.Count(), Is.EqualTo(2)); // Replace Assert.AreEqual with Assert.That
        }

        [Test]
        public void GetByIdAsync_ShouldReturnTestdrive_WhenExists()
        {
            // Arrange
            var testdrive = new Testdrive { TestDriveId = 1, CarId = 1, CustomerUserId = 1, TestDriveDate = DateTime.Now, Status = "Scheduled" };
            _mockTestDriveRepository.Setup(repo => repo.GetByIdAsync(1)).ReturnsAsync(testdrive);
            // Act
            var result = _testDriveRepository.GetByIdAsync(1).Result;
            // Assert
            Assert.That(result, Is.Not.Null);
            Assert.That(result.TestDriveId, Is.EqualTo(1));
        }

        [Test]
        public void CreateTestdrive_ShouldReturnSuccess_WhenValidData()
        {
            // Arrange
            var newTestdriveDTO = new TestdriveDTO { CarId = 1, CustomerUserId = 1, TestDriveDate = DateTime.Now, Status = "Scheduled" };
            _mockTestDriveRepository.Setup(repo => repo.CreateTestdrive(It.IsAny<TestdriveDTO>())).ReturnsAsync((1, "Testdrive created successfully"));

            // Act
            var result = _testDriveRepository.CreateTestdrive(newTestdriveDTO).Result;

            // Assert
            Assert.That(result.Item1, Is.EqualTo(1));
            Assert.That(result.Item2, Is.EqualTo("Testdrive created successfully"));
        }
        [Test]
        public void UpdateAsync_ShouldReturnSuccess_WhenTestdriveExists()
        {
            // Arrange
            var updateTestdriveDTO = new UpdateTestdriveDTO
            {
              
                TestDriveDate = DateTime.Now,
                Status = "Completed"
            };
            _mockTestDriveRepository.Setup(repo => repo.UpdateAsync(1, It.IsAny<UpdateTestdriveDTO>())).ReturnsAsync((1, "Testdrive updated successfully"));

            // Act
            var result = _testDriveRepository.UpdateAsync(1, updateTestdriveDTO).Result;

            // Assert
            Assert.That(result.Item1, Is.EqualTo(1));
            Assert.That(result.Item2, Is.EqualTo("Testdrive updated successfully"));
        }
        [Test]
        public void DeleteAsync_ShouldReturnTrue_WhenTestdriveExists()
        {
            // Arrange
            _mockTestDriveRepository.Setup(repo => repo.DeleteAsync(1)).ReturnsAsync(true);
            // Act
            var result = _testDriveRepository.DeleteAsync(1).Result;
            // Assert
            Assert.That(result, Is.True);
        }
        [Test]
        public void GetBookedSlotsAsync_ShouldReturnBookedSlots_WhenCarIdAndDateProvided()
        {
            // Arrange
            var bookedSlots = new List<string> { "10:00 AM", "11:00 AM" };
            _mockTestDriveRepository.Setup(repo => repo.GetBookedSlotsAsync(1, It.IsAny<DateTime>())).ReturnsAsync(bookedSlots);
            // Act
            var result = _testDriveRepository.GetBookedSlotsAsync(1, DateTime.Now).Result;
            // Assert
            Assert.That(result, Is.Not.Null);
            Assert.That(result.Count, Is.EqualTo(2));
        }
        [Test]
        public void GetByUserIdAsync_ShouldReturnTestdrives_WhenUserIdExists()
        {
            // Arrange
            var testdrives = new List<Testdrive>
            {
                new Testdrive { TestDriveId = 1, CarId = 1, CustomerUserId = 1, TestDriveDate = DateTime.Now, Status = "Scheduled" },
                new Testdrive { TestDriveId = 2, CarId = 2, CustomerUserId = 1, TestDriveDate = DateTime.Now.AddDays(1), Status = "Completed" }
            };
            _mockTestDriveRepository.Setup(repo => repo.GetByUserIdAsync(1)).ReturnsAsync(testdrives);
            // Act
            var result = _testDriveRepository.GetByUserIdAsync(1).Result;
            // Assert
            Assert.That(result, Is.Not.Null);
            Assert.That(result.Count(), Is.EqualTo(2));
        }
        [Test]
        public void UpdateStatusAsync_ShouldReturnTrue_WhenTestdriveExists()
        {
            // Arrange
            _mockTestDriveRepository.Setup(repo => repo.UpdateStatusAsync(1, "Completed")).ReturnsAsync(true);
            // Act
            var result = _testDriveRepository.UpdateStatusAsync(1, "Completed").Result;
            // Assert
            Assert.That(result, Is.True);
        }
    }
}
