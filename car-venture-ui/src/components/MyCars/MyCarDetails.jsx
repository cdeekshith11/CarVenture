import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  CardMedia,
  Chip,
  Stack,
  Divider,
  Snackbar,
  Alert,
  AlertTitle,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { updateCar } from "../../Services/carServices";
import transactionService from "../../Services/transactionService";

const MyCarDetails = ({ car, onBack, filter, setEditingCar, onDeleteSuccess, setRefresh }) => {
  const [selectedImage, setSelectedImage] = useState(car.imageUrl);
  const token = useSelector((state) => state.auth.token);
  const [rejectionReason, setRejectionReason] = useState("");
  const [transactionStatus, setTransactionStatus] = useState(null);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [showErrorAlert, setShowErrorAlert] = useState(false);
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);

  const confirmDeleteCar = async () => {
    try {
      await updateCar({ ...car, stockStatus: "removed" });

      const transaction = await transactionService.getSellTransactionByCarId(car.carId, token);
      if (transaction?.transactionId) {
        await transactionService.updateTransaction(
          transaction.transactionId,
          { ...transaction, transactionStatus: "removed" },
          token
        );
      }

      setShowSuccessAlert(true);
      setRefresh(true);
      setOpenConfirmDialog(false);
      setTimeout(() => {
        onBack();
      }, 1200);
    } catch (error) {
      console.error("Error deleting car:", error);
      setShowErrorAlert(true);
      setOpenConfirmDialog(false);
    }
  };

  const capitalize = (str) =>
    str?.charAt(0).toUpperCase() + str?.slice(1).toLowerCase();

  useEffect(() => {
    const fetchTransaction = async () => {
      if (car.stockStatus === "rejected") {
        try {
          const transaction = await transactionService.getSellTransactionByCarId(car.carId, token);
          if (transaction && transaction.transactionStatus === "fail" && transaction.review) {
            setRejectionReason(transaction.review);
            setTransactionStatus(false);
          }
        } catch (error) {
          console.error("Failed to fetch transaction for rejection reason:", error);
        }
      }
    };

    fetchTransaction();
  }, [car.carId, car.stockStatus, token]);

  return (
    <Box p={4}>
      <Button variant="outlined" onClick={onBack} sx={{ mb: 2 }}>
        ← Back
      </Button>

      <Grid container spacing={3}>
        {/* Left Side: Main Image + Thumbnails */}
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
                      border:
                        imgUrl === selectedImage
                          ? "2px solid #5e17eb"
                          : "1px solid #ddd",
                    }}
                  />
                </Grid>
              );
            })}
          </Grid>
        </Grid>

        {/* Right Side: Details */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            {car.carName}
          </Typography>
          <Stack direction="row" spacing={1} mb={2}>
            <Chip label="Standard warranty included" color="success" />
            <Chip label="RC Transfer included" color="primary" />
          </Stack>

          <Typography variant="h6" color="primary" fontWeight="bold">
            ₹{car.expectedPrice?.toLocaleString('en-IN')}
          </Typography>
          <Typography variant="body2" color="green" gutterBottom>
            EMI starts at ₹{Math.round((car.expectedPrice / 60)).toLocaleString('en-IN')}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Stack spacing={1}>
            <Typography>Model: <strong>{car.model}</strong></Typography>
            <Typography>Brand: <strong>{car.brand}</strong></Typography>
            <Typography>Ownership: <strong>{car.ownership}</strong></Typography>
            <Typography>Year: <strong>{car.year}</strong></Typography>
            <Typography>Mileage: <strong>{car.mileage}</strong></Typography>
            <Typography>Kilometers Driven: <strong>{car.totalDistanceDriven.toLocaleString('en-IN')} Km</strong></Typography>
            <Typography>Fuel Type: <strong>{car.fuelType}</strong></Typography>
            <Typography>Transmission: <strong>{car.transmission}</strong></Typography>
            <Typography>Location: <strong>{car.location}</strong></Typography>
            <Typography>Status: <strong>{capitalize(car.stockStatus)}</strong></Typography>
          </Stack>

          {car.stockStatus === "rejected" && transactionStatus === false && (
            <Box
              mt={1}
              p={1.5}
              border="1px solid #ff4d4f"
              borderRadius={1.5}
              bgcolor="#fff1f0"
              display="flex"
              alignItems="center"
              gap={1}
              maxWidth="100%"
            >
              <Typography
                variant="body1"
                color="error"
                fontWeight={600}
                sx={{ whiteSpace: "nowrap" }}
              >
                Rejection Reason:
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ flex: 1 }}
              >
                {rejectionReason}
              </Typography>
            </Box>
          )}

          {["available", "rejected", "pending"].includes(filter) && (
            <Stack direction="row" spacing={2} mt={4}>
              <Button variant="contained" color="primary" onClick={() => { setEditingCar(car); setRefresh(true); }}>
                Modify Car Details
              </Button>
              <Button variant="outlined" color="error" onClick={() => setOpenConfirmDialog(true)}>
                Remove Car
              </Button>
            </Stack>
          )}
        </Grid>
      </Grid>

      {/* Snackbar alerts */}
      <Snackbar
        open={showSuccessAlert}
        autoHideDuration={4000}
        onClose={() => setShowSuccessAlert(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={() => setShowSuccessAlert(false)} severity="success">
          <AlertTitle>Removed Successfully</AlertTitle>
          Car has been removed successfully.
        </Alert>
      </Snackbar>

      <Snackbar
        open={showErrorAlert}
        autoHideDuration={4000}
        onClose={() => setShowErrorAlert(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={() => setShowErrorAlert(false)} severity="error">
          <AlertTitle>Removal Failed</AlertTitle>
          Failed to remove car — <strong>please try again.</strong>
        </Alert>
      </Snackbar>

      {/* Confirm Remove Dialog */}
      <Dialog
        open={openConfirmDialog}
        onClose={() => setOpenConfirmDialog(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Confirm Removal</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to remove <strong>{car.carName}</strong> from your listings?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenConfirmDialog(false)} variant="outlined">
            Cancel
          </Button>
          <Button onClick={confirmDeleteCar} variant="contained" color="error">
            Confirm Remove
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MyCarDetails;
