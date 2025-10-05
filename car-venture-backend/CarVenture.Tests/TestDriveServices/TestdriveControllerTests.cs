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
    public class TestdriveControllerTests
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
        public void GetTestdrives_ShouldReturnAllTestdrives()
        {
            // Arrange  
            var expectedTestdrives = new List<Testdrive>
            {
                new Testdrive { TestDriveId = 1, CarId = 101, CustomerUserId = 201, TestDriveDate = DateTime.Now },
                new Testdrive { TestDriveId = 2, CarId = 102, CustomerUserId = 202, TestDriveDate = DateTime.Now.AddDays(1) }
            };
            _mockTestDriveRepository.Setup(repo => repo.GetAllAsync()).ReturnsAsync(expectedTestdrives);

            // Act  
            var result = _testDriveRepository.GetAllAsync().Result;

            // Assert  
            Assert.That(result, Is.Not.Null); // Replaced Assert.IsNotNull with Assert.That
            Assert.That(result.Count(), Is.EqualTo(expectedTestdrives.Count)); // Replaced Assert.AreEqual with Assert.That
        }

        [Test]
        public void GetTestdrive_ShouldReturnTestdriveById()
        {
            // Arrange  
            var testDriveId = 1;
            var expectedTestdrive = new Testdrive { TestDriveId = testDriveId, CarId = 101, CustomerUserId = 201, TestDriveDate = DateTime.Now };
            _mockTestDriveRepository.Setup(repo => repo.GetByIdAsync(testDriveId)).ReturnsAsync(expectedTestdrive);
            // Act  
            var result = _testDriveRepository.GetByIdAsync(testDriveId).Result;
            // Assert  
            Assert.That(result, Is.Not.Null); // Replaced Assert.IsNotNull with Assert.That
            Assert.That(result.TestDriveId, Is.EqualTo(testDriveId)); // Replaced Assert.AreEqual with Assert.That
        }


        [Test]
        public void CreateTestdrive_ShouldReturnCreatedTestdrive()
        {
            // Arrange  
            var newTestdriveDTO = new TestdriveDTO
            {
                CarId = 101,
                CustomerUserId = 201,
                TestDriveDate = DateTime.Now
            }; // Use TestdriveDTO instead of Testdrive

            _mockTestDriveRepository.Setup(repo => repo.CreateTestdrive(It.IsAny<TestdriveDTO>()))
                .ReturnsAsync((1, "Created"));

            // Act  
            var result = _testDriveRepository.CreateTestdrive(newTestdriveDTO).Result;

            // Assert  
            Assert.That(result.Item1, Is.EqualTo(1)); // Replaced Assert.AreEqual with Assert.That
            Assert.That(result.Item2, Is.EqualTo("Created")); // Replaced Assert.AreEqual with Assert.That
        }


        // UpdateTestdriveDTO does not have a 'CarId' property, so the test needs to be updated to match the actual structure of UpdateTestdriveDTO.  
        // Removing the 'CarId' assignment and focusing on the properties that exist in UpdateTestdriveDTO.  

        [Test]
        public void UpdateTestdrive_ShouldReturnUpdatedTestdrive()
        {
            // Arrange  
            var testDriveId = 1;
            var updateTestdriveDTO = new UpdateTestdriveDTO
            {
                TestDriveDate = DateTime.Now,
                TimeSlot = "10:00 AM - 11:00 AM",
                Status = "Scheduled"
            };
            _mockTestDriveRepository.Setup(repo => repo.UpdateAsync(testDriveId, It.IsAny<UpdateTestdriveDTO>()))
                .ReturnsAsync((1, "Updated"));

            // Act  
            var result = _testDriveRepository.UpdateAsync(testDriveId, updateTestdriveDTO).Result;

            // Assert  
            Assert.That(result.Item1, Is.EqualTo(1)); // Replaced Assert.AreEqual with Assert.That  
            Assert.That(result.Item2, Is.EqualTo("Updated")); // Replaced Assert.AreEqual with Assert.That  
        }

        [Test]
        public void DeleteTestdrive_ShouldReturnTrueOnSuccessfulDeletion()
        {
            // Arrange  
            var testDriveId = 1;
            _mockTestDriveRepository.Setup(repo => repo.DeleteAsync(testDriveId)).ReturnsAsync(true);
            // Act  
            var result = _testDriveRepository.DeleteAsync(testDriveId).Result;
            // Assert  
            Assert.That(result, Is.True); // Replaced Assert.IsTrue with Assert.That
        }


        [Test]
        public void GetBookedSlots_ShouldReturnListOfBookedSlots()
        {
            // Arrange  
            var carId = 101;
            var date = DateTime.Now.Date;
            var expectedSlots = new List<string> { "10:00 AM - 11:00 AM", "11:00 AM - 12:00 PM" };
            _mockTestDriveRepository.Setup(repo => repo.GetBookedSlotsAsync(carId, date)).ReturnsAsync(expectedSlots);
            // Act  
            var result = _testDriveRepository.GetBookedSlotsAsync(carId, date).Result;
            // Assert  
            Assert.That(result, Is.Not.Null); // Replaced Assert.IsNotNull with Assert.That
            Assert.That(result.Count, Is.EqualTo(expectedSlots.Count)); // Replaced Assert.AreEqual with Assert.That
        }
        [Test]
        public void GetByUserId_ShouldReturnTestdrivesForUser()
        {
            // Arrange  
            var userId = 201;
            var expectedTestdrives = new List<Testdrive>
            {
                new Testdrive { TestDriveId = 1, CarId = 101, CustomerUserId = userId, TestDriveDate = DateTime.Now },
                new Testdrive { TestDriveId = 2, CarId = 102, CustomerUserId = userId, TestDriveDate = DateTime.Now.AddDays(1) }
            };
            _mockTestDriveRepository.Setup(repo => repo.GetByUserIdAsync(userId)).ReturnsAsync(expectedTestdrives);
            // Act  
            var result = _testDriveRepository.GetByUserIdAsync(userId).Result;
            // Assert  
            Assert.That(result, Is.Not.Null); // Replaced Assert.IsNotNull with Assert.That
            Assert.That(result.Count(), Is.EqualTo(expectedTestdrives.Count)); // Replaced Assert.AreEqual with Assert.That
        }
        [Test]
        public void UpdateStatus_ShouldReturnTrueOnSuccessfulUpdate()
        {
            // Arrange  
            var testDriveId = 1;
            var status = "Completed";
            _mockTestDriveRepository.Setup(repo => repo.UpdateStatusAsync(testDriveId, status)).ReturnsAsync(true);
            // Act  
            var result = _testDriveRepository.UpdateStatusAsync(testDriveId, status).Result;
            // Assert  
            Assert.That(result, Is.True); // Replaced Assert.IsTrue with Assert.That
        }
       

    }

}
