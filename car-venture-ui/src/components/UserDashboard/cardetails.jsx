import React, { useState } from "react";
import {
  Box, // Add this import
  Typography,
  Button,
  Grid,
  CardMedia,
  Chip,
  Stack,
  Divider
} from "@mui/material";
import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import { storeCarId } from "../../appstate/appthunk/carThunk";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import PaymentGateway from "./paymentGateway"; // Case-sensitive import
import { Tooltip } from "@mui/material";

import { useEffect } from "react";
import { getTestDrivesByUserId } from "../../Services/testdriveServices";
import transactionService from "../../Services/transactionService";

const CarDetails = ({ car, onBack, onBookTestDrive, refreshCars, setRefresh }) => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(car.image);
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const [paymentOpen, setPaymentOpen] = useState(false);


  //getting user id
  const userId = useSelector((state) => state.auth.userId);
  const token = useSelector((state) => state.auth.token);

  // to disable the test and buy button 
  const [testDriveDisabled, setTestDriveDisabled] = useState(false);
  const [bookButtonDisabled, setBookButtonDisabled] = useState(false);
  const [disableReason, setDisableReason] = useState("");
  const [bookDisableReason, setBookDisableReason] = useState("");



  const handleBookTestDrive = () => {
    if (!isAuthenticated) {
      navigate('/login');
    }
    dispatch(storeCarId(car.carId));
    onBookTestDrive();
  };

  const handleBookCar = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setPaymentOpen(true);
  };

  const handlePaymentSuccess = () => {
    setPaymentOpen(false);
    // Refresh the car list in UserDashboard
    if (setRefresh) setRefresh(true);

    // Go back to the list view (exits CarDetails)
    onBack();
  };

  // to disable the buttons
  useEffect(() => {
    const fetchUserData = async () => {
      if (!userId || !car?.carId) return;

      try {
        // Get sell transaction for this car
        const sellTransaction = await transactionService.getSellTransactionByCarId(
          car.carId,
          token
        );

        const isSeller = sellTransaction?.userId === userId;

        if (isSeller) {
          // Seller cannot book test drive
          setTestDriveDisabled(true);
          setDisableReason("Sellers cannot book test drives for their own cars.");
          setBookButtonDisabled(true); // Also disable BOOK NOW button
          setBookDisableReason("Sellers cannot purchase their own cars.");
          return;
        }

        // If not seller, check if they already booked a test drive
        const userTestDrives = await getTestDrivesByUserId(userId);
        const hasBookedTestDrive = userTestDrives.some(
          (drive) => drive.carId === car.carId
        );

        if (hasBookedTestDrive) {
          setTestDriveDisabled(true);
          setDisableReason("You have already booked a test drive for this car.");
        }

      } catch (error) {
        console.error("Error validating restrictions:", error);
      }
    };

    fetchUserData();
  }, [userId, car?.carId]);


  return (
    <Box sx={{ mt: 4 }}>
      <Button variant="outlined" onClick={onBack} sx={{ mb: 2 }}>
        ← Back
      </Button>

      <Grid container spacing={3}>
        {/* Left: Main Image and Thumbnails */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0.7, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <CardMedia
              component="img"
              height="350"
              image={selectedImage}
              alt={car.carName}
              sx={{ borderRadius: 2, mb: 2 }}
            />
          </motion.div>

          {/* Thumbnails */}
          <Grid container spacing={1}>
            {(car.images || []).map((imgObj, idx) => {
              const imgUrl = imgObj.imageUrl || imgObj;
              return (
                <Grid item key={idx} xs={3}>
                  <CardMedia
                    component="img"
                    height="70"
                    image={imgUrl}
                    alt={`thumb-${idx}`}
                    onClick={() => setSelectedImage(imgUrl)}
                    sx={{
                      borderRadius: 1,
                      cursor: "pointer",
                      border: imgUrl === selectedImage ? "2px solid #5e17eb" : "1px solid #ddd",
                    }}
                  />
                </Grid>
              );
            })}
          </Grid>
        </Grid>

        {/* Right: Car Details */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            {car.carName}
          </Typography>
          <Stack direction="row" spacing={1} mb={2}>
            <Chip label="Standard warranty included" color="success" />
            <Chip label="RC Transfer included" color="primary" />
          </Stack>

          <Typography variant="h6" color="primary" fontWeight="bold">
            ₹{car.expectedPrice.toLocaleString('en-IN')}
          </Typography>
          <Typography variant="body2" color="green" gutterBottom>
            EMI starts at ₹{Math.round((car.price / 60)).toLocaleString('en-IN')}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Stack spacing={1}>
            <Typography>Model: <strong>{car.model}</strong></Typography>
            <Typography>Brand: <strong>{car.brand}</strong></Typography>
            <Typography>Ownership: <strong>{car.ownership}</strong></Typography>
            <Typography>Year: <strong>{car.year}</strong></Typography>
            <Typography>Mileage: <strong>{car.mileage} Kmpl</strong></Typography>
            <Typography>Kilometers Driven: <strong>{car.totalDistanceDriven.toLocaleString('en-IN')} Km</strong></Typography>
            <Typography>Fuel Type: <strong>{car.fuelType}</strong></Typography>
            <Typography>Transmission: <strong>{car.transmission}</strong></Typography>
            <Typography>Location: <strong>{car.location}</strong></Typography>
          </Stack>

          {/* <Stack direction="row" spacing={2} mt={4}>
            <Button variant="contained" color="secondary" onClick={handleBookTestDrive}>
              FREE TEST DRIVE
            </Button>
            <Button variant="outlined" onClick={handleBookCar}>
              BOOK NOW
            </Button>
          </Stack> */}

          <Stack direction="row" spacing={2} mt={4}>
            <Tooltip title={testDriveDisabled ? disableReason : ""}>
              <span>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={handleBookTestDrive}
                  disabled={testDriveDisabled}
                >
                  FREE TEST DRIVE
                </Button>
              </span>
            </Tooltip>

            <Tooltip title={bookButtonDisabled ? bookDisableReason : ""}>
              <span>
                <Button
                  variant="outlined"
                  onClick={handleBookCar}
                  disabled={bookButtonDisabled}
                >
                  BOOK NOW
                </Button>
              </span>
            </Tooltip>


          </Stack>
        </Grid>
      </Grid>

      <PaymentGateway
        open={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        onSuccess={handlePaymentSuccess}
        amount={car.price}
        car={car}
        setRefresh={setRefresh}
      />
    </Box>
  );
};

export default CarDetails;