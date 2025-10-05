// components/SellRequestCarDetails.jsx
import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  CardMedia,
  Stack,
  Divider,
  Chip,
} from "@mui/material";
import { motion } from "framer-motion";

const SellRequestCarDetails = ({ car, onBack, onStatusChange, onReject }) => {
  const [selectedImage, setSelectedImage] = useState(car.image);

  return (
    <Box sx={{ mt: 4 }}>
      <Button variant="outlined" onClick={onBack} sx={{ mb: 2 }}>
        ← Back
      </Button>

      <Grid container spacing={3}>
        {/* Left Section - Image and Thumbnails */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0.8, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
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
                <Grid item xs={3} key={idx}>
                  <CardMedia
                    component="img"
                    height="70"
                    image={imgUrl}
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

        {/* Right Section - Car Info */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            {car.carName}
          </Typography>
          <Stack direction="row" spacing={1} mb={2}>
            <Chip label="Pending Approval" color="warning" />
          </Stack>

          <Typography variant="h6" color="primary" fontWeight="bold">
            ₹{car.expectedPrice.toLocaleString('en-IN')}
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
            <Typography>Mileage: <strong>{car.mileage} Kmpl</strong></Typography>
            <Typography>Kilometers Driven: <strong>{car.totalDistanceDriven.toLocaleString('en-IN')}</strong></Typography>
            <Typography>Fuel Type: <strong>{car.fuelType}</strong></Typography>
            <Typography>Transmission: <strong>{car.transmission}</strong></Typography>
            <Typography>Location: <strong>{car.location}</strong></Typography>
          </Stack>

          <Stack direction="row" spacing={2} mt={4}>
            <Button
              variant="contained"
              color="success"
              onClick={() => onStatusChange(car.carId, "accepted")}
            >
              Accept
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={() => onReject(car)}
            >
              Reject
            </Button>



          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SellRequestCarDetails;
