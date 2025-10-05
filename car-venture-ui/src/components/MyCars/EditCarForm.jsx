import React, { useState } from "react";
import {
  Box, Typography, TextField, Button, Grid, CircularProgress, Paper, Divider, InputAdornment,
  Snackbar, Alert, AlertTitle
} from "@mui/material";
import {
  DirectionsCar, AttachMoney, CalendarToday, Speed,
  LocationOn, Person, CloudUpload
} from "@mui/icons-material";
import { updateCar } from "../../Services/carServices";
import transactionService from "../../Services/transactionService";
import { useSelector } from "react-redux";

const EditCarForm = ({ carToEdit, onBack, onUpdateSuccess }) => {
  const token = useSelector((state) => state.auth.token);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [showErrorAlert, setShowErrorAlert] = useState(false);

  const [car, setCar] = useState({
    carId: carToEdit.carId,
    carName: carToEdit.carName || "",
    brand: carToEdit.brand || "",
    model: carToEdit.model || "",
    year: carToEdit.year || "",
    price: carToEdit.price || "",
    mileage: carToEdit.mileage || "",
    fuelType: carToEdit.fuelType || "",
    transmission: carToEdit.transmission || "",
    totalDistanceDriven: carToEdit.totalDistanceDriven || "",
    ownership: carToEdit.ownership || "",
    location: carToEdit.location || "",
    expectedPrice: carToEdit.expectedPrice || "",
    stockStatus: "requested",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCar((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const updatedCar = {
        ...car,
        Year: parseInt(car.year),
        Price: parseFloat(car.price),
        Mileage: parseFloat(car.mileage),
        TotalDistanceDriven: parseFloat(car.totalDistanceDriven),
        ExpectedPrice: parseFloat(car.expectedPrice),
      };

      await updateCar(updatedCar);

      const sellTransaction = await transactionService.getSellTransactionByCarId(car.carId, token);

      if (sellTransaction?.transactionId) {
        await transactionService.updateTransaction(
          sellTransaction.transactionId,
          {
            ...sellTransaction,
            transactionStatus: "processing",
          },
          token
        );
      }

      setShowSuccessAlert(true);
      setTimeout(() => {
        onUpdateSuccess();
      }, 1000); // Refresh list or navigate back
    } catch (error) {
      console.error("Update failed", error);
      setShowErrorAlert(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 900, mx: "auto", my: 4 }}>
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: "#2c3e50" }}>
          Edit Car Details
        </Typography>
        <Typography variant="subtitle1" color="textSecondary">
          Update the car's information
        </Typography>
      </Box>

      <Divider sx={{ mb: 4 }} />

      <Grid container spacing={3}>
        {[
          { name: "carName", label: "Car Name", icon: <DirectionsCar /> },
          { name: "brand", label: "Brand", icon: <DirectionsCar /> },
          { name: "model", label: "Model", icon: <DirectionsCar /> },
          { name: "year", label: "Year", type: "number", icon: <CalendarToday /> },
          { name: "price", label: "Onroad Price", type: "number", icon: <AttachMoney /> },
          { name: "expectedPrice", label: "Expected Price", type: "number", icon: <AttachMoney /> },
          { name: "mileage", label: "Mileage (kmpl)", type: "number", icon: <Speed /> },
          { name: "fuelType", label: "Fuel Type", icon: <DirectionsCar /> },
          { name: "transmission", label: "Transmission", icon: <DirectionsCar /> },
          { name: "totalDistanceDriven", label: "Distance Driven (km)", type: "number", icon: <Speed /> },
          { name: "ownership", label: "Ownership", icon: <Person /> },
          { name: "location", label: "Location", icon: <LocationOn /> },
        ].map(({ name, label, type = "text", icon }) => (
          <Grid item xs={12} sm={6} key={name}>
            <TextField
              fullWidth
              label={label}
              name={name}
              value={car[name]}
              type={type}
              onChange={handleChange}
              variant="outlined"
              InputProps={{
                startAdornment: <InputAdornment position="start">{icon}</InputAdornment>,
              }}
              sx={{
                "& .MuiOutlinedInput-root": { borderRadius: 2 },
              }}
            />
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 4, textAlign: "center" }}>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={isSubmitting}
          size="large"
          startIcon={isSubmitting ? <CircularProgress size={20} /> : <CloudUpload />}
          sx={{
            px: 6,
            py: 1.5,
            borderRadius: 2,
            fontSize: "1rem",
            fontWeight: 600,
            bgcolor: "#2c3e50",
            "&:hover": { bgcolor: "#1a252f" },
            mr: 2,
          }}
        >
          {isSubmitting ? "Saving..." : "Update Car"}
        </Button>
        <Button variant="outlined" onClick={onBack}>
          Cancel
        </Button>
      </Box>

      <Snackbar
        open={showSuccessAlert}
        autoHideDuration={4000}
        onClose={() => setShowSuccessAlert(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={() => setShowSuccessAlert(false)} severity="success">
          <AlertTitle>Update Successful</AlertTitle>
          Car details were updated successfully.
        </Alert>
      </Snackbar>

      <Snackbar
        open={showErrorAlert}
        autoHideDuration={4000}
        onClose={() => setShowErrorAlert(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={() => setShowErrorAlert(false)} severity="error">
          <AlertTitle>Update Failed</AlertTitle>
          Failed to update car — <strong>please try again.</strong>
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default EditCarForm;
