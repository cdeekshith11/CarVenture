import React, { useEffect, useState } from "react";
import {
  Typography,
  Card,
  CardContent,
  Grid,
  CardMedia,
  IconButton,
  Box,
} from "@mui/material";
import { fetchCars } from "../../../Services/carServices";
import { fetchCarImages } from "../../../Services/carImageServices";
import AdminCarDetails from "../carList/adminCarDetails"; 

const AvailableCars = () => {
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);

  useEffect(() => {
    const getCarsWithImages = async () => {
      try {
        const fetchedCars = await fetchCars();

        const availableCars = fetchedCars.filter(
          (car) => car.stockStatus?.toLowerCase() === "available"
        );

        const carsWithImages = await Promise.all(
          availableCars.map(async (car) => {
            const images = await fetchCarImages(car.carId);

            return {
              ...car,
              image:
                images.find((img) => img.viewType === "Front")?.imageUrl ||
                (images.length > 0
                  ? images[0].imageUrl
                  : "https://via.placeholder.com/300x160?text=No+Image"),
              images,
            };
          })
        );

        setCars(carsWithImages);
      } catch (error) {
        console.error("Failed to fetch cars or images", error);
      }
    };

    getCarsWithImages();
  }, []);

  //  Optional: wire up with your form/dialog
  const handleEditCar = (car) => {
    alert(`Edit car clicked: ${car.carName}`);
    // Open edit dialog or form here
  };

  const handleDeleteCar = async (carId) => {
    const confirm = window.confirm("Are you sure you want to delete this car?");
    if (!confirm) return;

    try {
      // TODO: Replace with actual API call
      alert(`Car with ID ${carId} would be deleted.`);
      // Example: await deleteCar(carId);
      setCars((prev) => prev.filter((car) => car.carId !== carId));
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  const handleCardClick = (car) => {
    setSelectedCar(car);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Available Cars List
      </Typography>

      {selectedCar ? (
        <AdminCarDetails
          car={selectedCar}
          onBack={() => setSelectedCar(null)}
          onEdit={handleEditCar}
          onDelete={handleDeleteCar}
        />
      ) : (
        <Grid container spacing={2}>
          {cars.map((car) => (
            <Grid item width={"350px"} xs={12} sm={6} md={4} key={car.carId}>
              <Card
                sx={{
                  position: "relative",
                  borderRadius: 2,
                  cursor: "pointer",
                }}
                onClick={() => handleCardClick(car)}
              >
                <CardMedia
                  component="img"
                  height="160"
                  image={car.image}
                  alt={car.carName}
                />
                <CardContent>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {car.carName}
                  </Typography>
                  <Typography color="text.secondary" fontSize="0.9rem">
                    {car.totalDistanceDriven.toLocaleString('en-IN')}km • {car.fuelType} •{" "}
                    {car.transmission} • {car.location}
                  </Typography>
                  <Typography
                    sx={{ mt: 1.2 }}
                    fontWeight={600}
                    color="#5e17eb"
                  >
                    ₹{car.expectedPrice.toLocaleString('en-IN')}
                  </Typography>
                  <Typography fontSize="0.8rem" color="green">
                    EMI starts from ₹{Math.round((car.expectedPrice / 60)).toLocaleString('en-IN')}
                 
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default AvailableCars;

