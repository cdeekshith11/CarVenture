import React, { useEffect, useState } from "react";
import {
  Typography, Card, CardContent, Grid, CardMedia,
  Button, Box, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Snackbar, Alert, AlertTitle
} from "@mui/material";
import { useSelector } from "react-redux";
import SellRequestCarDetails from "./sellrequestCardetails";
import transactionService from "../../../Services/transactionService";
import { fetchCars } from "../../../Services/carServices";
import { fetchCarImages } from "../../../Services/carImageServices";
import { updateCarStatus } from "../../../Services/adminServices";

const SellRequestedCars = () => {
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [reviewText, setReviewText] = useState("");
  const [rejectedCar, setRejectedCar] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const token = useSelector((state) => state.auth.token);

  const handleReject = (car) => {
    setRejectedCar(car);
    setDialogOpen(true);
  };

  const handleDialogSubmit = () => {
    if (rejectedCar) {
      handleStatusChange(rejectedCar.carId, "rejected", reviewText);
    }
    setDialogOpen(false);
    setReviewText("");
    setRejectedCar(null);
  };

  const handleDialogCancel = () => {
    setDialogOpen(false);
    setReviewText("");
    setRejectedCar(null);
  };

  const fetchRequestedCars = async () => {
    try {
      const fetchedCars = await fetchCars();
      const requestedCars = fetchedCars.filter(
        (car) => car.stockStatus?.toLowerCase() === "requested"
      );
      const carsWithImages = await Promise.all(
        requestedCars.map(async (car) => {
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
      console.error("Failed to fetch requested cars or images", error);
      setErrorMessage("Failed to fetch cars.");
    }
  };

  useEffect(() => {
    fetchRequestedCars();
  }, []);

  const handleStatusChange = async (carId, status, reviewText = "") => {
    try {
      const newStatus = status === "accepted" ? "available" : "rejected";
      await updateCarStatus(carId, newStatus);

      const transaction = await transactionService.getSellTransactionByCarId(carId, token);
      const transactionStatus = status === "accepted" ? "listed" : "fail";

      const updateData = {
        transactionStatus,
        transactionTime: new Date().toISOString(),
      };

      await transactionService.updateTransaction(
        transaction.transactionId,
        updateData,
        token
      );

      if (status === "rejected" && reviewText.trim().length > 0) {
        await transactionService.updateReviewAndRating(
          transaction.transactionId,
          {
            review: reviewText,
            rating: 0,
          },
          token
        );
      }

      setSuccessMessage(`Car submission has been marked as ${newStatus}`);
      setSelectedCar(null);
      fetchRequestedCars();
    } catch (err) {
      console.error("Failed to update car status:", err);
      setErrorMessage("Failed to reject car");
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Sell Requested Cars
      </Typography>

      {selectedCar ? (
        <SellRequestCarDetails
          car={selectedCar}
          onBack={() => setSelectedCar(null)}
          onStatusChange={handleStatusChange}
          onReject={handleReject}
        />
      ) : (
        <Grid container spacing={2}>
          {cars.length === 0 ? (
            <Box sx={{ height: "300px", width: "100%", alignItems: "center" }}>
              <Typography textAlign="center" sx={{ ml: 2, fontSize: "1.2rem" }}>
                No Sell Requested Cars !!!
              </Typography>
            </Box>
          ) : (
            cars.map((car) => (
              <Grid item width={"320px"} xs={12} sm={6} md={4} key={car.carId}>
                <Card
                  sx={{ position: "relative", borderRadius: 2, cursor: "pointer" }}
                  onClick={() => setSelectedCar(car)}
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
                      {car.totalDistanceDriven.toLocaleString('en-IN')} km • {car.fuelType} •{" "}
                      {car.transmission} • {car.location}
                    </Typography>
                    <Typography sx={{ mt: 1.2 }} fontWeight={600} color="#5e17eb">
                      ₹{car.expectedPrice.toLocaleString('en-IN')}
                    </Typography>
                    <Typography fontSize="0.8rem" color="green">
                      EMI starts from ₹{Math.round((car.expectedPrice / 60)).toLocaleString('en-IN')}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))
          )}
        </Grid>
      )}

      <Dialog open={dialogOpen} onClose={handleDialogCancel}>
        <DialogTitle>Rejection Reason</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Enter rejection reason"
            type="text"
            fullWidth
            multiline
            rows={4}
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogCancel}>Cancel</Button>
          <Button
            onClick={handleDialogSubmit}
            variant="contained"
            color="error"
            disabled={reviewText.trim().length === 0}
          >
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for success */}
      <Snackbar
        open={!!successMessage}
        autoHideDuration={4000}
        onClose={() => setSuccessMessage("")}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity="success" onClose={() => setSuccessMessage("")}>
          <AlertTitle>Success</AlertTitle>
          {successMessage}
        </Alert>
      </Snackbar>

      {/* Snackbar for error */}
      <Snackbar
        open={!!errorMessage}
        autoHideDuration={4000}
        onClose={() => setErrorMessage("")}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity="error" onClose={() => setErrorMessage("")}>
          <AlertTitle>Error</AlertTitle>
          {errorMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default SellRequestedCars;
