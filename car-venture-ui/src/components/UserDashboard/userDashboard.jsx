import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
} from "@mui/material";
import axios from "axios";
import { motion } from "framer-motion";
import { CircularProgress } from "@mui/material";

import FilterSidebar from "./FilterSidebar";
import CarList from "./CarList";
import CarDetails from "./cardetails";
import TestDriveForm from "./testdriveform";

import { fetchCars } from "../../Services/carServices";
import { fetchCarImages } from "../../Services/carImageServices";

const UserDashboard = () => {
  const [filters, setFilters] = useState({
    price: [0, 10000000],
    model: "",
    brand: "",
    year: "",
    transmission: "",
    fuel: "",
    ownership: "",
    kilometers: [0, 200000],
  });

  const [availableModels, setAvailableModels] = useState([]);
  const [availableBrands, setAvailableBrands] = useState([]);
  const [buyCars, setBuyCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showTestDrive, setShowTestDrive] = useState(false);
  const [refresh, setRefresh] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const [loading, setLoading] = useState(true);


  const getCarsWithImages = async () => {
    setLoading(true); //loading
    try {
      const cars = await fetchCars();

      const availableCars = cars.filter(
        (car) => car.stockStatus?.toLowerCase() === "available"
      );

      const brands = Array.from(
        new Set(availableCars.map((car) => car.brand?.trim()).filter(Boolean))
      );
      setAvailableBrands(brands);

      const enrichedCars = await Promise.all(
        availableCars.map(async (car) => {
          const images = await fetchCarImages(car.carId);
          return {
            ...car,
            image:
              images.find((img) => img.viewType === "Front")?.imageUrl ||
              images[0]?.imageUrl ||
              "https://via.placeholder.com/300x160?text=No+Image",
            images,
          };
        })
      );

      setBuyCars(enrichedCars);

      const response = await axios.get(
        "https://localhost:7140/gateway/Cars/GetAllModels"
      );
      setAvailableModels(response.data);
    } catch (err) {
      console.error("Failed to fetch cars or images", err);
    } finally {
      setRefresh(false);
      setTimeout(() => {
        setLoading(false); 
      }, 200);
    }
  };

  useEffect(() => {
    getCarsWithImages();
  }, []);

  useEffect(() => {
    if (refresh) getCarsWithImages();
  }, [refresh]);

  const handleCardClick = (car) => setSelectedCar(car);
  const handleBookTestDrive = () => setShowTestDrive(true);
  const handleBack = () => setShowTestDrive(false);
  const handleBackToList = () => {
    setSelectedCar(null);
    setShowTestDrive(false);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleSliderChange = (name, newValue) => {
    setFilters({ ...filters, [name]: newValue });
  };

  const filteredBuyCars = buyCars.filter((car) => {
    const carNameMatch = car.carName
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase().trim());

    const inPriceRange =
      car.price >= filters.price[0] && car.price <= filters.price[1];

    const kmRaw = car.totalDistanceDriven?.toString() || "0";
    const kmCleaned = kmRaw.replace(/[^\d]/g, "");
    const kmNumber = parseInt(kmCleaned, 10);
    const inKmRange =
      kmNumber >= filters.kilometers[0] &&
      kmNumber <= filters.kilometers[1];

    const matchModel = filters.model
      ? car.model?.toLowerCase() === filters.model.toLowerCase()
      : true;

    const matchBrand = filters.brand
      ? car.brand?.toLowerCase() === filters.brand.toLowerCase()
      : true;

    const matchYear = filters.year
      ? car.year >= parseInt(filters.year)
      : true;
    const matchTransmission = filters.transmission
      ? car.transmission?.toLowerCase() ===
        filters.transmission.toLowerCase()
      : true;
    const matchFuel = filters.fuel
      ? car.fuelType?.toLowerCase().trim() ===
        filters.fuel.toLowerCase().trim()
      : true;
    const matchOwnership = filters.ownership
      ? car.ownership?.toLowerCase() === filters.ownership.toLowerCase()
      : true;

    return (
      inPriceRange &&
      inKmRange &&
      matchModel &&
      matchBrand &&
      matchYear &&
      matchTransmission &&
      matchFuel &&
      matchOwnership &&
      carNameMatch
    );
  });

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <FilterSidebar
        filters={filters}
        availableModels={availableModels}
        availableBrands={availableBrands}
        handleFilterChange={handleFilterChange}
        handleSliderChange={handleSliderChange}
      />

      <Box sx={{ flex: 1, p: 4 }}>
        {selectedCar ? (
          showTestDrive ? (
            <TestDriveForm carName={selectedCar.name} onBack={handleBack} />
          ) : (
            <CarDetails
              car={selectedCar}
              onBack={handleBackToList}
              onBookTestDrive={handleBookTestDrive}
              refreshCars={getCarsWithImages}
              setRefresh={setRefresh}
            />
          )
        ) : (
          <>
            {/* Always-visible title and search bar */}
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              mb={3}
              gap={2}
            >
              <Typography
                variant="h5"
                fontWeight="bold"
                gutterBottom
                sx={{ flexGrow: 1, minWidth: "200px" }}
              >
                Browse Available Cars
              </Typography>

              <TextField
                placeholder="Search by Car Name"
                variant="outlined"
                fullWidth
                size="medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{
                  maxWidth: "400px",
                  backgroundColor: "#fff",
                  borderRadius: "30px",
                  boxShadow: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: "30px",
                    pl: 1,
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <Box
                      sx={{
                        pl: 1,
                        pr: 1,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <img
                        src="https://cdn-icons-png.flaticon.com/512/622/622669.png"
                        alt="search"
                        width={20}
                        style={{ opacity: 0.6, marginRight: "8px" }}
                      />
                    </Box>
                  ),
                }}
              />
            </Box>
              {
                loading ? (
                  <Box
                    sx={{
                      height: "60vh",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <CircularProgress size={50} thickness={4} color="black" />
                    <Typography variant="h6" sx={{ mt: 2 }}>
                      Loading cars...
                    </Typography>
                  </Box>
                ) :filteredBuyCars.length > 0 ? (
                  <CarList
                    cars={filteredBuyCars}
                    activeTab="buy"
                    handleCardClick={handleCardClick}
                    handleOpenDialog={() => {}}
                    handleDeleteCar={() => {}}
                    setRefresh={setRefresh}
                  />
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Box sx={{ textAlign: "center", mt: 8 }}>
                      <img
                        src="https://cdn-icons-png.flaticon.com/512/2748/2748558.png"
                        alt="No cars"
                        width="150"
                        style={{ opacity: 0.6 }}
                      />
                      <Typography variant="h6" mt={2}>
                        No cars found matching your filters.
                      </Typography>
                    </Box>
                  </motion.div>
                )
              }

          </>
        )}
      </Box>
    </Box>
  );
};

export default UserDashboard;
