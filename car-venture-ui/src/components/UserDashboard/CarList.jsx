import React from "react";
import { Grid } from "@mui/material";
import CarCard from "./CarCard";

const CarList = ({ cars, activeTab, handleCardClick, handleOpenDialog, handleDeleteCar }) => {
  return (
    <Grid container spacing={2}>
      {cars.map((car) => (
        <CarCard
          key={car.carId}
          car={car}
          activeTab={activeTab}
          handleCardClick={handleCardClick}
          handleOpenDialog={handleOpenDialog}
          handleDeleteCar={handleDeleteCar}
        />
      ))}
    </Grid>
  );
};

export default CarList;
