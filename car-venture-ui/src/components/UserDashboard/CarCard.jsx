import React from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Box,
  Button
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

const CarCard = ({ car, activeTab, handleCardClick, handleOpenDialog, handleDeleteCar }) => {
  return (
    <Grid item width={"320px"} xs={12} sm={6} md={4} key={car.carId}>
      <Card
        sx={{ position: "relative", borderRadius: 2, cursor: "pointer" }}
        onClick={() => activeTab === "buy" && handleCardClick(car)}
      >
        {/* <IconButton sx={{ position: "absolute", top: 8, right: 8, bgcolor: "#fff" }}>
          <FavoriteBorderIcon />
        </IconButton> */}
        <CardMedia component="img" height="160" image={car.image} alt={car.carName} />
        <CardContent>
          <Typography variant="subtitle1" fontWeight={600}>{car.carName}</Typography>
          <Typography color="text.secondary" fontSize="0.9rem">
            {car.totalDistanceDriven.toLocaleString('en-IN')}km • {car.fuelType} • {car.transmission} • {car.location}
          </Typography>
          <Typography sx={{ mt: 1.2 }} fontWeight={600} color="#5e17eb"><strong> ₹{car.expectedPrice.toLocaleString('en-IN')}</strong></Typography>
          <Typography fontSize="0.8rem" color="green"><strong>EMI Starts from ₹{Math.round((car.expectedPrice / 60)).toLocaleString('en-IN')}</strong></Typography>
          {activeTab === "sell" && (
            <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between" }}>
              <Button size="small" variant="outlined" onClick={() => handleOpenDialog(car)}>Edit</Button>
              <Button size="small" variant="outlined" color="error" onClick={() => handleDeleteCar(car.id)}>Delete</Button>
            </Box>
          )}
        </CardContent>
      </Card>
    </Grid>
  );
};

export default CarCard;
