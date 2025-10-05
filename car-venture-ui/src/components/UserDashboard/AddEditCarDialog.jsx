import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography
} from "@mui/material";

const AddEditCarDialog = ({
  open,
  isEditMode,
  newCar,
  carImages,
  onClose,
  onCarChange,
  onImageChange,
  onSubmit
}) => {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{isEditMode ? "Edit Car" : "Add New Car"}</DialogTitle>
      <DialogContent>
        <TextField
          label="Car Name"
          fullWidth
          margin="dense"
          name="carName"
          value={newCar.carName}
          onChange={onCarChange}
        />
        <TextField
          label="Brand"
          fullWidth
          margin="dense"
          name="brand"
          value={newCar.brand}
          onChange={onCarChange}
        />
        <TextField
          label="Model"
          fullWidth
          margin="dense"
          name="model"
          value={newCar.model}
          onChange={onCarChange}
        />
        <TextField
          label="Year"
          fullWidth
          margin="dense"
          name="year"
          type="number"
          value={newCar.year}
          onChange={onCarChange}
        />
        <TextField
          label="Price"
          fullWidth
          margin="dense"
          name="price"
          type="number"
          value={newCar.price}
          onChange={onCarChange}
        />
        <TextField
          label="Mileage"
          fullWidth
          margin="dense"
          name="mileage"
          type="number"
          value={newCar.mileage}
          onChange={onCarChange}
        />
        <TextField
          label="Fuel Type"
          fullWidth
          margin="dense"
          name="fuelType"
          value={newCar.fuelType}
          onChange={onCarChange}
        />
        <TextField
          label="Transmission"
          fullWidth
          margin="dense"
          name="transmission"
          value={newCar.transmission}
          onChange={onCarChange}
        />
        <TextField
          label="Total Distance Driven"
          fullWidth
          margin="dense"
          name="totalDistanceDriven"
          type="number"
          value={newCar.totalDistanceDriven}
          onChange={onCarChange}
        />
        <TextField
          label="Ownership"
          fullWidth
          margin="dense"
          name="ownership"
          value={newCar.ownership}
          onChange={onCarChange}
        />
        <TextField
          label="Location"
          fullWidth
          margin="dense"
          name="location"
          value={newCar.location}
          onChange={onCarChange}
        />
        <TextField
          label="Expected Price"
          fullWidth
          margin="dense"
          name="expectedPrice"
          type="number"
          value={newCar.expectedPrice}
          onChange={onCarChange}
        />
        <TextField
          label="Final Price"
          fullWidth
          margin="dense"
          name="finalPrice"
          type="number"
          value={newCar.finalPrice}
          onChange={onCarChange}
        />

        <Typography sx={{ mt: 2, mb: 1, fontWeight: 'bold' }}>Upload 4 Car Images</Typography>
        {[0, 1, 2, 3].map((i) => (
          <TextField
            key={`image-${i}`}
            type="file"
            inputProps={{ accept: 'image/*' }}
            fullWidth
            onChange={(e) => onImageChange(i, e.target.files[0])}
            sx={{ mb: 2 }}
          />
        ))}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onSubmit} variant="contained">
          {isEditMode ? "Update" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddEditCarDialog;
