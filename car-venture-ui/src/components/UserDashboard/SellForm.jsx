import React, { useState } from "react";
import { Box, Typography, TextField, Button, Grid, CircularProgress, Card, CardMedia, IconButton, Paper, Divider, InputAdornment, InputLabel, Chip } from "@mui/material";
import { CloudUpload, DirectionsCar, AttachMoney, CalendarToday, Speed, LocationOn, Person, Close } from "@mui/icons-material";
import { postCar } from "../../Services/carServices";
import { uploadImageToCloudinary } from "../../utils/cloudinaryUpload";
import { postCarImage } from "../../Services/carImageServices";
import transactionService from "../../Services/transactionService";
import { useSelector } from "react-redux";
import { MenuItem } from "@mui/material";
import Snackbar from "@mui/material/Snackbar";
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';



const SellForm = () => {


  const [coverImage, setCoverImage] = useState(null);
  const [carImages, setCarImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const token = useSelector((state) => state.auth.token);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [showErrorAlert, setShowErrorAlert] = useState(false);

  const [newCar, setNewCar] = useState({
    carName: "",
    brand: "",
    model: "",
    year: "",
    price: "",
    mileage: "",
    fuelType: "",
    transmission: "",
    totalDistanceDriven: "",
    ownership: "",
    location: "",
    expectedPrice: "",
    stockStatus: "requested"
  });

  const handleCarFormChange = (e) => {
    const { name, value } = e.target;
    setNewCar((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddCar = async () => {
    setIsSubmitting(true);
    try {
      const carData = {
        CarName: newCar.carName?.trim() || "",
        Brand: newCar.brand?.trim() || "",
        Model: newCar.model?.trim() || "",
        Year: parseInt(newCar.year) || 0,
        Price: parseFloat(newCar.price) || 0,
        Mileage: parseFloat(newCar.mileage) || 0,
        FuelType: newCar.fuelType?.trim() || "",
        Transmission: newCar.transmission?.trim() || "",
        TotalDistanceDriven: parseFloat(newCar.totalDistanceDriven) || 0,
        Ownership: newCar.ownership?.trim() || "",
        Location: newCar.location?.trim() || "",
        ExpectedPrice: parseFloat(newCar.expectedPrice) || 0,
        CreatedAt: new Date().toISOString(),
        StockStatus: "requested"
      };

      const carResponse = await postCar(carData);

      // Upload cover image
      const coverUpload = await uploadImageToCloudinary(coverImage);
      await postCarImage({
        imageName: "cover",
        imageUrl: coverUpload.imageUrl,
        carId: carResponse.carId
      });

      // Upload additional images
      await Promise.all(
        carImages.map(async (img, index) => {
          const uploadResult = await uploadImageToCloudinary(img);

          await postCarImage({
            imageName: `image-${index + 1}`,
            imageUrl: uploadResult.imageUrl,
            carId: carResponse.carId

          });
        })
      );

      setShowSuccessAlert(true);


      try {
        const storedUserId = localStorage.getItem("userId");
        if (storedUserId && carResponse?.carId) {
          const transactionData = {
            userId: storedUserId,
            carId: carResponse.carId,
            transactionTime: new Date().toISOString(),
            transactionType: "sell",
            transactionStatus: "processing",
            review: "",
            rating: null
          };

          await transactionService.createTransaction(transactionData, token);
          console.log("Transaction created for car listing.");
        }
      } catch (err) {
        console.error("Failed to create transaction:", err);
      }


      // Reset form
      setNewCar({
        carName: "",
        brand: "",
        model: "",
        year: "",
        price: "",
        mileage: "",
        fuelType: "",
        transmission: "",
        totalDistanceDriven: "",
        ownership: "",
        location: "",
        expectedPrice: "",
        stockStatus: "requested"

      });
      setCoverImage(null);
      setCarImages([]);
    } catch (err) {
      console.error("Error adding car:", err);
      setShowErrorAlert(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageUpload = (e, setImage, multiple = false) => {
    const files = Array.from(e.target.files);
    if (multiple) {
      setImage(prev => [...prev, ...files]);
    } else {
      setImage(files[0]);
    }
  };

  const removeImage = (index, setImage, isMultiple) => {
    if (isMultiple) {
      setImage(prev => prev.filter((_, i) => i !== index));
    } else {
      setImage(null);
    }
  };

  const renderImageUploadCard = (image, setImage, label, multiple = false) => {
    return (
      <Card
        sx={{
          width: 180,
          height: 180,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          border: "2px dashed #e0e0e0",
          borderRadius: 2,
          overflow: "hidden",
          bgcolor: (multiple ? image.length > 0 : image) ? "transparent" : "#f5f5f5",
          "&:hover": {
            borderColor: "#1976d2",
          },
        }}
      >
        {multiple ? (
          image.length > 0 ? (
            <Box sx={{ p: 1, width: "100%", height: "100%", overflowY: "auto" }}>
              {image.map((img, index) => (
                <Box key={index} sx={{ position: "relative", mb: 1 }}>
                  <CardMedia
                    component="img"
                    height="80"
                    image={URL.createObjectURL(img)}
                    alt={`${label} ${index + 1}`}
                    sx={{ objectFit: "cover", borderRadius: 1 }}
                  />
                  <IconButton
                    size="small"
                    onClick={() => removeImage(index, setImage, true)}
                    sx={{
                      position: "absolute",
                      top: 4,
                      right: 4,
                      bgcolor: "rgba(0,0,0,0.5)",
                      color: "white",
                      "&:hover": {
                        bgcolor: "rgba(0,0,0,0.7)",
                      },
                    }}
                  >
                    <Close fontSize="small" />
                  </IconButton>
                </Box>
              ))}
            </Box>
          ) : (
            <>
              <input
                accept="image/*"
                type="file"
                onChange={(e) => handleImageUpload(e, setImage, true)}
                style={{ display: "none" }}
                id={`${label.toLowerCase().replace(/\s+/g, '-')}-upload`}
                multiple
              />
              <label htmlFor={`${label.toLowerCase().replace(/\s+/g, '-')}-upload`}>
                <IconButton component="span">
                  <CloudUpload fontSize="large" color="action" />
                </IconButton>
              </label>
              <Typography variant="caption" color="textSecondary">
                {label}
              </Typography>
            </>
          )
        ) : image ? (
          <>
            <CardMedia
              component="img"
              height="100%"
              image={URL.createObjectURL(image)}
              alt={label}
              sx={{ objectFit: "cover" }}
            />
            <IconButton
              size="small"
              onClick={() => removeImage(null, setImage, false)}
              sx={{
                position: "absolute",
                top: 4,
                right: 4,
                bgcolor: "rgba(0,0,0,0.5)",
                color: "white",
                "&:hover": {
                  bgcolor: "rgba(0,0,0,0.7)",
                },
              }}
            >
              <Close fontSize="small" />
            </IconButton>
          </>
        ) : (
          <>
            <input
              accept="image/*"
              type="file"
              onChange={(e) => handleImageUpload(e, setImage, false)}
              style={{ display: "none" }}
              id={`${label.toLowerCase().replace(/\s+/g, '-')}-upload`}
            />
            <label htmlFor={`${label.toLowerCase().replace(/\s+/g, '-')}-upload`}>
              <IconButton component="span">
                <CloudUpload fontSize="large" color="action" />
              </IconButton>
            </label>
            <Typography variant="caption" color="textSecondary">
              {label}
            </Typography>
          </>
        )}
      </Card>
    );
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 900, mx: "auto", my: 4 }}>
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: "#2c3e50" }}>
          Sell Your Car
        </Typography>
        <Typography variant="subtitle1" color="textSecondary">
          Fill in the details to list your car for sale
        </Typography>
      </Box>

      <Divider sx={{ mb: 4 }} />

      <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: "#2c3e50" }}>
        Car Information
      </Typography>

      <Grid container spacing={3}>
        {[
          { name: "carName", label: "Car Name", icon: <DirectionsCar /> },
          { name: "brand", label: "Brand", icon: <DirectionsCar /> },
          { name: "model", label: "Model", icon: <DirectionsCar /> },
          { name: "year", label: "Year", icon: <CalendarToday /> }
        ].map(({ name, label, type = "text", icon }) => (
          <Grid item xs={12} sm={6} key={name}>
            {name === "year" ? (
              <TextField
                select
                label={label}
                name={name}
                value={newCar[name]}
                onChange={handleCarFormChange}
                fullWidth
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      {icon}
                    </InputAdornment>
                  ),
                }}
                SelectProps={{
                  displayEmpty: true,
                  MenuProps: {
                    PaperProps: {
                      style: {
                        maxHeight: 200, // Optional: limits dropdown height
                      },
                    },
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                  },
                  "& .MuiSelect-select": {
                    paddingLeft: "32px", // Ensures spacing for icon
                  },
                }}
              >
                <MenuItem value="" disabled>
                  Select Year
                </MenuItem>
                {Array.from({ length: 26 }, (_, i) => 2025 - i).map((year) => (
                  <MenuItem key={year} value={year}>
                    {year}
                  </MenuItem>
                ))}
              </TextField>

            ) : (
              <TextField
                label={label}
                name={name}
                type={type}
                value={newCar[name]}
                onChange={handleCarFormChange}
                fullWidth
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      {icon}
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                  },
                }}
              />
            )}
          </Grid>
        ))}
      </Grid>


      <Divider sx={{ my: 4 }} />

      <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: "#2c3e50" }}>
        Specifications
      </Typography>

      <Grid container spacing={3}>
        {[
          { name: "price", label: "Onroad Price", type: "number", icon: <AttachMoney /> },
          { name: "expectedPrice", label: "Expected Price", type: "number", icon: <AttachMoney /> },
          { name: "mileage", label: "Mileage (kmpl)", type: "number", icon: <Speed /> },
          { name: "totalDistanceDriven", label: "Distance Driven (km)", type: "number", icon: <Speed /> },
          { name: "ownership", label: "Ownership", icon: <Person /> },
          { name: "fuelType", label: "Fuel Type", icon: <DirectionsCar /> },
          { name: "transmission", label: "Transmission", icon: <DirectionsCar /> }
        ].map(({ name, label, type = "text", icon }) => (
          <Grid item xs={12} sm={6} key={name}>
            {(name === "fuelType" || name === "transmission" || name === "ownership") ? (
              <TextField
                select
                label={label}
                name={name}
                value={newCar[name]}
                onChange={handleCarFormChange}
                fullWidth
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      {icon}
                    </InputAdornment>
                  ),
                }}
                SelectProps={{
                  displayEmpty: true,
                }}
                sx={{
                  width: "245px",
                }}
              >
                <MenuItem value="" disabled>
                  {name === "fuelType"
                    ? "Select Fuel Type"
                    : name === "transmission"
                      ? "Select Transmission"
                      : "Select Ownership"}
                </MenuItem>

                {(name === "fuelType"
                  ? ["Petrol", "Diesel", "CNG", "Electric"]
                  : name === "transmission"
                    ? ["Manual", "Automatic"]
                    : ["First", "Second", "Third", "Fourth"]
                ).map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
            ) : (
              <TextField
                label={label}
                name={name}
                type={type}
                value={newCar[name]}
                onChange={handleCarFormChange}
                fullWidth
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      {icon}
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                  },
                }}
              />
            )}
          </Grid>
        ))}
      </Grid>


      <Divider sx={{ my: 4 }} />

      <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: "#2c3e50" }}>
        Location
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Location"
            name="location"
            value={newCar.location}
            onChange={handleCarFormChange}
            fullWidth
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LocationOn />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
            }}
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: "#2c3e50" }}>
        Car Images
      </Typography>
      <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
        Upload high-quality images of your car (cover image is required)
      </Typography>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, mb: 3 }}>
        <Box>
          <InputLabel sx={{ mb: 1, fontWeight: "medium" }}>
            Cover Image <span style={{ color: "red" }}>*</span>
          </InputLabel>
          {renderImageUploadCard(coverImage, setCoverImage, "Cover Image")}
          {coverImage && (
            <Typography variant="caption" display="block">
              {coverImage.name}
            </Typography>
          )}
        </Box>

        <Box>
          <InputLabel sx={{ mb: 1, fontWeight: "medium" }}>
            Additional Images
          </InputLabel>
          {renderImageUploadCard(carImages, setCarImages, "Additional Images", true)}
          {carImages.length > 0 && (
            <Box sx={{ mt: 1 }}>
              <Chip
                label={`${carImages.length} image${carImages.length > 1 ? 's' : ''} selected`}
                size="small"
                variant="outlined"
              />
            </Box>
          )}
        </Box>
      </Box>

      <Box sx={{ mt: 4, textAlign: "center" }}>
        <Button
          variant="contained"
          onClick={handleAddCar}
          disabled={isSubmitting || !coverImage}
          size="large"
          startIcon={isSubmitting ? <CircularProgress size={20} color="inherit" /> : <CloudUpload />}
          sx={{
            px: 6,
            py: 1.5,
            borderRadius: 2,
            fontSize: "1rem",
            fontWeight: 600,
            bgcolor: "#2c3e50",
            "&:hover": {
              bgcolor: "#1a252f",
            },
          }}
        >
          {isSubmitting ? "Submitting..." : "List My Car"}
        </Button>
      </Box>
      
      <Snackbar
        open={showSuccessAlert}
        autoHideDuration={4000}
        onClose={() => setShowSuccessAlert(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >

        <Alert severity="success">
          <AlertTitle>Submission Complete</AlertTitle>
          Your car details have been submitted and are pending for approval.
        </Alert>
      </Snackbar>
      <Snackbar
        open={showErrorAlert}
        autoHideDuration={4000}
        onClose={() => setShowErrorAlert(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={() => setShowErrorAlert(false)} severity="error" sx={{ width: '100%' }}>
          <AlertTitle>Error</AlertTitle>
          Failed to add car — <strong>please try again later.</strong>
        </Alert>
      </Snackbar>

    </Paper>
  );
};

export default SellForm;